-- Members are identified by a verified Google/Microsoft account or a device name,
-- and owners can revoke individual devices.
ALTER TABLE nmd.memberships ADD COLUMN IF NOT EXISTS member_id text;
UPDATE nmd.memberships SET member_id = md5(random()::text || clock_timestamp()::text || group_id || device_id) WHERE member_id IS NULL;
ALTER TABLE nmd.memberships ALTER COLUMN member_id SET DEFAULT md5(random()::text || clock_timestamp()::text);
ALTER TABLE nmd.memberships ALTER COLUMN member_id SET NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS memberships_member_id ON nmd.memberships (member_id);

ALTER TABLE nmd.memberships ADD COLUMN IF NOT EXISTS device_name text;
ALTER TABLE nmd.memberships ADD COLUMN IF NOT EXISTS account_provider text CHECK (account_provider IN ('google', 'microsoft'));
ALTER TABLE nmd.memberships ADD COLUMN IF NOT EXISTS account_subject text;
ALTER TABLE nmd.memberships ADD COLUMN IF NOT EXISTS account_email text;
-- Set when an owner removes the device (deleted_at alone means the member left on their own).
ALTER TABLE nmd.memberships ADD COLUMN IF NOT EXISTS revoked_at timestamptz;
CREATE INDEX IF NOT EXISTS memberships_account ON nmd.memberships (group_id, account_provider, account_subject);
