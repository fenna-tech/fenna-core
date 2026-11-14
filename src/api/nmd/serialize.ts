import { iso } from "./util";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

export const groupOut = (r: Row, role: string) => ({
  id: r.id,
  name: r.name,
  role,
  // Only owners see the join code.
  joinCode: role === "owner" ? r.join_code : undefined,
  updatedAt: iso(r.updated_at),
});

export const placeOut = (r: Row) => ({
  id: r.id,
  groupId: r.group_id,
  name: r.name,
  address: r.address,
  lat: r.lat ?? null,
  lng: r.lng ?? null,
  updatedAt: iso(r.updated_at),
});

export const eventOut = (r: Row) => ({
  id: r.id,
  groupId: r.group_id,
  title: r.title,
  address: r.address,
  lat: r.lat ?? null,
  lng: r.lng ?? null,
  startsAt: iso(r.starts_at),
  endsAt: iso(r.ends_at),
  updatedAt: iso(r.updated_at),
});

export const daySheetOut = (r: Row) => ({
  groupId: r.group_id,
  date: r.day instanceof Date ? r.day.toISOString().slice(0, 10) : String(r.day).slice(0, 10),
  eventIds: r.event_ids ?? [],
  updatedAt: iso(r.updated_at),
});

export const memberOut = (r: Row, you: string) => ({
  memberId: r.member_id,
  role: r.role,
  name: r.device_name ?? null,
  account: r.account_provider ? { provider: r.account_provider, email: r.account_email ?? null } : null,
  joinedAt: iso(r.created_at),
  isYou: r.device_id === you,
});
