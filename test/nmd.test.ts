import { beforeEach, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { createApp } from "../src/api/app";
import { migrate, type Db } from "../src/api/db/index";
import { fail } from "../src/api/nmd/util";

let db: Db;
let app: ReturnType<typeof createApp>;

beforeEach(async () => {
  const pg = new PGlite();
  db = {
    query: async (t, p = []) => (await pg.query(t, p as any[])).rows as any,
    exec: async (t) => { await pg.exec(t); },
  };
  await migrate(db);
  app = createApp({
    db: () => db, geocode: async () => ({ lat: 1, lng: 2 }),
    // Test tokens look like "google:<sub>:<email>"; anything else fails verification.
    verifyToken: async (provider, token) => {
      const [p, sub, email] = token.split(":");
      if (p !== provider || !sub) fail(401, "unauthorized", "Couldn't verify your account.");
      return { subject: sub, email: email ?? null };
    },
  });
});

const OWNER = "device-owner-0001";
const OTHER = "device-other-0002";

async function call(method: string, path: string, opts: { device?: string; token?: string; body?: unknown; key?: string } = {}) {
  const headers: Record<string, string> = { "Content-Type": "application/json", "X-Device-Id": opts.device ?? OWNER };
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
  if (opts.key) headers["Idempotency-Key"] = opts.key;
  const res = await app.request(`/nmd${path}`, { method, headers, body: opts.body === undefined ? undefined : JSON.stringify(opts.body) });
  return { status: res.status, body: (await res.json()) as any };
}

async function setup() {
  const created = await call("POST", "/groups", { body: { name: "Mom's care", deviceName: "Owner iPhone" } });
  const g = created.body.group;
  const ownerToken = created.body.token as string;
  const joined = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, asViewer: true, deviceName: "Mom's iPad" } });
  return { g, ownerToken, viewerToken: joined.body.token as string };
}

describe("groups", () => {
  it("creates a group with an owner token and a readable join code", async () => {
    const r = await call("POST", "/groups", { body: { name: "Mom's care", deviceName: "Owner iPhone" } });
    expect(r.status).toBe(201);
    expect(r.body.group.role).toBe("owner");
    expect(r.body.group.joinCode).toMatch(/^[A-HJ-NP-Z2-9]{6}$/);
    expect(r.body.token).toBeTruthy();
  });

  it("joins by code (any case/spacing) and hides the code from non-owners", async () => {
    const { g } = await setup();
    const r = await call("POST", "/groups/join", { device: "device-third-0003", body: { code: ` ${g.joinCode.toLowerCase().slice(0, 3)} ${g.joinCode.toLowerCase().slice(3)}`, deviceName: "Third" } });
    expect(r.status).toBe(200);
    expect(r.body.group.role).toBe("editor");
    expect(r.body.group.joinCode).toBeUndefined();
  });

  it("enforces roles: viewers can't write, only owners rotate/delete, owners can't leave", async () => {
    const { g, ownerToken, viewerToken } = await setup();
    expect((await call("POST", `/groups/${g.id}/places`, { device: OTHER, token: viewerToken, body: { name: "X", address: "1 Main" } })).status).toBe(403);
    expect((await call("PATCH", `/groups/${g.id}`, { device: OTHER, token: viewerToken, body: { rotateCode: true } })).status).toBe(403);
    expect((await call("DELETE", `/groups/${g.id}/members/me`, { token: ownerToken })).status).toBe(409);
    const rotated = await call("PATCH", `/groups/${g.id}`, { token: ownerToken, body: { rotateCode: true } });
    expect(rotated.body.group.joinCode).not.toBe(g.joinCode);
  });

  it("rejects bad tokens and missing device ids", async () => {
    const { g } = await setup();
    expect((await call("POST", `/groups/${g.id}/places`, { token: "nope", body: { name: "X", address: "1" } })).status).toBe(401);
    const res = await app.request("/nmd/sync", { method: "POST", body: "{}" });
    expect(res.status).toBe(400);
  });

  it("restore issues fresh tokens and invalidates old ones", async () => {
    const { g, ownerToken } = await setup();
    const r = await call("POST", "/groups/restore");
    expect(r.body.memberships).toHaveLength(1);
    const fresh = r.body.memberships[0].token;
    expect((await call("POST", `/groups/${g.id}/places`, { token: ownerToken, body: { name: "A", address: "1" } })).status).toBe(401);
    expect((await call("POST", `/groups/${g.id}/places`, { token: fresh, body: { name: "A", address: "1" } })).status).toBe(201);
  });
  it("also serves routes under the /api prefix for the consolidated Next.js app", async () => {
    const res = await app.request("/api/nmd/groups", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Device-Id": OWNER },
      body: JSON.stringify({ name: "Consolidated", deviceName: "Owner iPhone" }),
    });
    expect(res.status).toBe(201);
  });
});

