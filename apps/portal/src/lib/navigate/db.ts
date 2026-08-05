import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let sql: NeonQueryFunction<false, false> | null = null;
let schemaReady: Promise<void> | null = null;

export function databaseUrl() {
  return process.env.DATABASE_URL?.trim() || null;
}

export function usingPostgres() {
  return Boolean(databaseUrl());
}

export function getSql() {
  const url = databaseUrl();
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  if (!sql) {
    sql = neon(url);
  }
  return sql;
}

export async function ensureSchema() {
  if (!usingPostgres()) return;
  if (!schemaReady) {
    schemaReady = (async () => {
      const db = getSql();
      await db`
        CREATE TABLE IF NOT EXISTS navigate_groups (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          join_code TEXT NOT NULL UNIQUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await db`
        CREATE TABLE IF NOT EXISTS navigate_memberships (
          id TEXT PRIMARY KEY,
          group_id TEXT NOT NULL REFERENCES navigate_groups(id) ON DELETE CASCADE,
          device_id TEXT NOT NULL,
          role TEXT NOT NULL CHECK (role IN ('owner', 'editor', 'viewer')),
          token_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (group_id, device_id)
        )
      `;
      await db`
        CREATE TABLE IF NOT EXISTS navigate_places (
          id TEXT PRIMARY KEY,
          group_id TEXT NOT NULL REFERENCES navigate_groups(id) ON DELETE CASCADE,
          name TEXT NOT NULL,
          address TEXT NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_by_device_id TEXT NOT NULL,
          deleted_at TIMESTAMPTZ
        )
      `;
      await db`
        CREATE INDEX IF NOT EXISTS navigate_places_group_idx
        ON navigate_places (group_id)
        WHERE deleted_at IS NULL
      `;
      await db`
        CREATE INDEX IF NOT EXISTS navigate_groups_join_code_idx
        ON navigate_groups (join_code)
      `;
      await db`
        CREATE TABLE IF NOT EXISTS navigate_events (
          id TEXT PRIMARY KEY,
          group_id TEXT NOT NULL REFERENCES navigate_groups(id) ON DELETE CASCADE,
          title TEXT NOT NULL,
          location TEXT NOT NULL DEFAULT '',
          starts_at TIMESTAMPTZ NOT NULL,
          ends_at TIMESTAMPTZ NOT NULL,
          day_sheet_date DATE,
          completed_at TIMESTAMPTZ,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_by_device_id TEXT NOT NULL,
          deleted_at TIMESTAMPTZ
        )
      `;
      await db`
        CREATE INDEX IF NOT EXISTS navigate_events_group_idx
        ON navigate_events (group_id, starts_at)
        WHERE deleted_at IS NULL
      `;
      await db`
        CREATE TABLE IF NOT EXISTS navigate_checkins (
          id TEXT PRIMARY KEY,
          group_id TEXT NOT NULL REFERENCES navigate_groups(id) ON DELETE CASCADE,
          device_id TEXT NOT NULL,
          status TEXT NOT NULL CHECK (status IN ('on_my_way', 'arrived')),
          label TEXT NOT NULL DEFAULT '',
          related_event_id TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await db`
        CREATE INDEX IF NOT EXISTS navigate_checkins_group_idx
        ON navigate_checkins (group_id, created_at DESC)
      `;
    })();
  }
  await schemaReady;
}
