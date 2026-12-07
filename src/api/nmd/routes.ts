import { Hono } from "hono";
import { z } from "zod";
import type { Geocoder } from "./geocode";
import { requireDevice, requireMember, type NmdEnv, type Role } from "./auth";
import { idempotency } from "./idempotency";
import { daySheetOut, eventOut, groupOut, memberOut, placeOut } from "./serialize";
import { identityFields, resolveIdentity, type Identity, type TokenVerifier } from "./identity";
import { enforceRateLimit, type CallerLimiter } from "./ratelimit";
import { clientIp } from "./eta";
import { runSync } from "./sync";
import { fail, hashToken, newId, newJoinCode, newToken, normalizeCode } from "./util";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

async function body<T extends z.ZodType>(req: Request, schema: T): Promise<z.infer<T>> {
  const raw = await req.json().catch(() => fail(400, "bad_request", "Body must be JSON."));
  const parsed = schema.safeParse(raw);
  if (!parsed.success) fail(400, "bad_request", parsed.error.issues.map((i) => `${i.path.join(".") || "body"}: ${i.message}`).join("; "));
  return parsed.data;
}

const name = z.string().trim().min(1).max(120);
const address = z.string().trim().min(1).max(400);
const isoDate = z.iso.datetime({ offset: true });

const identityParams = (who: Identity) => [who.deviceName, who.provider, who.subject, who.email];

/** A client-chosen id that is already taken (e.g. a retry after its Idempotency-Key expired) is a 409, not a 500. */
const duplicateId = (what: string) => (err: { code?: string }): never => {
  if (err?.code === "23505") fail(409, "conflict", `A ${what} with that id already exists.`);
  throw err;
};