describe("sync", () => {
  it("full snapshot on first sync, then only changes", async () => {
    const { g, ownerToken, viewerToken } = await setup();
    const p1 = await call("POST", `/groups/${g.id}/places`, { token: ownerToken, body: { name: "Clinic", address: "1200 Oak Ave" } });
    await call("POST", `/groups/${g.id}/places`, { token: ownerToken, body: { name: "Home", address: "22 Elm" } });

    const tokens = { [g.id]: viewerToken };
    const first = await call("POST", "/sync", { device: OTHER, body: { cursor: null, tokens } });
    expect(first.body.groups).toHaveLength(1);
    expect(first.body.places.map((p: any) => p.name).sort()).toEqual(["Clinic", "Home"]);
    expect(first.body.places[0].lat).toBe(1); // geocoded server-side

    const idle = await call("POST", "/sync", { device: OTHER, body: { cursor: first.body.cursor, tokens } });
    expect(idle.body.places).toHaveLength(0);
    expect(idle.body.groups).toHaveLength(0);
    expect(idle.body.cursor).toBe(first.body.cursor);

    await call("PATCH", `/groups/${g.id}/places/${p1.body.place.id}`, { token: ownerToken, body: { name: "Bayview Clinic" } });
    const ev = await call("POST", `/groups/${g.id}/events`, { token: ownerToken, body: {
      title: "Doctor", address: "1200 Oak Ave", startsAt: new Date(Date.now() + 3600e3).toISOString(), endsAt: new Date(Date.now() + 7200e3).toISOString() } });
    await call("PUT", `/groups/${g.id}/daysheet/2026-10-24`, { token: ownerToken, body: { eventIds: [ev.body.event.id] } });
    await call("DELETE", `/groups/${g.id}/places/${first.body.places.find((p: any) => p.name === "Home").id}`, { token: ownerToken });

    const delta = await call("POST", "/sync", { device: OTHER, body: { cursor: first.body.cursor, tokens } });
    expect(delta.body.places.map((p: any) => p.name)).toEqual(["Bayview Clinic"]);
    expect(delta.body.events).toHaveLength(1);
    expect(delta.body.daySheets[0]).toMatchObject({ date: "2026-10-24", eventIds: [ev.body.event.id] });
    expect(delta.body.deleted.places).toHaveLength(1);
  });

  it("reports revoked tokens, left groups and deleted groups", async () => {
    const { g, ownerToken, viewerToken } = await setup();
    const first = await call("POST", "/sync", { device: OTHER, body: { tokens: { [g.id]: viewerToken, other: "bogus" } } });
    expect(first.body.revoked).toEqual(["other"]);

    await call("DELETE", `/groups/${g.id}`, { token: ownerToken });
    const after = await call("POST", "/sync", { device: OTHER, body: { cursor: first.body.cursor, tokens: { [g.id]: viewerToken } } });
    expect(after.body.deleted.groups).toEqual([g.id]);

    const left = await setup();
    await call("DELETE", `/groups/${left.g.id}/members/me`, { device: OTHER, token: left.viewerToken });
    const s = await call("POST", "/sync", { device: OTHER, body: { tokens: { [left.g.id]: left.viewerToken } } });
    expect(s.body.revoked).toEqual([left.g.id]);
  });

  it("a token only works for the group it was issued for", async () => {
    const a = await setup();
    const b = await call("POST", "/groups", { body: { name: "Other", deviceName: "Owner iPhone" } });
    const s = await call("POST", "/sync", { body: { tokens: { [b.body.group.id]: a.ownerToken } } });
    expect(s.body.revoked).toEqual([b.body.group.id]);
    expect(s.body.groups).toHaveLength(0);
  });

  it("pages large deltas without skipping rows", async () => {
    const { g, ownerToken } = await setup();
    const tokens = { [g.id]: ownerToken };
    const start = await call("POST", "/sync", { body: { tokens } });
    await db.query(
      `INSERT INTO nmd.places (id, group_id, name, address)
       SELECT 'p' || i, $1, 'Place ' || i, 'Addr' FROM generate_series(1, 1203) i`, [g.id]);
    let cursor = start.body.cursor, total = 0, pages = 0, more = true;
    while (more) {
      const r = await call("POST", "/sync", { body: { cursor, tokens } });
      total += r.body.places.length; cursor = r.body.cursor; more = r.body.hasMore; pages++;
    }
    expect(total).toBe(1203);
    expect(pages).toBe(3);
  });

  it("an invalid cursor asks for a full resync", async () => {
    const r = await call("POST", "/sync", { body: { cursor: "not-a-cursor!", tokens: {} } });
    expect(r.status).toBe(410);
  });
});

