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

export type GroupEvent = {
  id: string;
  groupId: string;
  title: string;
  location: string;
  startsAt: string;
  endsAt: string;
  /** YYYY-MM-DD when this event is part of a published day sheet. */
  daySheetDate: string | null;
  completedAt: string | null;
  updatedAt: string;
  updatedByDeviceId: string;
  deletedAt: string | null;
};

export type CheckIn = {
  id: string;
  groupId: string;
  deviceId: string;
  status: "on_my_way" | "arrived";
  label: string;
  relatedEventId: string | null;
  createdAt: string;
};

type StoreData = {
  groups: Group[];
  memberships: Membership[];
  places: Place[];
  events: GroupEvent[];
  checkins: CheckIn[];
};

const emptyStore = (): StoreData => ({
  groups: [],
  memberships: [],
  places: [],
  events: [],
  checkins: [],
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
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      groups: parsed.groups ?? [],
      memberships: parsed.memberships ?? [],
      places: parsed.places ?? [],
      events: parsed.events ?? [],
      checkins: parsed.checkins ?? [],
    };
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

export function publicEvent(event: GroupEvent) {
  return {
    id: event.id,
    groupId: event.groupId,
    title: event.title,
    location: event.location,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    daySheetDate: event.daySheetDate,
    completedAt: event.completedAt,
    updatedAt: event.updatedAt,
  };
}

export function publicCheckIn(checkin: CheckIn) {
  return {
    id: checkin.id,
    groupId: checkin.groupId,
    deviceId: checkin.deviceId,
    status: checkin.status,
    label: checkin.label,
    relatedEventId: checkin.relatedEventId,
    createdAt: checkin.createdAt,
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

/**
 * Re-issue member tokens for every group this device belongs to.
 * Used after reinstall / local data loss while the Keychain deviceId survives.
 */
export async function restoreMemberships(deviceId: string) {
  type Restored = {
    group: {
      id: string;
      name: string;
      joinCode: string | null;
      createdAt: string;
    };
    role: MemberRole;
    memberToken: string;
  };
  const results: Restored[] = [];

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const rows = await db`
      SELECT
        m.id, m.group_id, m.device_id, m.role, m.token_hash, m.created_at,
        g.id AS g_id, g.name AS g_name, g.join_code AS g_join_code, g.created_at AS g_created_at
      FROM navigate_memberships m
      JOIN navigate_groups g ON g.id = m.group_id
      WHERE m.device_id = ${deviceId}
      ORDER BY g.name ASC
    `;

    for (const raw of rows as never[]) {
      const row = raw as {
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
      };
      const membership = rowMembership(row);
      const group = rowGroup({
        id: row.g_id,
        name: row.g_name,
        join_code: row.g_join_code,
        created_at: row.g_created_at,
      });
      const token = newMemberToken();
      const tokenHash = hashToken(token);
      await db`
        UPDATE navigate_memberships
        SET token_hash = ${tokenHash}
        WHERE id = ${membership.id}
      `;
      results.push({
        group: {
          id: group.id,
          name: group.name,
          joinCode: membership.role === "owner" ? group.joinCode : null,
          createdAt: group.createdAt,
        },
        role: membership.role,
        memberToken: token,
      });
    }
    return { memberships: results };
  }

  const data = await readStore();
  const owned = data.memberships
    .filter((m) => m.deviceId === deviceId)
    .sort((a, b) => {
      const ga = data.groups.find((g) => g.id === a.groupId)?.name ?? "";
      const gb = data.groups.find((g) => g.id === b.groupId)?.name ?? "";
      return ga.localeCompare(gb);
    });

  for (const membership of owned) {
    const group = data.groups.find((g) => g.id === membership.groupId);
    if (!group) continue;
    const token = newMemberToken();
    membership.tokenHash = hashToken(token);
    results.push({
      group: {
        id: group.id,
        name: group.name,
        joinCode: membership.role === "owner" ? group.joinCode : null,
        createdAt: group.createdAt,
      },
      role: membership.role,
      memberToken: token,
    });
  }
  await writeStore(data);
  return { memberships: results };
}

/** Owner-only: permanently remove the group and soft-delete its content. */
export async function deleteGroup(groupId: string) {
  const now = new Date().toISOString();

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const existing = await db`
      SELECT id FROM navigate_groups WHERE id = ${groupId} LIMIT 1
    `;
    if (!existing[0]) return false;

    await db`
      UPDATE navigate_places
      SET deleted_at = ${now}, updated_at = ${now}
      WHERE group_id = ${groupId} AND deleted_at IS NULL
    `;
    await db`
      UPDATE navigate_events
      SET deleted_at = ${now}, updated_at = ${now}
      WHERE group_id = ${groupId} AND deleted_at IS NULL
    `;
    await db`DELETE FROM navigate_checkins WHERE group_id = ${groupId}`;
    await db`DELETE FROM navigate_memberships WHERE group_id = ${groupId}`;
    await db`DELETE FROM navigate_groups WHERE id = ${groupId}`;
    return true;
  }

  const data = await readStore();
  if (!data.groups.some((g) => g.id === groupId)) return false;

  for (const place of data.places) {
    if (place.groupId === groupId && !place.deletedAt) {
      place.deletedAt = now;
      place.updatedAt = now;
    }
  }
  for (const event of data.events) {
    if (event.groupId === groupId && !event.deletedAt) {
      event.deletedAt = now;
      event.updatedAt = now;
    }
  }
  data.checkins = data.checkins.filter((c) => c.groupId !== groupId);
  data.memberships = data.memberships.filter((m) => m.groupId !== groupId);
  data.groups = data.groups.filter((g) => g.id !== groupId);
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

function rowEvent(row: {
  id: string;
  group_id: string;
  title: string;
  location: string;
  starts_at: string | Date;
  ends_at: string | Date;
  day_sheet_date: string | Date | null;
  completed_at: string | Date | null;
  updated_at: string | Date;
  updated_by_device_id: string;
  deleted_at: string | Date | null;
}): GroupEvent {
  const day =
    row.day_sheet_date == null
      ? null
      : row.day_sheet_date instanceof Date
        ? row.day_sheet_date.toISOString().slice(0, 10)
        : String(row.day_sheet_date).slice(0, 10);
  return {
    id: row.id,
    groupId: row.group_id,
    title: row.title,
    location: row.location ?? "",
    startsAt:
      row.starts_at instanceof Date
        ? row.starts_at.toISOString()
        : String(row.starts_at),
    endsAt:
      row.ends_at instanceof Date ? row.ends_at.toISOString() : String(row.ends_at),
    daySheetDate: day,
    completedAt:
      row.completed_at == null
        ? null
        : row.completed_at instanceof Date
          ? row.completed_at.toISOString()
          : String(row.completed_at),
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

function rowCheckIn(row: {
  id: string;
  group_id: string;
  device_id: string;
  status: string;
  label: string;
  related_event_id: string | null;
  created_at: string | Date;
}): CheckIn {
  return {
    id: row.id,
    groupId: row.group_id,
    deviceId: row.device_id,
    status: row.status as CheckIn["status"],
    label: row.label ?? "",
    relatedEventId: row.related_event_id,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  };
}

export async function listEvents(groupId: string, daySheetDate?: string | null) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    if (daySheetDate) {
      const rows = await db`
        SELECT *
        FROM navigate_events
        WHERE group_id = ${groupId}
          AND deleted_at IS NULL
          AND day_sheet_date = ${daySheetDate}
        ORDER BY starts_at ASC
      `;
      return (rows as never[]).map((row) => publicEvent(rowEvent(row)));
    }
    const rows = await db`
      SELECT *
      FROM navigate_events
      WHERE group_id = ${groupId} AND deleted_at IS NULL
      ORDER BY starts_at ASC
    `;
    return (rows as never[]).map((row) => publicEvent(rowEvent(row)));
  }

  const data = await readStore();
  return data.events
    .filter(
      (e) =>
        e.groupId === groupId &&
        !e.deletedAt &&
        (!daySheetDate || e.daySheetDate === daySheetDate),
    )
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .map(publicEvent);
}

export async function addEvent(input: {
  groupId: string;
  title: string;
  location?: string;
  startsAt: string;
  endsAt: string;
  daySheetDate?: string | null;
  deviceId: string;
}) {
  const event: GroupEvent = {
    id: newId(),
    groupId: input.groupId,
    title: input.title.trim(),
    location: (input.location ?? "").trim(),
    startsAt: input.startsAt,
    endsAt: input.endsAt,
    daySheetDate: input.daySheetDate ?? null,
    completedAt: null,
    updatedAt: new Date().toISOString(),
    updatedByDeviceId: input.deviceId,
    deletedAt: null,
  };

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    await db`
      INSERT INTO navigate_events (
        id, group_id, title, location, starts_at, ends_at, day_sheet_date,
        completed_at, updated_at, updated_by_device_id, deleted_at
      ) VALUES (
        ${event.id},
        ${event.groupId},
        ${event.title},
        ${event.location},
        ${event.startsAt},
        ${event.endsAt},
        ${event.daySheetDate},
        NULL,
        ${event.updatedAt},
        ${event.updatedByDeviceId},
        NULL
      )
    `;
    return publicEvent(event);
  }

  const data = await readStore();
  data.events.push(event);
  await writeStore(data);
  return publicEvent(event);
}

export async function updateEvent(input: {
  groupId: string;
  eventId: string;
  title?: string;
  location?: string;
  startsAt?: string;
  endsAt?: string;
  daySheetDate?: string | null;
  completed?: boolean;
  deviceId: string;
}) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const rows = await db`
      SELECT * FROM navigate_events
      WHERE id = ${input.eventId} AND group_id = ${input.groupId} AND deleted_at IS NULL
      LIMIT 1
    `;
    if (!rows[0]) return null;
    const event = rowEvent(rows[0] as never);
    if (input.title !== undefined) event.title = input.title.trim();
    if (input.location !== undefined) event.location = input.location.trim();
    if (input.startsAt !== undefined) event.startsAt = input.startsAt;
    if (input.endsAt !== undefined) event.endsAt = input.endsAt;
    if (input.daySheetDate !== undefined) event.daySheetDate = input.daySheetDate;
    if (input.completed === true) event.completedAt = new Date().toISOString();
    if (input.completed === false) event.completedAt = null;
    event.updatedAt = new Date().toISOString();
    event.updatedByDeviceId = input.deviceId;
    await db`
      UPDATE navigate_events
      SET title = ${event.title},
          location = ${event.location},
          starts_at = ${event.startsAt},
          ends_at = ${event.endsAt},
          day_sheet_date = ${event.daySheetDate},
          completed_at = ${event.completedAt},
          updated_at = ${event.updatedAt},
          updated_by_device_id = ${event.updatedByDeviceId}
      WHERE id = ${event.id}
    `;
    return publicEvent(event);
  }

  const data = await readStore();
  const event = data.events.find(
    (e) => e.id === input.eventId && e.groupId === input.groupId && !e.deletedAt,
  );
  if (!event) return null;
  if (input.title !== undefined) event.title = input.title.trim();
  if (input.location !== undefined) event.location = input.location.trim();
  if (input.startsAt !== undefined) event.startsAt = input.startsAt;
  if (input.endsAt !== undefined) event.endsAt = input.endsAt;
  if (input.daySheetDate !== undefined) event.daySheetDate = input.daySheetDate;
  if (input.completed === true) event.completedAt = new Date().toISOString();
  if (input.completed === false) event.completedAt = null;
  event.updatedAt = new Date().toISOString();
  event.updatedByDeviceId = input.deviceId;
  await writeStore(data);
  return publicEvent(event);
}

