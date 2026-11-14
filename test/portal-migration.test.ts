import { beforeEach, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { createApp } from "../src/api/app";
import { migrate, type Db } from "../src/api/db/index";
import { inspectOld, migratePortal } from "../src/api/migrations/portal";

const wrap = (pg: PGlite): Db => ({
  query: async (t, p = []) => (await pg.query(t, p as any[])).rows as any,
  exec: async (t) => { await pg.exec(t); },
});

let old: Db, target: Db;

beforeEach(async () => {
  old = wrap(new PGlite());
  target = wrap(new PGlite());
  await migrate(target);
  // Stand-in for the old portal schema (shape inferred from the old app's API models).
  await old.exec(`
    CREATE TABLE navigate_groups (id text PRIMARY KEY, name text, join_code text, created_at timestamptz DEFAULT now());
    CREATE TABLE navigate_memberships (id text, group_id text, device_id text, role text, token_hash text, created_at timestamptz DEFAULT now());
    CREATE TABLE navigate_places (id text PRIMARY KEY, group_id text, name text, address text, updated_at timestamptz DEFAULT now(),
                                  updated_by_device_id text, deleted_at timestamptz);
    CREATE TABLE navigate_events (id text PRIMARY KEY, group_id text, title text, location text, starts_at timestamptz, ends_at timestamptz,
                                  day_sheet_date date, completed_at timestamptz, updated_at timestamptz DEFAULT now(),
                                  updated_by_device_id text, deleted_at timestamptz);
    CREATE TABLE navigate_checkins (id text, group_id text, device_id text, status text, label text, related_event_id text, created_at timestamptz);

    INSERT INTO navigate_groups (id, name, join_code) VALUES ('g-care', 'Mom''s care', 'k7q4mx');
    INSERT INTO navigate_memberships (id, group_id, device_id, role, token_hash) VALUES
      ('m1', 'g-care', 'device-owner-0001', 'owner', encode(sha256('owner-old-token'), 'hex')),
      ('m2', 'g-care', 'device-mom-00002', 'Viewer', 'bcrypt$not-sha256'),
      ('m3', 'g-missing', 'device-owner-0001', 'owner', 'x');
    INSERT INTO navigate_places (id, group_id, name, address) VALUES
      ('p1', 'g-care', 'Bayview Clinic', '1200 Oak Ave'),
      ('p2', 'g-missing', 'Orphan', '1 Nowhere'),
      ('p3', 'g-care', 'Removed', '9 Gone St');
    UPDATE navigate_places SET deleted_at = now() WHERE id = 'p3';
    INSERT INTO navigate_events (id, group_id, title, location, starts_at, ends_at, day_sheet_date) VALUES
      ('e1', 'g-care', 'Doctor', '1200 Oak Ave', now() + interval '1 hour', now() + interval '2 hours', current_date),
      ('e2', 'g-care', 'Lunch', 'Corner Bistro', now() + interval '3 hours', now() + interval '4 hours', NULL);
  `);
});

it("inspect lists the old tables", async () => {
  const tables = (await inspectOld(old)).map((t) => t.table_name);
  expect(tables).toContain("navigate_events");
});

it("dry run reads and reports without writing", async () => {
  const r = await migratePortal(old, target, { apply: false });
  expect(r.read).toMatchObject({ groups: 1, memberships: 2, places: 1, events: 2, daySheets: 1 });
  expect(r.skipped.length).toBe(2); // membership and place of a group that no longer exists
  const [{ n }] = await target.query<{ n: number }>("SELECT count(*)::int AS n FROM nmd.groups");
  expect(n).toBe(0);
});

it("applies once, is safe to re-run, and members recover access via restore + sync", async () => {
  const first = await migratePortal(old, target, { apply: true, geocode: async () => ({ lat: 3, lng: 4 }) });
  expect(first.inserted).toEqual({ groups: 1, memberships: 2, places: 1, events: 2, daySheets: 1 });
  const again = await migratePortal(old, target, { apply: true });
  expect(again.inserted).toEqual({ groups: 0, memberships: 0, places: 0, events: 0, daySheets: 0 });

  const app = createApp({ db: () => target, geocode: async () => null });
  const headers = { "Content-Type": "application/json", "X-Device-Id": "device-mom-00002" };
  const restored = (await (await app.request("/nmd/groups/restore", { method: "POST", headers })).json()) as any;
  expect(restored.memberships).toHaveLength(1);
  const { group, token } = restored.memberships[0];
  expect(group.role).toBe("viewer");
  expect(group.joinCode).toBeUndefined();

  const sync = (await (await app.request("/nmd/sync", {
    method: "POST", headers, body: JSON.stringify({ cursor: null, tokens: { [group.id]: token } }),
  })).json()) as any;
  expect(sync.places).toMatchObject([{ name: "Bayview Clinic", lat: 3, lng: 4 }]);
  expect(sync.events.map((e: any) => e.title).sort()).toEqual(["Doctor", "Lunch"]);
  expect(sync.daySheets).toHaveLength(1);
  expect(sync.daySheets[0].eventIds).toEqual(["e1"]);

  const owner = (await (await app.request("/nmd/groups/restore", { method: "POST",
    headers: { ...headers, "X-Device-Id": "device-owner-0001" } })).json()) as any;
  expect(owner.memberships[0].group.joinCode).toBe("K7Q4MX"); // normalized
});

it("keeps SHA-256 token hashes so existing tokens work without a restore", async () => {
  await migratePortal(old, target, { apply: true });
  const app = createApp({ db: () => target, geocode: async () => null });
  const res = await app.request("/nmd/sync", { method: "POST",
    headers: { "Content-Type": "application/json", "X-Device-Id": "device-owner-0001" },
    body: JSON.stringify({ tokens: { "g-care": "owner-old-token" } }) });
  const body = (await res.json()) as any;
  expect(body.revoked).toEqual([]);
  expect(body.groups[0].role).toBe("owner");
});

it("explains how to fix SOURCE when a table name is wrong", async () => {
  await old.exec("ALTER TABLE navigate_events RENAME TO events_v1");
  await expect(migratePortal(old, target, { apply: false })).rejects.toThrow(/--inspect.*SOURCE\.events/s);
});
