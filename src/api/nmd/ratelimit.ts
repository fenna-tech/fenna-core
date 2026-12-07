import { fail } from "./util";

export interface RateLimitResult {
  ok: boolean;
  /** Seconds until the caller may try again. Only meaningful when ok is false. */
  retryAfterSeconds: number;
}

/** Decides whether the caller identified by `key` may proceed. */
export type RateLimiter = (key: string) => Promise<RateLimitResult>;

/** Throws 429 `{ error, code: "rate_limited" }` with a Retry-After header (whole seconds, at least 1). */
export function rateLimited(retryAfterSeconds: number): never {
  const secs = Math.max(1, Math.ceil(retryAfterSeconds));
  fail(429, "rate_limited", "Too many requests. Try again shortly.", { "Retry-After": String(secs) });
}

/** No-op when no limiter is configured. */
export async function enforceRateLimit(limiter: CallerLimiter | undefined, who: { deviceId: string; ip?: string }): Promise<void> {
  if (!limiter) return;
  const r = await limiter(who);
  if (!r.ok) rateLimited(r.retryAfterSeconds);
}

const OK: RateLimitResult = { ok: true, retryAfterSeconds: 0 };

/**
 * Sliding-log limiter held in process memory. Used when Upstash is not configured (local dev, tests)
 * and as the fallback when Upstash errors. On serverless each instance counts separately, so it is a
 * best-effort guard there, not a global limit.
 */
export function createMemoryRateLimiter(opts: { limit: number; windowMs: number; now?: () => number }): RateLimiter {
  const hits = new Map<string, number[]>();
  const now = opts.now ?? Date.now;
  return async (key) => {
    const t = now();
    const recent = (hits.get(key) ?? []).filter((x) => x > t - opts.windowMs);
    if (recent.length >= opts.limit) {
      hits.set(key, recent);
      return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((recent[0]! + opts.windowMs - t) / 1000)) };
    }
    recent.push(t);
    hits.set(key, recent);
    if (hits.size > 10_000) for (const [k, v] of hits) if (v.every((x) => x <= t - opts.windowMs)) hits.delete(k);
    return OK;
  };
}

/** Who is calling, for limiters that count per device and per network address. */
export type CallerLimiter = (who: { deviceId: string; ip?: string }) => Promise<RateLimitResult>;

/** Passes only when both the per-device and the per-IP limiter pass; reports the longer wait when both fail. */
export function combineLimiters(device: RateLimiter, ip: RateLimiter): CallerLimiter {
  return async ({ deviceId, ip: addr }) => {
    const results = await Promise.all([device(deviceId), addr ? ip(addr) : Promise.resolve(OK)]);
    const failed = results.filter((r) => !r.ok);
    return failed.length ? { ok: false, retryAfterSeconds: Math.max(...failed.map((r) => r.retryAfterSeconds)) } : OK;
  };
}
