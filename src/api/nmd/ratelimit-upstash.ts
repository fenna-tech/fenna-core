import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { combineLimiters, createMemoryRateLimiter, type CallerLimiter, type RateLimiter } from "./ratelimit";

export const ETA_WINDOW_MS = 10 * 60 * 1000;
export const ETA_DEVICE_LIMIT = 60;
export const ETA_IP_LIMIT = 120;

const warned = new Set<string>();
const warnOnce = (msg: string) => {
  if (warned.has(msg)) return;
  warned.add(msg);
  console.warn(msg);
};

function upstashLimiter(redis: Redis, limit: number, prefix: string): RateLimiter {
  const rl = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(limit, "10 m"), prefix, analytics: false });
  return async (key) => {
    const r = await rl.limit(key);
    return { ok: r.success, retryAfterSeconds: Math.max(1, Math.ceil((r.reset - Date.now()) / 1000)) };
  };
}

/**
 * Per-device and per-IP limits over a 10-minute sliding window.
 *
 * Uses Upstash Redis when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are both set, so the
 * count is shared across serverless instances. When they are missing (local dev, tests) it falls back to
 * in-memory counters with the same limits, and it falls back the same way if Upstash errors at runtime.
 * It never rejects requests just because the store is unavailable.
 */
function createCallerLimiter(name: string, deviceLimit: number, ipLimit: number, env: Record<string, string | undefined>): CallerLimiter {
  const memory = combineLimiters(
    createMemoryRateLimiter({ limit: deviceLimit, windowMs: ETA_WINDOW_MS }),
    createMemoryRateLimiter({ limit: ipLimit, windowMs: ETA_WINDOW_MS }),
  );
  const url = env.UPSTASH_REDIS_REST_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    warnOnce(`[${name}] UPSTASH_REDIS_REST_URL/TOKEN not set; using per-instance in-memory rate limits.`);
    return memory;
  }
  const redis = new Redis({ url, token });
  const remote = combineLimiters(
    upstashLimiter(redis, deviceLimit, `fenna:nmd:${name}:device`),
    upstashLimiter(redis, ipLimit, `fenna:nmd:${name}:ip`),
  );
  return async (who) => {
    try {
      return await remote(who);
    } catch {
      warnOnce(`[${name}] Upstash rate limiter unavailable; using per-instance in-memory rate limits.`);
      return memory(who);
    }
  };
}

/** GET /api/nmd/eta: 60 requests per 10 minutes per device, 120 per IP. */
export const createDefaultEtaLimiter = (env: Record<string, string | undefined> = process.env) =>
  createCallerLimiter("eta", ETA_DEVICE_LIMIT, ETA_IP_LIMIT, env);

/** POST /api/nmd/groups/join: stops join-code guessing. 20 tries per 10 minutes per device, 60 per IP. */
export const JOIN_DEVICE_LIMIT = 20;
export const JOIN_IP_LIMIT = 60;
export const createDefaultJoinLimiter = (env: Record<string, string | undefined> = process.env) =>
  createCallerLimiter("join", JOIN_DEVICE_LIMIT, JOIN_IP_LIMIT, env);
