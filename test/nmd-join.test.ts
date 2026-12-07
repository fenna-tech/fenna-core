import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { createApp, type AppDeps } from "../src/api/app";
import { migrate, type Db } from "../src/api/db/index";
import { fail } from "../src/api/nmd/util";

let db: Db;
let limiter: AppDeps["joinLimiter"];
let app: ReturnType<typeof createApp>;

// One database for the file (PGlite start-up is the slow part); each test creates its own group.
beforeAll(async () => {
  const pg = new PGlite();
  db = {
    query: async (t, p = []) => (await pg.query(t, p as any[])).rows as any,
    exec: async (t) => { await pg.exec(t); },
  };
  await migrate(db);
});

beforeEach(() => {
  limiter = undefined;
  app = createApp({
    db: () => db, geocode: async () => null,
    joinLimiter: (k) => (limiter ? limiter(k) : Promise.resolve({ ok: true, retryAfterSeconds: 0 })),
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
  const res = await app.request(`/api/nmd${path}`, { method, headers, body: opts.body === undefined ? undefined : JSON.stringify(opts.body) });
  return { status: res.status, headers: res.headers, body: (await res.json()) as any };
}

async function group() {
  const created = await call("POST", "/groups", { body: { name: "Mom's care", deviceName: "Owner iPhone" } });
  return { g: created.body.group, ownerToken: created.body.token as string };
}

describe("POST /groups/join status and code", () => {
  it("unknown code: 404 invalid_code", async () => {
    const r = await call("POST", "/groups/join", { device: OTHER, body: { code: "ZZZZZZ", deviceName: "iPad" } });
    expect(r.status).toBe(404);
    expect(r.body).toEqual({ error: "No group matches that code.", code: "invalid_code" });
  });

  it("rotated code: the old code is 404 invalid_code, the new one works", async () => {
    const { g, ownerToken } = await group();
    const rotated = await call("PATCH", `/groups/${g.id}`, { token: ownerToken, body: { rotateCode: true } });
    const old = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "iPad" } });
    expect(old.status).toBe(404);
    expect(old.body.code).toBe("invalid_code");
    const fresh = await call("POST", "/groups/join", { device: OTHER, body: { code: rotated.body.group.joinCode, deviceName: "iPad" } });
    expect(fresh.status).toBe(200);
  });

  it("deleted group: its code is 404 invalid_code", async () => {
    const { g, ownerToken } = await group();
    await call("DELETE", `/groups/${g.id}`, { token: ownerToken });
    const r = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "iPad" } });
    expect(r.status).toBe(404);
    expect(r.body.code).toBe("invalid_code");
  });

  it("removed device: 403 join_blocked, also for the same account on a new device", async () => {
    const { g, ownerToken } = await group();
    await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, provider: "google", idToken: "google:sub-9:kim@gmail.com" } });
    const kim = (await call("GET", `/groups/${g.id}/members`, { token: ownerToken })).body.members.find((m: any) => !m.isYou);
    await call("DELETE", `/groups/${g.id}/members/${kim.memberId}`, { token: ownerToken });

    const sameDevice = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "Again" } });
    expect(sameDevice.status).toBe(403);
    expect(sameDevice.body).toEqual({ error: "The owner removed this device from the group.", code: "join_blocked" });

    const newDevice = await call("POST", "/groups/join", { device: "device-new-00005", body: { code: g.joinCode, provider: "google", idToken: "google:sub-9:kim@gmail.com" } });
    expect(newDevice.status).toBe(403);
    expect(newDevice.body.code).toBe("join_blocked");
  });

  it("a member who left on their own can rejoin (not blocked)", async () => {
    const { g } = await group();
    const first = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "iPad" } });
    await call("DELETE", `/groups/${g.id}/members/me`, { device: OTHER, token: first.body.token });
    expect((await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "iPad" } })).status).toBe(200);
  });

  it("already an active member: 200 with the group, role kept, and a fresh token", async () => {
    const { g, ownerToken } = await group();
    const first = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "iPad" } });
    expect(first.body.group.role).toBe("editor");
    const again = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, asViewer: true, deviceName: "iPad" } });
    expect(again.status).toBe(200);
    expect(again.body.code).toBeUndefined(); // no error code: it is a normal success
    expect(again.body.group).toMatchObject({ id: g.id, role: "editor" }); // asViewer does not demote
    expect(again.body.token).not.toBe(first.body.token);
    // The previous token no longer works; the new one does.
    expect((await call("POST", `/groups/${g.id}/places`, { device: OTHER, token: first.body.token, body: { name: "A", address: "1" } })).status).toBe(401);
    expect((await call("POST", `/groups/${g.id}/places`, { device: OTHER, token: again.body.token, body: { name: "A", address: "1" } })).status).toBe(201);

    // The owner joining their own group keeps the owner role and the join code.
    const owner = await call("POST", "/groups/join", { body: { code: g.joinCode, deviceName: "Owner iPhone" } });
    expect(owner.status).toBe(200);
    expect(owner.body.group).toMatchObject({ role: "owner", joinCode: g.joinCode });
    expect(ownerToken).not.toBe(owner.body.token);
  });

  it("rate limited: 429 rate_limited with Retry-After seconds", async () => {
    const { g } = await group();
    const seen: unknown[] = [];
    limiter = async (k) => { seen.push(k); return { ok: false, retryAfterSeconds: 41.2 }; };
    const r = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "iPad" } });
    expect(r.status).toBe(429);
    expect(r.body.code).toBe("rate_limited");
    expect(typeof r.body.error).toBe("string");
    expect(r.headers.get("Retry-After")).toBe("42");
    expect(seen).toEqual([{ deviceId: OTHER, ip: undefined }]);
  });

  it("a 429 is not stored by the idempotency store, so a retry under the same key is evaluated again", async () => {
    const { g } = await group();
    const send = () => call("POST", "/groups/join", { device: OTHER, key: "join-retry", body: { code: g.joinCode, deviceName: "iPad" } });
    limiter = async () => ({ ok: false, retryAfterSeconds: 30 });
    const blocked = await send();
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBe("30");
    const [{ n }] = await db.query<{ n: number }>("SELECT count(*)::int AS n FROM nmd.idempotency_keys WHERE key = 'join-retry'");
    expect(n).toBe(0);
    limiter = undefined;
    const retry = await send();
    expect(retry.status).toBe(200);
    expect(retry.body.group.id).toBe(g.id);
  });

  it("by default, join is limited to 20 attempts per device so codes can't be guessed", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const bare = createApp({ db: () => db, geocode: async () => null });
    const guess = () => bare.request("/api/nmd/groups/join", {
      method: "POST", headers: { "Content-Type": "application/json", "X-Device-Id": OTHER },
      body: JSON.stringify({ code: "ZZZZZZ", deviceName: "iPad" }),
    });
    for (let i = 0; i < 20; i++) expect((await guess()).status).toBe(404);
    const blocked = await guess();
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("Retry-After"))).toBeGreaterThan(0);
  });
});