describe("idempotency", () => {
  it("replays the first response for a retried write", async () => {
    const { g, ownerToken } = await setup();
    const opts = { token: ownerToken, key: "retry-1", body: { name: "Clinic", address: "1" } };
    const a = await call("POST", `/groups/${g.id}/places`, opts);
    const b = await call("POST", `/groups/${g.id}/places`, opts);
    expect(b.body.place.id).toBe(a.body.place.id);
    const [{ n }] = await db.query<{ n: number }>("SELECT count(*)::int AS n FROM nmd.places");
    expect(n).toBe(1);
  });
});

describe("input checks", () => {
  it("rejects a day sheet date that doesn't exist with 400, not 500", async () => {
    const { g, ownerToken } = await setup();
    const r = await call("PUT", `/groups/${g.id}/daysheet/2026-02-30`, { token: ownerToken, body: { eventIds: [] } });
    expect(r.status).toBe(400);
    expect(r.body.code).toBe("bad_request");
  });

  it("rejects a PATCH that moves an event's end before its start", async () => {
    const { g, ownerToken } = await setup();
    const startsAt = "2026-10-24T10:00:00Z";
    const ev = await call("POST", `/groups/${g.id}/events`, { token: ownerToken, body: {
      title: "Doctor", address: "1200 Oak Ave", startsAt, endsAt: "2026-10-24T11:00:00Z" } });
    const r = await call("PATCH", `/groups/${g.id}/events/${ev.body.event.id}`, { token: ownerToken, body: { endsAt: "2026-10-24T09:00:00Z" } });
    expect(r.status).toBe(400);
    const missing = await call("PATCH", `/groups/${g.id}/events/00000000-0000-4000-8000-000000000000`, { token: ownerToken, body: { title: "x" } });
    expect(missing.status).toBe(404);
  });

  it("answers 409 when a client-chosen place id is reused without an Idempotency-Key", async () => {
    const { g, ownerToken } = await setup();
    const body = { id: "11111111-1111-4111-8111-111111111111", name: "Clinic", address: "1" };
    expect((await call("POST", `/groups/${g.id}/places`, { token: ownerToken, body })).status).toBe(201);
    const again = await call("POST", `/groups/${g.id}/places`, { token: ownerToken, body });
    expect(again.status).toBe(409);
    expect(again.body.code).toBe("conflict");
  });
});

