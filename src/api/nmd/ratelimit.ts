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
export async function enforceRateLimit(limiter: RateLimiter | undefined, key: string): Promise<void> {
  if (!limiter) return;
  const r = await limiter(key);
  if (!r.ok) rateLimited(r.retryAfterSeconds);
}
