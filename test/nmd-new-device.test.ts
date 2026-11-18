import { randomUUID } from "node:crypto";
import { beforeAll, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { createApp } from "../src/api/app";
import { migrate, type Db } from "../src/api/db/index";
import { encodeCursor } from "../src/api/nmd/util";

let db: Db;
let app: ReturnType<typeof createApp>;

// One database for the file: every test uses its own random device id, and PGlite start-up is the slow part.
beforeAll(async () => {
  const pg = new PGlite();
  db = {
    query: async (t, p = []) => (await pg.query(t, p as any[])).rows as any,
    exec: async (t) => { await pg.exec(t); },
  };
  await migrate(db);
  app = createApp({ db: () => db, geocode: async () => null });
});

async function post(path: string, device: string, body?: unknown, raw?: string) {
  const res = await app.request(`/api/nmd${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Device-Id": device },
    body: raw ?? (body === undefined ? undefined : JSON.stringify(body)),
  });
  return { status: res.status, body: (await res.json()) as any };
}

const EMPTY_SYNC = { groups: [], places: [], events: [], daySheets: [], deleted: { groups: [], places: [], events: [] }, revoked: [], hasMore: false };

describe("brand-new device (no rows anywhere)", () => {
  it("POST /groups/restore returns 200 with no memberships", async () => {
    const r = await post("/groups/restore", randomUUID());
    expect(r.status).toBe(200);
    expect(r.body).toEqual({ memberships: [] });
  });

  it("POST /groups/restore works with no body and with an empty JSON body", async () => {
    expect((await post("/groups/restore", randomUUID(), {})).status).toBe(200);
    expect((await post("/groups/restore", randomUUID(), undefined, "")).status).toBe(200);
  });

  it("POST /sync with empty tokens and no cursor returns 200 with empty results", async () => {
    const r = await post("/sync", randomUUID(), { tokens: {} });
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject(EMPTY_SYNC);
    expect(typeof r.body.cursor).toBe("string");
  });

  it.each([
    ["null cursor", null],
    ["empty-string cursor", ""],
    ["valid cursor", encodeCursor(12345n)],
    ["zero cursor", encodeCursor(0n)],
  ])("POST /sync with empty tokens and %s returns 200 with empty results", async (_n, cursor) => {
    const r = await post("/sync", randomUUID(), { cursor, tokens: {} });
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject(EMPTY_SYNC);
  });

  it("POST /sync with an empty cursor-less body of tokens keeps the cursor from regressing", async () => {
    const r = await post("/sync", randomUUID(), { cursor: encodeCursor(99n), tokens: {} });
    expect(Buffer.from(r.body.cursor, "base64url").toString()).toBe("99");
  });

  it("restore then sync back-to-back, as the app does on first open", async () => {
    const device = randomUUID();
    const restored = await post("/groups/restore", device);
    expect(restored.body.memberships).toEqual([]);
    const synced = await post("/sync", device, { tokens: {} });
    expect(synced.status).toBe(200);
    expect(synced.body).toMatchObject(EMPTY_SYNC);
  });
});

describe("idempotent replay of the new-device calls", () => {
  it("replays restore and sync as JSON objects, not strings", async () => {
    const device = randomUUID();
    for (const [path, body] of [["/groups/restore", undefined], ["/sync", { tokens: {} }]] as const) {
      const send = async () => {
        const res = await app.request(`/api/nmd${path}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Device-Id": device, "Idempotency-Key": `k-${path}` },
          body: body === undefined ? undefined : JSON.stringify(body),
        });
        return { status: res.status, body: await res.json() };
      };
      const first = await send();
      const replay = await send();
      expect(first.status).toBe(200);
      expect(typeof replay.body).toBe("object");
      expect(replay).toEqual(first);
    }
    const [row] = await db.query<{ t: string }>(
      "SELECT jsonb_typeof(body) AS t FROM nmd.idempotency_keys WHERE device_id = $1 LIMIT 1", [device]);
    expect(row!.t).toBe("object");
  });

  it("still replays rows an earlier version stored as a JSON string", async () => {
    const device = randomUUID();
    await db.query(
      `INSERT INTO nmd.idempotency_keys (device_id, key, status, body) VALUES ($1, 'legacy', 200, $2::text::jsonb)`,
      [device, JSON.stringify(JSON.stringify({ memberships: [] }))],
    );
    const res = await app.request("/api/nmd/groups/restore", {
      method: "POST", headers: { "X-Device-Id": device, "Idempotency-Key": "legacy" },
    });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ memberships: [] });
  });
});
