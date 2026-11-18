import type { MiddlewareHandler } from "hono";
import type { NmdEnv } from "./auth";

/** Rows written before the cast above hold the body as a JSON string; decode those back to the object. */
function unwrap(body: unknown): object {
  if (typeof body !== "string") return (body ?? {}) as object;
  try { return JSON.parse(body) as object; } catch { return {}; }
}

/**
 * Replays the stored response when a write is retried with the same Idempotency-Key,
 * so the app's offline queue can resend safely.
 */
export const idempotency: MiddlewareHandler<NmdEnv> = async (c, next) => {
  const key = c.req.header("Idempotency-Key");
  if (!key || c.req.method === "GET") return next();
  const db = c.var.db;
  const [hit] = await db.query<{ status: number; body: unknown }>(
    "SELECT status, body FROM nmd.idempotency_keys WHERE device_id = $1 AND key = $2",
    [c.var.deviceId, key],
  );
  if (hit) return c.json(unwrap(hit.body), hit.status as 200);

  await next();

  const status = c.res.status;
  // 5xx and "try again later" answers (408, 425, 429) are transient: replaying one would pin the caller to it
  // for the life of the key (and the stored copy has no Retry-After header).
  if (status >= 500 || status === 408 || status === 425 || status === 429) return;
  const body = await c.res.clone().json().catch(() => null);
  await db.query(
    // $4 is cast through text: postgres.js JSON-stringifies any param the server types as jsonb, which would
    // double-encode this already-stringified body and replay it later as a quoted string.
    `INSERT INTO nmd.idempotency_keys (device_id, key, status, body) VALUES ($1, $2, $3, $4::text::jsonb)
     ON CONFLICT DO NOTHING`,
    [c.var.deviceId, key, status, JSON.stringify(body ?? {})],
  );
  if (Math.random() < 0.01) {
    await db.query("DELETE FROM nmd.idempotency_keys WHERE created_at < now() - interval '24 hours'");
  }
};