export async function deleteEvent(input: {
  groupId: string;
  eventId: string;
  deviceId: string;
}) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const now = new Date().toISOString();
    const rows = await db`
      UPDATE navigate_events
      SET deleted_at = ${now}, updated_at = ${now}, updated_by_device_id = ${input.deviceId}
      WHERE id = ${input.eventId} AND group_id = ${input.groupId} AND deleted_at IS NULL
      RETURNING id
    `;
    return rows.length > 0;
  }

  const data = await readStore();
  const event = data.events.find(
    (e) => e.id === input.eventId && e.groupId === input.groupId && !e.deletedAt,
  );
  if (!event) return false;
  event.deletedAt = new Date().toISOString();
  event.updatedAt = event.deletedAt;
  event.updatedByDeviceId = input.deviceId;
  await writeStore(data);
  return true;
}

/** Publish selected events onto a day sheet date (caregiver day push). */
export async function publishDaySheet(input: {
  groupId: string;
  daySheetDate: string;
  eventIds: string[];
  deviceId: string;
}) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    await db`
      UPDATE navigate_events
      SET day_sheet_date = NULL,
          updated_at = ${new Date().toISOString()},
          updated_by_device_id = ${input.deviceId}
      WHERE group_id = ${input.groupId}
        AND day_sheet_date = ${input.daySheetDate}
        AND deleted_at IS NULL
    `;
    if (input.eventIds.length > 0) {
      for (const eventId of input.eventIds) {
        await db`
          UPDATE navigate_events
          SET day_sheet_date = ${input.daySheetDate},
              updated_at = ${new Date().toISOString()},
              updated_by_device_id = ${input.deviceId}
          WHERE id = ${eventId}
            AND group_id = ${input.groupId}
            AND deleted_at IS NULL
        `;
      }
    }
    return listEvents(input.groupId, input.daySheetDate);
  }

  const data = await readStore();
  for (const event of data.events) {
    if (
      event.groupId === input.groupId &&
      !event.deletedAt &&
      event.daySheetDate === input.daySheetDate
    ) {
      event.daySheetDate = null;
      event.updatedAt = new Date().toISOString();
      event.updatedByDeviceId = input.deviceId;
    }
  }
  for (const event of data.events) {
    if (
      input.eventIds.includes(event.id) &&
      event.groupId === input.groupId &&
      !event.deletedAt
    ) {
      event.daySheetDate = input.daySheetDate;
      event.updatedAt = new Date().toISOString();
      event.updatedByDeviceId = input.deviceId;
    }
  }
  await writeStore(data);
  return listEvents(input.groupId, input.daySheetDate);
}

