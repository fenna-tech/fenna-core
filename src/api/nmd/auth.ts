import type { Context, MiddlewareHandler } from "hono";
import type { Db } from "../db/index";
import { fail, hashToken } from "./util";

export type Role = "owner" | "editor" | "viewer";
export interface Membership { groupId: string; deviceId: string; role: Role }

export type NmdEnv = {
  Variables: { db: Db; deviceId: string; member?: Membership };
};

/** The X-Device-Id rule shared by every handler: a trimmed string of 8 to 128 characters. */
export function parseDeviceId(header: string | null | undefined): string | undefined {
  const id = header?.trim();
  return id && id.length >= 8 && id.length <= 128 ? id : undefined;
}

/** Every NavigateMyDay request identifies the install with X-Device-Id. */
export const requireDevice: MiddlewareHandler<NmdEnv> = async (c, next) => {
  const id = parseDeviceId(c.req.header("X-Device-Id"));
  if (!id) fail(400, "bad_request", "Missing or invalid X-Device-Id header.");
  c.set("deviceId", id);
  await next();
};

export function bearer(c: Context): string | undefined {
  const h = c.req.header("Authorization");
  return h?.startsWith("Bearer ") ? h.slice(7).trim() : undefined;
}

/** Loads the caller's membership for :id from their bearer token. */
export const requireMember = (min: Role = "viewer"): MiddlewareHandler<NmdEnv> => async (c, next) => {
  const token = bearer(c);
  if (!token) fail(401, "unauthorized", "Missing group token.");
  const groupId = c.req.param("id")!;
  const [m] = await c.var.db.query<{ role: Role; deleted: boolean }>(
    `SELECT m.role, (g.deleted_at IS NOT NULL) AS deleted
       FROM nmd.memberships m JOIN nmd.groups g ON g.id = m.group_id
      WHERE m.group_id = $1 AND m.token_hash = $2 AND m.device_id = $3 AND m.deleted_at IS NULL`,
    [groupId, hashToken(token), c.var.deviceId],
  );
  if (!m) fail(401, "unauthorized", "Group token is invalid or expired.");
  if (m.deleted) fail(404, "not_found", "This group was deleted.");
  if (rank[m.role] < rank[min]) fail(403, "forbidden", min === "owner" ? "Only the group owner can do this." : "You have view-only access to this group.");
  c.set("member", { groupId, deviceId: c.var.deviceId, role: m.role });
  await next();
};

const rank: Record<Role, number> = { viewer: 0, editor: 1, owner: 2 };
