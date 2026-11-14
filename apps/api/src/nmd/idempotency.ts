import type { MiddlewareHandler } from "hono";
import type { NmdEnv } from "./auth.js";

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
  if (hit) return c.json(hit.body as object, hit.status as 200);

  await next();

  const status = c.res.status;
  if (status >= 500) return;
  const body = await c.res.clone().json().catch(() => null);
  await db.query(
    `INSERT INTO nmd.idempotency_keys (device_id, key, status, body) VALUES ($1, $2, $3, $4)
     ON CONFLICT DO NOTHING`,
    [c.var.deviceId, key, status, JSON.stringify(body ?? {})],
  );
  if (Math.random() < 0.01) {
    await db.query("DELETE FROM nmd.idempotency_keys WHERE created_at < now() - interval '24 hours'");
  }
};
