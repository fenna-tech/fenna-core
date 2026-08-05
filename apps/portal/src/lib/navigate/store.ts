import { createHash, randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { ensureSchema, getSql, usingPostgres } from "./db";

export type MemberRole = "owner" | "editor" | "viewer";

export type Group = {
  id: string;
  name: string;
  joinCode: string;
  createdAt: string;
};

export type Membership = {
  id: string;
  groupId: string;
  deviceId: string;
  role: MemberRole;
  tokenHash: string;
  createdAt: string;
};

export type Place = {
  id: string;
  groupId: string;
  name: string;
  address: string;
  updatedAt: string;
  updatedByDeviceId: string;
  deletedAt: string | null;
};

type StoreData = {
  groups: Group[];
  memberships: Membership[];
  places: Place[];
};

const emptyStore = (): StoreData => ({
  groups: [],
  memberships: [],
  places: [],
});

function storePath() {
  return (
    process.env.NAVIGATE_STORE_PATH ??
    join(process.cwd(), "data", "navigate-store.json")
  );
}

async function readStore(): Promise<StoreData> {
  try {
    const raw = await readFile(storePath(), "utf8");
    return JSON.parse(raw) as StoreData;
  } catch {
    return emptyStore();
  }
}

async function writeStore(data: StoreData) {
  const path = storePath();
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(data, null, 2), "utf8");
}

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function newId() {
  return randomBytes(16).toString("hex");
}

export function newJoinCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  const bytes = randomBytes(8);
  for (let i = 0; i < 8; i++) {
    code += alphabet[bytes[i]! % alphabet.length];
  }
  return `${code.slice(0, 4)}-${code.slice(4)}`;
}

export function newMemberToken() {
  return randomBytes(24).toString("base64url");
}

export function publicGroup(group: Group) {
  return {
    id: group.id,
    name: group.name,
    joinCode: group.joinCode,
    createdAt: group.createdAt,
  };
}

export function publicPlace(place: Place) {
  return {
    id: place.id,
    groupId: place.groupId,
    name: place.name,
    address: place.address,
    updatedAt: place.updatedAt,
  };
}

function normalizeCode(code: string) {
  return code.trim().toUpperCase().replace(/[\s-]+/g, "");
}

function rowGroup(row: {
  id: string;
  name: string;
  join_code: string;
  created_at: string | Date;
}): Group {
  return {
    id: row.id,
    name: row.name,
    joinCode: row.join_code,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  };
}

function rowMembership(row: {
  id: string;
  group_id: string;
  device_id: string;
  role: string;
  token_hash: string;
  created_at: string | Date;
}): Membership {
  return {
    id: row.id,
    groupId: row.group_id,
    deviceId: row.device_id,
    role: row.role as MemberRole,
    tokenHash: row.token_hash,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  };
}

function rowPlace(row: {
  id: string;
  group_id: string;
  name: string;
  address: string;
  updated_at: string | Date;
  updated_by_device_id: string;
  deleted_at: string | Date | null;
}): Place {
  return {
    id: row.id,
    groupId: row.group_id,
    name: row.name,
    address: row.address,
    updatedAt:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : String(row.updated_at),
    updatedByDeviceId: row.updated_by_device_id,
    deletedAt:
      row.deleted_at == null
        ? null
        : row.deleted_at instanceof Date
          ? row.deleted_at.toISOString()
          : String(row.deleted_at),
  };
}

export async function createGroup(input: {
  name: string;
  deviceId: string;
}) {
  const group: Group = {
    id: newId(),
    name: input.name.trim(),
    joinCode: newJoinCode(),
    createdAt: new Date().toISOString(),
  };
  const token = newMemberToken();
  const membership: Membership = {
    id: newId(),
    groupId: group.id,
    deviceId: input.deviceId,
    role: "owner",
    tokenHash: hashToken(token),
    createdAt: new Date().toISOString(),
  };

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    await db`
      INSERT INTO navigate_groups (id, name, join_code, created_at)
      VALUES (${group.id}, ${group.name}, ${group.joinCode}, ${group.createdAt})
    `;
    await db`
      INSERT INTO navigate_memberships (id, group_id, device_id, role, token_hash, created_at)
      VALUES (
        ${membership.id},
        ${membership.groupId},
        ${membership.deviceId},
        ${membership.role},
        ${membership.tokenHash},
        ${membership.createdAt}
      )
    `;
  } else {
    const data = await readStore();
    data.groups.push(group);
    data.memberships.push(membership);
    await writeStore(data);
  }

  return {
    group: publicGroup(group),
    role: membership.role,
    memberToken: token,
  };
}