describe("members", () => {
  it("requires a device name or a verified account to create or join", async () => {
    expect((await call("POST", "/groups", { body: { name: "No identity" } })).status).toBe(400);
    const { g } = await setup();
    expect((await call("POST", "/groups/join", { device: "device-x-000009", body: { code: g.joinCode } })).status).toBe(400);
    const viaAccount = await call("POST", "/groups/join", { device: "device-x-000009",
      body: { code: g.joinCode, provider: "google", idToken: "google:sub-123:sam@gmail.com" } });
    expect(viaAccount.status).toBe(200);
  });

  it("owner lists members with names and verified accounts", async () => {
    const { g, ownerToken } = await setup();
    await call("POST", "/groups/join", { device: "device-acct-0003",
      body: { code: g.joinCode, provider: "microsoft", idToken: "microsoft:tid:oid:ann@contoso.com" } });
    const r = await call("GET", `/groups/${g.id}/members`, { token: ownerToken });
    expect(r.status).toBe(200);
    expect(r.body.members.map((m: any) => m.role)).toEqual(["owner", "viewer", "editor"]);
    expect(r.body.members[0]).toMatchObject({ name: "Owner iPhone", isYou: true, account: null });
    expect(r.body.members[1]).toMatchObject({ name: "Mom's iPad", isYou: false });
    expect(r.body.members[2].account).toMatchObject({ provider: "microsoft" });
    expect(r.body.members[0].memberId).toBeTruthy();
    expect(JSON.stringify(r.body)).not.toContain("device-acct-0003"); // device ids stay private
  });

  it("only the owner can list or revoke", async () => {
    const { g, viewerToken } = await setup();
    expect((await call("GET", `/groups/${g.id}/members`, { device: OTHER, token: viewerToken })).status).toBe(403);
    expect((await call("DELETE", `/groups/${g.id}/members/anything`, { device: OTHER, token: viewerToken })).status).toBe(403);
  });

  it("revoking a device cuts its access and blocks rejoining by device or account", async () => {
    const { g, ownerToken, viewerToken } = await setup();
    const acct = await call("POST", "/groups/join", { device: "device-acct-0004",
      body: { code: g.joinCode, provider: "google", idToken: "google:sub-9:kim@gmail.com" } });
    const list = (await call("GET", `/groups/${g.id}/members`, { token: ownerToken })).body.members;
    const mom = list.find((m: any) => m.name === "Mom's iPad");
    const kim = list.find((m: any) => m.account?.email === "kim@gmail.com");

    expect((await call("DELETE", `/groups/${g.id}/members/${mom.memberId}`, { token: ownerToken })).status).toBe(200);
    await call("DELETE", `/groups/${g.id}/members/${kim.memberId}`, { token: ownerToken });

    const s = await call("POST", "/sync", { device: OTHER, body: { tokens: { [g.id]: viewerToken } } });
    expect(s.body.revoked).toEqual([g.id]);
    expect((await call("POST", "/groups/restore", { device: OTHER })).body.memberships).toHaveLength(0);
    expect((await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "Again" } })).status).toBe(403);
    // Same account on a brand-new device is still blocked.
    expect((await call("POST", "/groups/join", { device: "device-new-00005",
      body: { code: g.joinCode, provider: "google", idToken: "google:sub-9:kim@gmail.com" } })).status).toBe(403);
    expect(acct.status).toBe(200);
  });

  it("owner can't revoke themself; members can rename or attach an account later", async () => {
    const { g, ownerToken, viewerToken } = await setup();
    const me = (await call("GET", `/groups/${g.id}/members`, { token: ownerToken })).body.members[0];
    expect((await call("DELETE", `/groups/${g.id}/members/${me.memberId}`, { token: ownerToken })).status).toBe(409);
    const upd = await call("PATCH", `/groups/${g.id}/members/me`, { device: OTHER, token: viewerToken, body: { deviceName: "Kitchen iPad" } });
    expect(upd.body.member).toMatchObject({ name: "Kitchen iPad", isYou: true });
    const bad = await call("PATCH", `/groups/${g.id}/members/me`, { device: OTHER, token: viewerToken, body: { provider: "google", idToken: "microsoft:nope:x@y.z" } });
    expect(bad.status).toBe(401);
  });
});

describe("real token verifier", () => {
  it("rejects malformed tokens with 401 (no network needed)", async () => {
    const { verifyIdToken } = await import("../src/api/nmd/identity");
    await expect(verifyIdToken("google", "not-a-real-jwt-token-value")).rejects.toMatchObject({ status: 401 });
    await expect(verifyIdToken("microsoft", "not-a-real-jwt-token-value")).rejects.toMatchObject({ status: 401 });
  });
});
