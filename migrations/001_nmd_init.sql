-- NavigateMyDay groups (schema "nmd" so other fenna.tech products can live alongside).
CREATE SCHEMA IF NOT EXISTS nmd;

-- One global sequence: every insert/update/soft-delete gets a new change_seq.
-- The sync cursor is the highest change_seq a client has seen.
CREATE SEQUENCE IF NOT EXISTS nmd.change_seq;

CREATE OR REPLACE FUNCTION nmd.bump_change_seq() RETURNS trigger AS $$
BEGIN
  NEW.change_seq := nextval('nmd.change_seq');
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS nmd.groups (
  id          text PRIMARY KEY,
  name        text NOT NULL,
  join_code   text NOT NULL UNIQUE,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  deleted_at  timestamptz,
  change_seq  bigint NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS nmd.memberships (
  group_id    text NOT NULL REFERENCES nmd.groups(id),
  device_id   text NOT NULL,
  role        text NOT NULL CHECK (role IN ('owner', 'editor', 'viewer')),
  token_hash  text NOT NULL UNIQUE,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  deleted_at  timestamptz,
  change_seq  bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (group_id, device_id)
);
CREATE INDEX IF NOT EXISTS memberships_device ON nmd.memberships (device_id);

CREATE TABLE IF NOT EXISTS nmd.places (
  id          text PRIMARY KEY,
  group_id    text NOT NULL REFERENCES nmd.groups(id),
  name        text NOT NULL,
  address     text NOT NULL,
  lat         double precision,
  lng         double precision,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  deleted_at  timestamptz,
  change_seq  bigint NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS places_sync ON nmd.places (group_id, change_seq);

CREATE TABLE IF NOT EXISTS nmd.events (
  id          text PRIMARY KEY,
  group_id    text NOT NULL REFERENCES nmd.groups(id),
  title       text NOT NULL,
  address     text NOT NULL,
  lat         double precision,
  lng         double precision,
  starts_at   timestamptz NOT NULL,
  ends_at     timestamptz NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  deleted_at  timestamptz,
  change_seq  bigint NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS events_sync ON nmd.events (group_id, change_seq);

CREATE TABLE IF NOT EXISTS nmd.day_sheets (
  group_id    text NOT NULL REFERENCES nmd.groups(id),
  day         date NOT NULL,
  event_ids   text[] NOT NULL DEFAULT '{}',
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  change_seq  bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (group_id, day)
);
CREATE INDEX IF NOT EXISTS day_sheets_sync ON nmd.day_sheets (group_id, change_seq);

CREATE INDEX IF NOT EXISTS groups_sync ON nmd.groups (change_seq);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['groups', 'memberships', 'places', 'events', 'day_sheets'] LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS %I_seq ON nmd.%I', t, t);
    EXECUTE format('CREATE TRIGGER %I_seq BEFORE INSERT OR UPDATE ON nmd.%I
                    FOR EACH ROW EXECUTE FUNCTION nmd.bump_change_seq()', t, t);
  END LOOP;
END $$;

-- Retries from the app's offline queue send the same Idempotency-Key; the stored
-- response is replayed instead of writing twice. Rows older than 24h are pruned.
CREATE TABLE IF NOT EXISTS nmd.idempotency_keys (
  device_id   text NOT NULL,
  key         text NOT NULL,
  status      int NOT NULL,
  body        jsonb NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (device_id, key)
);

CREATE TABLE IF NOT EXISTS public.schema_migrations (
  name        text PRIMARY KEY,
  applied_at  timestamptz NOT NULL DEFAULT now()
);