export async function joinGroup(input: {
  code: string;
  deviceId: string;
  role: Exclude<MemberRole, "owner">;
}) {
  const normalized = normalizeCode(input.code);

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const groups = await db`
      SELECT id, name, join_code, created_at
      FROM navigate_groups
      WHERE REPLACE(join_code, '-', '') = ${normalized}
      LIMIT 1
    `;
    if (!groups[0]) return { error: "invalid_code" as const };
    const group = rowGroup(groups[0] as never);

    const existingRows = await db`
      SELECT id, group_id, device_id, role, token_hash, created_at
      FROM navigate_memberships
      WHERE group_id = ${group.id} AND device_id = ${input.deviceId}
      LIMIT 1
    `;
    const token = newMemberToken();
    const tokenHash = hashToken(token);

    if (existingRows[0]) {
      const existing = rowMembership(existingRows[0] as never);
      const nextRole = existing.role === "owner" ? existing.role : input.role;
      await db`
        UPDATE navigate_memberships
        SET token_hash = ${tokenHash}, role = ${nextRole}
        WHERE id = ${existing.id}
      `;
      return {
        group: publicGroup(group),
        role: nextRole,
        memberToken: token,
      };
    }

    const membership: Membership = {
      id: newId(),
      groupId: group.id,
      deviceId: input.deviceId,
      role: input.role,
      tokenHash,
      createdAt: new Date().toISOString(),
    };
    await db`
      INSERT INTO navigate_memberships (id, group_id, device_id, role, token_hash, created_at)
      VALUES (
        ${membership.id},
        ${membership.groupId},
        ${membership.deviceId},
        ${membership.role},
        ${membership.tokenHash},
        ${membership.createdAt}
      )
    `;
    return {
      group: publicGroup(group),
      role: membership.role,
      memberToken: token,
    };
  }

  const data = await readStore();
  const group = data.groups.find(
    (g) => normalizeCode(g.joinCode) === normalized,
  );
  if (!group) return { error: "invalid_code" as const };

  const existing = data.memberships.find(
    (m) => m.groupId === group.id && m.deviceId === input.deviceId,
  );
  if (existing) {
    const token = newMemberToken();
    existing.tokenHash = hashToken(token);
    if (existing.role !== "owner") existing.role = input.role;
    await writeStore(data);
    return {
      group: publicGroup(group),
      role: existing.role,
      memberToken: token,
    };
  }

  const token = newMemberToken();
  const membership: Membership = {
    id: newId(),
    groupId: group.id,
    deviceId: input.deviceId,
    role: input.role,
    tokenHash: hashToken(token),
    createdAt: new Date().toISOString(),
  };
  data.memberships.push(membership);
  await writeStore(data);
  return {
    group: publicGroup(group),
    role: membership.role,
    memberToken: token,
  };
}

export async function authenticate(input: {
  groupId: string;
  deviceId: string;
  memberToken: string;
}) {
  const tokenHash = hashToken(input.memberToken);

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const rows = await db`
      SELECT
        m.id, m.group_id, m.device_id, m.role, m.token_hash, m.created_at,
        g.id AS g_id, g.name AS g_name, g.join_code AS g_join_code, g.created_at AS g_created_at
      FROM navigate_memberships m
      JOIN navigate_groups g ON g.id = m.group_id
      WHERE m.group_id = ${input.groupId}
        AND m.device_id = ${input.deviceId}
        AND m.token_hash = ${tokenHash}
      LIMIT 1
    `;
    const row = rows[0] as
      | {
          id: string;
          group_id: string;
          device_id: string;
          role: string;
          token_hash: string;
          created_at: string | Date;
          g_id: string;
          g_name: string;
          g_join_code: string;
          g_created_at: string | Date;
        }
      | undefined;
    if (!row) return null;
    return {
      group: rowGroup({
        id: row.g_id,
        name: row.g_name,
        join_code: row.g_join_code,
        created_at: row.g_created_at,
      }),
      membership: rowMembership(row),
    };
  }

  const data = await readStore();
  const membership = data.memberships.find(
    (m) =>
      m.groupId === input.groupId &&
      m.deviceId === input.deviceId &&
      m.tokenHash === tokenHash,
  );
  if (!membership) return null;
  const group = data.groups.find((g) => g.id === input.groupId);
  if (!group) return null;
  return { group, membership };
}

export async function listPlaces(groupId: string) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const rows = await db`
      SELECT id, group_id, name, address, updated_at, updated_by_device_id, deleted_at
      FROM navigate_places
      WHERE group_id = ${groupId} AND deleted_at IS NULL
      ORDER BY name ASC
    `;
    return (rows as never[]).map((row) => publicPlace(rowPlace(row)));
  }

  const data = await readStore();
  return data.places
    .filter((p) => p.groupId === groupId && !p.deletedAt)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(publicPlace);
}