describe("error contract facts the API doc states", () => {
  it("replays 401 and 403 answers for the same device + Idempotency-Key", async () => {
    const { g } = await group();
    const joined = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, asViewer: true, deviceName: "iPad" } });
    const place = { name: "A", address: "1" };

    // 401: first try with a bad token, retry with the right one under the same key.
    const bad = await call("POST", `/groups/${g.id}/places`, { device: OTHER, token: "nope", key: "k-401", body: place });
    expect(bad.status).toBe(401);
    const retry401 = await call("POST", `/groups/${g.id}/places`, { device: OTHER, token: joined.body.token, key: "k-401", body: place });
    expect(retry401.status).toBe(401);
    expect(retry401.body).toEqual(bad.body);

    // 403: a viewer is forbidden; the replay is still 403.
    const forbidden = await call("POST", `/groups/${g.id}/places`, { device: OTHER, token: joined.body.token, key: "k-403", body: place });
    expect(forbidden.status).toBe(403);
    const retry403 = await call("POST", `/groups/${g.id}/places`, { device: OTHER, token: joined.body.token, key: "k-403", body: place });
    expect(retry403.status).toBe(403);
    expect(retry403.body).toEqual(forbidden.body);

    // The same key on another device is a different entry.
    const otherDevice = await call("POST", `/groups/${g.id}/places`, { device: OWNER, token: "nope", key: "k-403", body: place });
    expect(otherDevice.status).toBe(401);

    // Missing/invalid X-Device-Id is rejected before the store, so it is never stored.
    const res = await app.request("/api/nmd/groups/join", { method: "POST", headers: { "Idempotency-Key": "k-dev" }, body: "{}" });
    expect(res.status).toBe(400);
    const [{ n }] = await db.query<{ n: number }>("SELECT count(*)::int AS n FROM nmd.idempotency_keys WHERE key = 'k-dev'");
    expect(n).toBe(0);
  });

  it("an invalid or stale token on /sync is listed in `revoked` with a 200, not a 401", async () => {
    const { g } = await group();
    const joined = await call("POST", "/groups/join", { device: OTHER, body: { code: g.joinCode, deviceName: "iPad" } });
    await call("POST", "/groups/restore", { device: OTHER }); // rotates the token
    const s = await call("POST", "/sync", { device: OTHER, body: { tokens: { [g.id]: joined.body.token, nope: "bogus" } } });
    expect(s.status).toBe(200);
    expect(s.body.revoked.sort()).toEqual([g.id, "nope"].sort());
  });

  it("only an invalid /sync cursor returns 410 gone", async () => {
    const r = await call("POST", "/sync", { body: { cursor: "not-a-cursor!", tokens: {} } });
    expect(r.status).toBe(410);
    expect(r.body.code).toBe("gone");
  });
});
