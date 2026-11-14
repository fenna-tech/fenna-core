import type { Db } from "../db/index";
import { daySheetOut, eventOut, groupOut, placeOut } from "./serialize";
import { decodeCursor, encodeCursor, hashToken } from "./util";

export const PAGE_SIZE = 500;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;
const seqOf = (r: Row) => BigInt(r.seq);
const maxSeq = (a: bigint, b: bigint) => (a > b ? a : b);

/**
 * One call returns every change across the device's groups since `cursor`.
 *
 * - Groups the device joined (or whose role changed) since the cursor get a full snapshot.
 * - Other groups get only rows with change_seq > cursor, including soft deletes.
 * - Results are paged by change_seq. `hasMore` means "call again with the new cursor".
 */
export async function runSync(db: Db, deviceId: string, cursorIn: string | null | undefined, tokens: Record<string, string>) {
  const cursor = decodeCursor(cursorIn);
  const requested = Object.keys(tokens);
  const hashes = requested.map((g) => hashToken(tokens[g]!));

  const members = hashes.length === 0 ? [] : await db.query<Row>(
    `SELECT m.group_id, m.role, m.token_hash, m.change_seq::text AS m_seq, g.change_seq::text AS g_seq,
            (g.deleted_at IS NOT NULL) AS group_deleted, g.*
       FROM nmd.memberships m JOIN nmd.groups g ON g.id = m.group_id
      WHERE m.device_id = $1 AND m.token_hash = ANY($2::text[]) AND m.deleted_at IS NULL`,
    [deviceId, hashes],
  );
  // A token must match the group it was sent for.
  const valid = members.filter((m) => tokens[m.group_id] !== undefined && hashToken(tokens[m.group_id]!) === m.token_hash);
  const byGroup = new Map(valid.map((m) => [m.group_id as string, m]));

  const revoked = requested.filter((g) => !byGroup.has(g));
  const deletedGroups = valid.filter((m) => m.group_deleted && BigInt(m.g_seq) > cursor).map((m) => m.group_id as string);
  const live = valid.filter((m) => !m.group_deleted);
  const fresh = live.filter((m) => BigInt(m.m_seq) > cursor).map((m) => m.group_id as string);
  const delta = live.filter((m) => BigInt(m.m_seq) <= cursor).map((m) => m.group_id as string);

  let next = cursor;
  for (const m of valid) next = maxSeq(next, maxSeq(BigInt(m.m_seq), m.group_deleted ? BigInt(m.g_seq) : 0n));

  const groups = live
    .filter((m) => fresh.includes(m.group_id) || BigInt(m.g_seq) > cursor)
    .map((m) => groupOut(m, m.role));

  // Full snapshots for newly joined groups (live rows only; past events trimmed).
  const [fPlaces, fEvents, fSheets] = fresh.length === 0 ? [[], [], []] : await Promise.all([
    db.query<Row>(`SELECT *, change_seq::text AS seq FROM nmd.places WHERE group_id = ANY($1::text[]) AND deleted_at IS NULL`, [fresh]),
    db.query<Row>(`SELECT *, change_seq::text AS seq FROM nmd.events WHERE group_id = ANY($1::text[]) AND deleted_at IS NULL
                     AND ends_at > now() - interval '1 day'`, [fresh]),
    db.query<Row>(`SELECT *, change_seq::text AS seq FROM nmd.day_sheets WHERE group_id = ANY($1::text[]) AND day >= current_date - 1`, [fresh]),
  ]);

  // Deltas for groups the device already has, paged by change_seq.
  const page = (table: string) => db.query<Row>(
    `SELECT *, change_seq::text AS seq FROM nmd.${table}
      WHERE group_id = ANY($1::text[]) AND change_seq > $2 ORDER BY change_seq LIMIT ${PAGE_SIZE + 1}`,
    [delta, cursor.toString()],
  );
  const [dPlaces, dEvents, dSheets] = delta.length === 0 ? [[], [], []] : await Promise.all([page("places"), page("events"), page("day_sheets")]);

  // If any table overflowed, cut every table at the lowest overflow point so nothing is skipped.
  let cutoff: bigint | null = null;
  for (const rows of [dPlaces, dEvents, dSheets]) {
    if (rows.length > PAGE_SIZE) {
      const last = seqOf(rows[PAGE_SIZE - 1]!);
      cutoff = cutoff === null || last < cutoff ? last : cutoff;
    }
  }
  const keep = (rows: Row[]) => (cutoff === null ? rows : rows.filter((r) => seqOf(r) <= cutoff!));
  const places = keep(dPlaces), events = keep(dEvents), sheets = keep(dSheets);

  // Without paging, everything up to the newest row seen (snapshot or delta) is now on the client.
  // With paging, resume from the cutoff; snapshot rows past it may repeat, which clients upsert harmlessly.
  if (cutoff !== null) next = cutoff;
  else for (const r of [...places, ...events, ...sheets, ...fPlaces, ...fEvents, ...fSheets]) next = maxSeq(next, seqOf(r));

  return {
    cursor: encodeCursor(next),
    groups,
    places: [...fPlaces, ...places.filter((r) => !r.deleted_at)].map(placeOut),
    events: [...fEvents, ...events.filter((r) => !r.deleted_at)].map(eventOut),
    daySheets: [...fSheets, ...sheets].map(daySheetOut),
    deleted: {
      groups: deletedGroups,
      places: places.filter((r) => r.deleted_at).map((r) => r.id as string),
      events: events.filter((r) => r.deleted_at).map((r) => r.id as string),
    },
    revoked,
    hasMore: cutoff !== null,
  };
}