export async function addPlace(input: {
  groupId: string;
  name: string;
  address: string;
  deviceId: string;
}) {
  const place: Place = {
    id: newId(),
    groupId: input.groupId,
    name: input.name.trim(),
    address: input.address.trim(),
    updatedAt: new Date().toISOString(),
    updatedByDeviceId: input.deviceId,
    deletedAt: null,
  };

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    await db`
      INSERT INTO navigate_places (
        id, group_id, name, address, updated_at, updated_by_device_id, deleted_at
      ) VALUES (
        ${place.id},
        ${place.groupId},
        ${place.name},
        ${place.address},
        ${place.updatedAt},
        ${place.updatedByDeviceId},
        NULL
      )
    `;
    return publicPlace(place);
  }

  const data = await readStore();
  data.places.push(place);
  await writeStore(data);
  return publicPlace(place);
}

export async function updatePlace(input: {
  groupId: string;
  placeId: string;
  name?: string;
  address?: string;
  deviceId: string;
}) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const rows = await db`
      SELECT id, group_id, name, address, updated_at, updated_by_device_id, deleted_at
      FROM navigate_places
      WHERE id = ${input.placeId} AND group_id = ${input.groupId} AND deleted_at IS NULL
      LIMIT 1
    `;
    if (!rows[0]) return null;
    const place = rowPlace(rows[0] as never);
    if (input.name !== undefined) place.name = input.name.trim();
    if (input.address !== undefined) place.address = input.address.trim();
    place.updatedAt = new Date().toISOString();
    place.updatedByDeviceId = input.deviceId;
    await db`
      UPDATE navigate_places
      SET name = ${place.name},
          address = ${place.address},
          updated_at = ${place.updatedAt},
          updated_by_device_id = ${place.updatedByDeviceId}
      WHERE id = ${place.id}
    `;
    return publicPlace(place);
  }

  const data = await readStore();
  const place = data.places.find(
    (p) => p.id === input.placeId && p.groupId === input.groupId && !p.deletedAt,
  );
  if (!place) return null;
  if (input.name !== undefined) place.name = input.name.trim();
  if (input.address !== undefined) place.address = input.address.trim();
  place.updatedAt = new Date().toISOString();
  place.updatedByDeviceId = input.deviceId;
  await writeStore(data);
  return publicPlace(place);
}

export async function deletePlace(input: {
  groupId: string;
  placeId: string;
  deviceId: string;
}) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const now = new Date().toISOString();
    const rows = await db`
      UPDATE navigate_places
      SET deleted_at = ${now},
          updated_at = ${now},
          updated_by_device_id = ${input.deviceId}
      WHERE id = ${input.placeId}
        AND group_id = ${input.groupId}
        AND deleted_at IS NULL
      RETURNING id
    `;
    return rows.length > 0;
  }

  const data = await readStore();
  const place = data.places.find(
    (p) => p.id === input.placeId && p.groupId === input.groupId && !p.deletedAt,
  );
  if (!place) return false;
  place.deletedAt = new Date().toISOString();
  place.updatedByDeviceId = input.deviceId;
  place.updatedAt = place.deletedAt;
  await writeStore(data);
  return true;
}

export async function leaveGroup(input: {
  groupId: string;
  deviceId: string;
}) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const rows = await db`
      DELETE FROM navigate_memberships
      WHERE group_id = ${input.groupId} AND device_id = ${input.deviceId}
      RETURNING id
    `;
    return rows.length > 0;
  }

  const data = await readStore();
  const before = data.memberships.length;
  data.memberships = data.memberships.filter(
    (m) => !(m.groupId === input.groupId && m.deviceId === input.deviceId),
  );
  if (data.memberships.length === before) return false;
  await writeStore(data);
  return true;
}

export async function rotateJoinCode(groupId: string) {
  const next = newJoinCode();

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const rows = await db`
      UPDATE navigate_groups
      SET join_code = ${next}
      WHERE id = ${groupId}
      RETURNING id, name, join_code, created_at
    `;
    if (!rows[0]) return null;
    return publicGroup(rowGroup(rows[0] as never));
  }

  const data = await readStore();
  const group = data.groups.find((g) => g.id === groupId);
  if (!group) return null;
  group.joinCode = next;
  await writeStore(data);
  return publicGroup(group);
}

export function canWrite(role: MemberRole) {
  return role === "owner" || role === "editor";
}