export async function listCheckIns(groupId: string, limit = 20) {
  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    const rows = await db`
      SELECT * FROM navigate_checkins
      WHERE group_id = ${groupId}
      ORDER BY created_at DESC
      LIMIT ${limit}
    `;
    return (rows as never[]).map((row) => publicCheckIn(rowCheckIn(row)));
  }

  const data = await readStore();
  return data.checkins
    .filter((c) => c.groupId === groupId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit)
    .map(publicCheckIn);
}

export async function addCheckIn(input: {
  groupId: string;
  deviceId: string;
  status: CheckIn["status"];
  label?: string;
  relatedEventId?: string | null;
}) {
  const checkin: CheckIn = {
    id: newId(),
    groupId: input.groupId,
    deviceId: input.deviceId,
    status: input.status,
    label: (input.label ?? "").trim(),
    relatedEventId: input.relatedEventId ?? null,
    createdAt: new Date().toISOString(),
  };

  if (usingPostgres()) {
    await ensureSchema();
    const db = getSql();
    await db`
      INSERT INTO navigate_checkins (
        id, group_id, device_id, status, label, related_event_id, created_at
      ) VALUES (
        ${checkin.id},
        ${checkin.groupId},
        ${checkin.deviceId},
        ${checkin.status},
        ${checkin.label},
        ${checkin.relatedEventId},
        ${checkin.createdAt}
      )
    `;
    return publicCheckIn(checkin);
  }

  const data = await readStore();
  data.checkins.push(checkin);
  await writeStore(data);
  return publicCheckIn(checkin);
}