/** NavigateMyDay routes, mounted at /nmd. */
export function nmdRoutes(geocode: Geocoder, verify: TokenVerifier, joinLimiter?: CallerLimiter) {
  const app = new Hono<NmdEnv>();
  app.use("*", requireDevice, idempotency);

  // ---- Sync ----------------------------------------------------------------

  app.post("/sync", async (c) => {
    const b = await body(c.req.raw, z.object({
      cursor: z.string().nullable().optional(),
      tokens: z.record(z.string(), z.string()).refine((t) => Object.keys(t).length <= 100, "at most 100 groups"),
    }));
    return c.json(await runSync(c.var.db, c.var.deviceId, b.cursor, b.tokens));
  });

  // ---- Groups --------------------------------------------------------------

  app.post("/groups", async (c) => {
    const b = await body(c.req.raw, z.object({ name, ...identityFields }));
    const who = await resolveIdentity(b, verify);
    const token = newToken();
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const [g] = await c.var.db.query<Row>(
          `WITH g AS (INSERT INTO nmd.groups (id, name, join_code) VALUES ($1, $2, $3) RETURNING *),
                m AS (INSERT INTO nmd.memberships (group_id, device_id, role, token_hash, member_id,
                                                   device_name, account_provider, account_subject, account_email)
                      SELECT id, $4, 'owner', $5, $6, $7, $8, $9, $10 FROM g RETURNING change_seq)
           SELECT g.*, m.change_seq::text AS seq FROM g, m`,
          [newId(), b.name, newJoinCode(), c.var.deviceId, hashToken(token), newId(), ...identityParams(who)],
        );
        return c.json({ group: groupOut(g!, "owner"), token, changeSeq: g!.seq }, 201);
      } catch (e: unknown) {
        if ((e as { code?: string })?.code !== "23505") throw e; // join code collision → retry
      }
    }
    fail(500, "server", "Could not create a unique join code.");
  });

  /**
   * 200 { group, token, changeSeq } on success, including when the device is already an active member
   * (it keeps its role and gets a fresh token; the previous token stops working).
   * 404 invalid_code: no live group has that code (never issued, rotated, or the group was deleted).
   * 403 join_blocked: the owner removed this device, or this account on another device.
   * 429 rate_limited (+ Retry-After): too many join attempts from this device or IP (stops code guessing).
   */
  app.post("/groups/join", async (c) => {
    await enforceRateLimit(joinLimiter, { deviceId: c.var.deviceId, ip: clientIp(c.req.raw) });
    const b = await body(c.req.raw, z.object({ code: z.string().min(4).max(20), asViewer: z.boolean().optional(), ...identityFields }));
    const db = c.var.db;
    const [g] = await db.query<Row>("SELECT * FROM nmd.groups WHERE join_code = $1 AND deleted_at IS NULL", [normalizeCode(b.code)]);
    if (!g) fail(404, "invalid_code", "No group matches that code.");
    const who = await resolveIdentity(b, verify);
    // A revoked device, or a revoked account on another device, can't come back in with the code.
    const [blocked] = await db.query(
      `SELECT 1 FROM nmd.memberships WHERE group_id = $1 AND revoked_at IS NOT NULL
         AND (device_id = $2 OR (account_subject IS NOT NULL AND account_provider = $3 AND account_subject = $4))`,
      [g.id, c.var.deviceId, who.provider, who.subject]);
    if (blocked) fail(403, "join_blocked", "The owner removed this device from the group.");
    const token = newToken();
    // Re-joining keeps an existing active role (so an owner never demotes themself).
    const [m] = await db.query<{ role: Role; seq: string }>(
      `INSERT INTO nmd.memberships (group_id, device_id, role, token_hash, member_id,
                                    device_name, account_provider, account_subject, account_email)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (group_id, device_id) DO UPDATE SET
         token_hash = EXCLUDED.token_hash,
         role = CASE WHEN nmd.memberships.deleted_at IS NULL THEN nmd.memberships.role ELSE EXCLUDED.role END,
         device_name = EXCLUDED.device_name, account_provider = EXCLUDED.account_provider,
         account_subject = EXCLUDED.account_subject, account_email = EXCLUDED.account_email,
         deleted_at = NULL
       RETURNING role, change_seq::text AS seq`,
      [g.id, c.var.deviceId, b.asViewer ? "viewer" : "editor", hashToken(token), newId(), ...identityParams(who)],
    );
    return c.json({ group: groupOut(g, m!.role), token, changeSeq: m!.seq });
  });

  /** Issues fresh tokens for every group this device belongs to (new install, lost Keychain, 401). */
  app.post("/groups/restore", async (c) => {
    const db = c.var.db;
    const rows = await db.query<Row>(
      `SELECT g.*, m.role FROM nmd.memberships m JOIN nmd.groups g ON g.id = m.group_id
        WHERE m.device_id = $1 AND m.deleted_at IS NULL AND g.deleted_at IS NULL`,
      [c.var.deviceId],
    );
    const memberships = [];
    for (const r of rows) {
      const token = newToken();
      await db.query("UPDATE nmd.memberships SET token_hash = $1 WHERE group_id = $2 AND device_id = $3",
        [hashToken(token), r.id, c.var.deviceId]);
      memberships.push({ group: groupOut(r, r.role), token });
    }
    return c.json({ memberships });
  });

  app.patch("/groups/:id", requireMember("owner"), async (c) => {
    const b = await body(c.req.raw, z.object({ name: name.optional(), rotateCode: z.boolean().optional() }));
    const [g] = await c.var.db.query<Row>(
      `UPDATE nmd.groups SET name = COALESCE($2, name), join_code = CASE WHEN $3 THEN $4 ELSE join_code END
        WHERE id = $1 RETURNING *, change_seq::text AS seq`,
      [c.req.param("id"), b.name ?? null, b.rotateCode ?? false, newJoinCode()],
    );
    return c.json({ group: groupOut(g!, "owner"), changeSeq: g!.seq });
  });

  app.delete("/groups/:id", requireMember("owner"), async (c) => {
    const [g] = await c.var.db.query<Row>(
      "UPDATE nmd.groups SET deleted_at = now() WHERE id = $1 RETURNING change_seq::text AS seq", [c.req.param("id")]);
    return c.json({ ok: true, changeSeq: g!.seq });
  });

  app.delete("/groups/:id/members/me", requireMember(), async (c) => {
    if (c.var.member!.role === "owner") fail(409, "conflict", "Owners can't leave their group. Delete it instead.");
    const [m] = await c.var.db.query<Row>(
      "UPDATE nmd.memberships SET deleted_at = now() WHERE group_id = $1 AND device_id = $2 RETURNING change_seq::text AS seq",
      [c.req.param("id"), c.var.deviceId]);
    return c.json({ ok: true, changeSeq: m!.seq });
  });

  // ---- Members -------------------------------------------------------------

  /** Owner view of who's in the group. */
  app.get("/groups/:id/members", requireMember("owner"), async (c) => {
    const rows = await c.var.db.query<Row>(
      `SELECT * FROM nmd.memberships WHERE group_id = $1 AND deleted_at IS NULL
        ORDER BY (role = 'owner') DESC, created_at, change_seq`, [c.req.param("id")]);
    return c.json({ members: rows.map((r) => memberOut(r, c.var.deviceId)) });
  });

  /** Lets a member add a device name or attach a verified account after joining. */
  app.patch("/groups/:id/members/me", requireMember(), async (c) => {
    const b = await body(c.req.raw, z.object(identityFields));
    const who = await resolveIdentity(b, verify);
    const [m] = await c.var.db.query<Row>(
      `UPDATE nmd.memberships SET device_name = $3, account_provider = $4, account_subject = $5, account_email = $6
        WHERE group_id = $1 AND device_id = $2 RETURNING *`,
      [c.req.param("id"), c.var.deviceId, ...identityParams(who)]);
    return c.json({ member: memberOut(m!, c.var.deviceId) });
  });

  /** Owner removes one device. Its token stops working and it can't rejoin with the code. */
  app.delete("/groups/:id/members/:memberId", requireMember("owner"), async (c) => {
    const [target] = await c.var.db.query<Row>(
      "SELECT device_id, role FROM nmd.memberships WHERE group_id = $1 AND member_id = $2 AND deleted_at IS NULL",
      [c.req.param("id"), c.req.param("memberId")]);
    if (!target) fail(404, "not_found", "That member isn't in this group.");
    if (target.device_id === c.var.deviceId) fail(409, "conflict", "You can't remove your own device. Delete the group instead.");
    const [m] = await c.var.db.query<Row>(
      `UPDATE nmd.memberships SET deleted_at = now(), revoked_at = now()
        WHERE group_id = $1 AND member_id = $2 RETURNING change_seq::text AS seq`,
      [c.req.param("id"), c.req.param("memberId")]);
    return c.json({ ok: true, changeSeq: m!.seq });
  });

  // ---- Places --------------------------------------------------------------

  app.post("/groups/:id/places", requireMember("editor"), async (c) => {
    const b = await body(c.req.raw, z.object({ id: z.uuid().optional(), name, address }));
    const geo = await geocode(b.address);
    const [p] = await c.var.db.query<Row>(
      `INSERT INTO nmd.places (id, group_id, name, address, lat, lng) VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *, change_seq::text AS seq`,
      [b.id ?? newId(), c.req.param("id"), b.name, b.address, geo?.lat ?? null, geo?.lng ?? null],
    ).catch(duplicateId("place"));
    return c.json({ place: placeOut(p!), changeSeq: p!.seq }, 201);
  });

  app.patch("/groups/:id/places/:placeId", requireMember("editor"), async (c) => {
    const b = await body(c.req.raw, z.object({ name: name.optional(), address: address.optional() }));
    const geo = b.address ? await geocode(b.address) : null;
    const [p] = await c.var.db.query<Row>(
      `UPDATE nmd.places SET name = COALESCE($3, name), address = COALESCE($4, address),
              lat = CASE WHEN $4::text IS NULL THEN lat ELSE $5 END,
              lng = CASE WHEN $4::text IS NULL THEN lng ELSE $6 END
        WHERE id = $2 AND group_id = $1 AND deleted_at IS NULL RETURNING *, change_seq::text AS seq`,
      [c.req.param("id"), c.req.param("placeId"), b.name ?? null, b.address ?? null, geo?.lat ?? null, geo?.lng ?? null],
    );
    if (!p) fail(404, "not_found", "Place not found.");
    return c.json({ place: placeOut(p), changeSeq: p.seq });
  });

  app.delete("/groups/:id/places/:placeId", requireMember("editor"), async (c) => {
    const [p] = await c.var.db.query<Row>(
      `UPDATE nmd.places SET deleted_at = now() WHERE id = $2 AND group_id = $1 AND deleted_at IS NULL
       RETURNING change_seq::text AS seq`, [c.req.param("id"), c.req.param("placeId")]);
    if (!p) fail(404, "not_found", "Place not found.");
    return c.json({ ok: true, changeSeq: p.seq });
  });

  // ---- Events --------------------------------------------------------------

  const eventFields = z.object({ title: name, address, startsAt: isoDate, endsAt: isoDate });

  app.post("/groups/:id/events", requireMember("editor"), async (c) => {
    const b = await body(c.req.raw, eventFields.extend({ id: z.uuid().optional() }));
    if (new Date(b.endsAt) < new Date(b.startsAt)) fail(400, "bad_request", "endsAt must be after startsAt.");
    const geo = await geocode(b.address);
    const [e] = await c.var.db.query<Row>(
      `INSERT INTO nmd.events (id, group_id, title, address, lat, lng, starts_at, ends_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *, change_seq::text AS seq`,
      [b.id ?? newId(), c.req.param("id"), b.title, b.address, geo?.lat ?? null, geo?.lng ?? null, b.startsAt, b.endsAt],
    ).catch(duplicateId("event"));
    return c.json({ event: eventOut(e!), changeSeq: e!.seq }, 201);
  });

  app.patch("/groups/:id/events/:eventId", requireMember("editor"), async (c) => {
    const b = await body(c.req.raw, eventFields.partial());
    const geo = b.address ? await geocode(b.address) : null;
    const [e] = await c.var.db.query<Row>(
      `UPDATE nmd.events SET title = COALESCE($3, title), address = COALESCE($4, address),
              lat = CASE WHEN $4::text IS NULL THEN lat ELSE $5 END,
              lng = CASE WHEN $4::text IS NULL THEN lng ELSE $6 END,
              starts_at = COALESCE($7, starts_at), ends_at = COALESCE($8, ends_at)
        WHERE id = $2 AND group_id = $1 AND deleted_at IS NULL
          AND COALESCE($8::timestamptz, ends_at) >= COALESCE($7::timestamptz, starts_at) RETURNING *, change_seq::text AS seq`,
      [c.req.param("id"), c.req.param("eventId"), b.title ?? null, b.address ?? null,
       geo?.lat ?? null, geo?.lng ?? null, b.startsAt ?? null, b.endsAt ?? null],
    );
    if (!e) {
      const [exists] = await c.var.db.query("SELECT 1 FROM nmd.events WHERE id = $2 AND group_id = $1 AND deleted_at IS NULL",
        [c.req.param("id"), c.req.param("eventId")]);
      if (exists) fail(400, "bad_request", "endsAt must be after startsAt.");
      fail(404, "not_found", "Event not found.");
    }
    return c.json({ event: eventOut(e), changeSeq: e.seq });
  });

  app.delete("/groups/:id/events/:eventId", requireMember("editor"), async (c) => {
    const [e] = await c.var.db.query<Row>(
      `UPDATE nmd.events SET deleted_at = now() WHERE id = $2 AND group_id = $1 AND deleted_at IS NULL
       RETURNING change_seq::text AS seq`, [c.req.param("id"), c.req.param("eventId")]);
    if (!e) fail(404, "not_found", "Event not found.");
    return c.json({ ok: true, changeSeq: e.seq });
  });

  // ---- Day sheet -----------------------------------------------------------

  app.put("/groups/:id/daysheet/:date", requireMember("editor"), async (c) => {
    const date = c.req.param("date");
    if (!z.iso.date().safeParse(date).success) fail(400, "bad_request", "Date must be a real YYYY-MM-DD date.");
    const b = await body(c.req.raw, z.object({ eventIds: z.array(z.string()).max(200) }));
    const groupId = c.req.param("id");
    const ids = [...new Set(b.eventIds)];
    if (ids.length) {
      const found = await c.var.db.query<{ id: string }>(
        "SELECT id FROM nmd.events WHERE group_id = $1 AND id = ANY($2::text[]) AND deleted_at IS NULL", [groupId, ids]);
      if (found.length !== ids.length) fail(400, "bad_request", "Some events don't belong to this group.");
    }
    const [s] = await c.var.db.query<Row>(
      `INSERT INTO nmd.day_sheets (group_id, day, event_ids) VALUES ($1, $2, $3::text[])
       ON CONFLICT (group_id, day) DO UPDATE SET event_ids = EXCLUDED.event_ids
       RETURNING *, change_seq::text AS seq`,
      [groupId, date, ids],
    );
    return c.json({ daySheet: daySheetOut(s!), changeSeq: s!.seq });
  });

  return app;
}
