import { randomBytes } from "node:crypto";
import type { Db } from "../db/index";
import type { Geocoder } from "../nmd/geocode";
import { hashToken, normalizeCode } from "../nmd/util";

/**
 * One-time copy from the old Navigate Groups portal (apps.fenna.tech/api/navigate)
 * into the nmd schema.
 *
 * SOURCE matches the portal tables as reported by --inspect (navigate_* tables).
 * Each query only has to return the aliased columns.
 */
export const SOURCE = {
  groups: `SELECT id, name, join_code, created_at FROM navigate_groups`,
  memberships: `SELECT group_id, device_id, role, token_hash, created_at FROM navigate_memberships`,
  places: `SELECT id, group_id, name, address, updated_at AS created_at FROM navigate_places WHERE deleted_at IS NULL`,
  // day_sheet_date: the date an event was published to the day sheet (null = not on one).
  events: `SELECT id, group_id, title, location AS address, starts_at, ends_at, day_sheet_date, updated_at AS created_at
             FROM navigate_events WHERE deleted_at IS NULL`,
};

export type SourceQueries = typeof SOURCE;

const REQUIRED: Record<keyof SourceQueries, string[]> = {
  groups: ["id", "name", "join_code"],
  memberships: ["group_id", "device_id", "role"],
  places: ["id", "group_id", "name", "address"],
  events: ["id", "group_id", "title", "address", "starts_at", "ends_at"],
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

export interface MigrationReport {
  read: Record<keyof SourceQueries | "daySheets", number>;
  skipped: string[];
  inserted?: Record<string, number>;
}

const isoOrNull = (v: unknown) => (v == null ? null : new Date(v as string).toISOString());
const dayOf = (v: unknown) => (v == null ? null : (v instanceof Date ? v.toISOString() : String(v)).slice(0, 10));

/** Lists tables and columns in the old database so SOURCE can be matched to it. */
export async function inspectOld(old: Db) {
  return old.query<{ table_name: string; columns: string }>(
    `SELECT table_name, string_agg(column_name || ' ' || data_type, ', ' ORDER BY ordinal_position) AS columns
       FROM information_schema.columns WHERE table_schema = 'public'
      GROUP BY table_name ORDER BY table_name`);
}

export async function migratePortal(
  old: Db,
  target: Db,
  opts: { apply: boolean; source?: SourceQueries; geocode?: Geocoder },
): Promise<MigrationReport> {
  const source = opts.source ?? SOURCE;
  const data = {} as Record<keyof SourceQueries, Row[]>;
  for (const key of Object.keys(source) as (keyof SourceQueries)[]) {
    try {
      data[key] = await old.query(source[key]);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      throw new Error(`Reading old "${key}" failed: ${message}\nRun with --inspect and update SOURCE.${key} in src/api/migrations/portal.ts.`);
    }
    const missing = data[key][0] ? REQUIRED[key].filter((c) => !(c in data[key][0]!)) : [];
    if (missing.length) throw new Error(`SOURCE.${key} must return columns: ${missing.join(", ")}`);
  }

  const skipped: string[] = [];
  const groupIds = new Set(data.groups.map((g) => g.id));
  const orphan = (kind: string) => (r: Row) => {
    if (groupIds.has(r.group_id)) return true;
    skipped.push(`${kind} ${r.id ?? r.device_id}: group ${r.group_id} not migrated`);
    return false;
  };

  const groups = data.groups.map((g) => ({ id: g.id, name: g.name, join_code: normalizeCode(g.join_code), created_at: isoOrNull(g.created_at) }));
  // The old portal also stored token hashes. If one is a SHA-256 hex digest (the scheme used here),
  // it's kept, so existing tokens keep working. Otherwise the membership gets an unusable hash:
  // the app's first request returns 401, it calls /groups/restore with its device id and gets a
  // fresh token. Either way nobody has to re-join.
  const memberships = data.memberships.filter(orphan("membership")).flatMap((m) => {
    const role = String(m.role).toLowerCase();
    if (!["owner", "editor", "viewer"].includes(role)) { skipped.push(`membership ${m.device_id}: unknown role ${m.role}`); return []; }
    return [{ group_id: m.group_id, device_id: m.device_id, role, token_hash: /^[0-9a-f]{64}$/.test(String(m.token_hash ?? "")) ? m.token_hash : hashToken(randomBytes(32).toString("hex")), created_at: isoOrNull(m.created_at) }];
  });
  const places = data.places.filter(orphan("place")).map((p) => ({
    id: p.id, group_id: p.group_id, name: p.name, address: p.address, lat: null as number | null, lng: null as number | null, created_at: isoOrNull(p.created_at),
  }));
  const events = data.events.filter(orphan("event")).map((e) => ({
    id: e.id, group_id: e.group_id, title: e.title, address: e.address ?? "", lat: null as number | null, lng: null as number | null,
    starts_at: isoOrNull(e.starts_at), ends_at: isoOrNull(e.ends_at ?? e.starts_at), created_at: isoOrNull(e.created_at),
  }));

  // The old portal stored the day sheet as a date on each event; the new schema keeps one row per group+day.
  const sheets = new Map<string, { group_id: string; day: string; event_ids: string[] }>();
  for (const e of data.events.filter((e) => groupIds.has(e.group_id))) {
    const day = dayOf(e.day_sheet_date);
    if (!day) continue;
    const k = `${e.group_id}|${day}`;
    if (!sheets.has(k)) sheets.set(k, { group_id: e.group_id, day, event_ids: [] });
    sheets.get(k)!.event_ids.push(e.id);
  }
  const daySheets = [...sheets.values()];

  const report: MigrationReport = {
    read: { groups: groups.length, memberships: memberships.length, places: places.length, events: events.length, daySheets: daySheets.length },
    skipped,
  };
  if (!opts.apply) return report;

  if (opts.geocode) {
    for (const row of [...places, ...events]) {
      const geo = await opts.geocode(row.address);
      if (geo) { row.lat = geo.lat; row.lng = geo.lng; }
    }
  }

  // One statement, so the whole copy is atomic. ON CONFLICT DO NOTHING makes re-runs safe.
  const [counts] = await target.query<Record<string, number>>(
    `WITH
     g AS (INSERT INTO nmd.groups (id, name, join_code, created_at)
           SELECT id, name, join_code, COALESCE(created_at, now()) FROM jsonb_to_recordset($1::text::jsonb)
             AS x(id text, name text, join_code text, created_at timestamptz)
           ON CONFLICT DO NOTHING RETURNING 1),
     m AS (INSERT INTO nmd.memberships (group_id, device_id, role, token_hash, created_at)
           SELECT group_id, device_id, role, token_hash, COALESCE(created_at, now()) FROM jsonb_to_recordset($2::text::jsonb)
             AS x(group_id text, device_id text, role text, token_hash text, created_at timestamptz)
           ON CONFLICT DO NOTHING RETURNING 1),
     p AS (INSERT INTO nmd.places (id, group_id, name, address, lat, lng, created_at)
           SELECT id, group_id, name, address, lat, lng, COALESCE(created_at, now()) FROM jsonb_to_recordset($3::text::jsonb)
             AS x(id text, group_id text, name text, address text, lat float8, lng float8, created_at timestamptz)
           ON CONFLICT DO NOTHING RETURNING 1),
     e AS (INSERT INTO nmd.events (id, group_id, title, address, lat, lng, starts_at, ends_at, created_at)
           SELECT id, group_id, title, address, lat, lng, starts_at, ends_at, COALESCE(created_at, now()) FROM jsonb_to_recordset($4::text::jsonb)
             AS x(id text, group_id text, title text, address text, lat float8, lng float8, starts_at timestamptz, ends_at timestamptz, created_at timestamptz)
           ON CONFLICT DO NOTHING RETURNING 1),
     d AS (INSERT INTO nmd.day_sheets (group_id, day, event_ids)
           SELECT group_id, day, ARRAY(SELECT jsonb_array_elements_text(event_ids)) FROM jsonb_to_recordset($5::text::jsonb)
             AS x(group_id text, day date, event_ids jsonb)
           ON CONFLICT DO NOTHING RETURNING 1)
     SELECT (SELECT count(*) FROM g)::int AS groups, (SELECT count(*) FROM m)::int AS memberships,
            (SELECT count(*) FROM p)::int AS places, (SELECT count(*) FROM e)::int AS events,
            (SELECT count(*) FROM d)::int AS "daySheets"`,
    [groups, memberships, places, events, daySheets].map((x) => JSON.stringify(x)),
  );
  report.inserted = counts;
  return report;
}
