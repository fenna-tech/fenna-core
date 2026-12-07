import { parseDeviceId } from "./auth";
import type { CallerLimiter } from "./ratelimit";

/**
 * GET /api/nmd/eta?from=<lat>,<lng>&to=<lat>,<lng>&mode=driving|walking|cycling
 *
 * Travel time and distance between two points via openrouteservice. Framework-free (Request in, Response
 * out) so the Next route file stays thin and tests can inject fetch, the limiter, the key and the cache.
 */

export type EtaMode = "driving" | "walking" | "cycling";
const PROFILES: Record<EtaMode, string> = { driving: "driving-car", walking: "foot-walking", cycling: "cycling-regular" };

export const ETA_MAX_KM = 500;
const ORS_BASE = "https://api.openrouteservice.org/v2/directions";
const FALLBACK_RETRY_AFTER = 30;

export interface EtaResult { minutes: number; distance_m: number; traffic: false; source: "ors" }

export interface EtaCache {
  get(key: string): EtaResult | undefined;
  set(key: string, value: EtaResult): void;
}

/** Small in-memory cache with a TTL and a size cap (oldest entry goes first). */
export function createEtaCache(opts: { ttlMs?: number; max?: number; now?: () => number } = {}): EtaCache {
  const ttl = opts.ttlMs ?? 120_000, max = opts.max ?? 500, now = opts.now ?? Date.now;
  const store = new Map<string, { at: number; value: EtaResult }>();
  return {
    get(key) {
      const hit = store.get(key);
      if (!hit) return undefined;
      if (now() - hit.at >= ttl) { store.delete(key); return undefined; }
      return hit.value;
    },
    set(key, value) {
      store.delete(key);
      store.set(key, { at: now(), value });
      if (store.size > max) store.delete(store.keys().next().value!);
    },
  };
}

export interface EtaDeps {
  /** Per-device and per-IP rate limiting. Omit to disable (tests). */
  limiter?: CallerLimiter;
  fetch?: typeof fetch;
  /** Reads the ORS key. Defaults to process.env.ORS_API_KEY. */
  apiKey?: () => string | undefined;
  /** Defaults to a fresh in-memory cache; pass false to disable caching. */
  cache?: EtaCache | false;
  timeoutMs?: number;
  /** Receives short, non-sensitive failure tags. Defaults to console.error. */
  log?: (message: string) => void;
}

type ErrCode =
  | "bad_request" | "unauthorized" | "no_route" | "unsupported_mode" | "too_far"
  | "rate_limited" | "upstream" | "upstream_busy" | "method_not_allowed" | "server";

function err(status: number, code: ErrCode, message: string, headers: Record<string, string> = {}) {
  return Response.json({ error: message, code }, { status, headers: { ...headers, "Cache-Control": "no-store" } });
}

const ok = (body: EtaResult) => Response.json(body, { headers: { "Cache-Control": "private, max-age=120" } });

const LAT_LNG = /^(-?\d{1,3}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/;
// Math.round(-0.4) is -0; adding 0 normalizes it so the cache key and ORS body never contain "-0".
const round4 = (n: number) => Math.round(n * 1e4) / 1e4 + 0;

/** Parses "lat,lng", validates ranges on the raw value, and rounds to 4 decimals (about 11 m). */
function parsePoint(raw: string | null): { lat: number; lng: number } | undefined {
  const m = LAT_LNG.exec((raw ?? "").trim());
  if (!m) return undefined;
  const lat = Number(m[1]), lng = Number(m[2]);
  if (!(lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180)) return undefined;
  return { lat: round4(lat), lng: round4(lng) };
}

function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function clientIp(req: Request): string | undefined {
  const xff = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return xff || req.headers.get("x-real-ip")?.trim() || undefined;
}

/** ORS error bodies look like { error: { code: 2010, message } } (older: { error: 2010 }). */
function orsErrorCode(body: unknown): number | undefined {
  const e = (body as { error?: unknown } | null)?.error;
  if (typeof e === "number") return e;
  const c = (e as { code?: unknown } | null)?.code;
  return typeof c === "number" ? c : undefined;
}

function retryAfterFrom(res: Response): string {
  const n = Number(res.headers.get("Retry-After"));
  return String(Number.isFinite(n) && n >= 1 ? Math.min(Math.ceil(n), 3600) : FALLBACK_RETRY_AFTER);
}

/** For every method other than GET on the eta route. */
export function methodNotAllowed(): Response {
  return err(405, "method_not_allowed", "Use GET.", { Allow: "GET" });
}

export function createEtaHandler(deps: EtaDeps = {}) {
  const cache = deps.cache === false ? undefined : (deps.cache ?? createEtaCache());
  const log = deps.log ?? ((m: string) => console.error(m));

  async function handle(req: Request): Promise<Response> {
    const deviceId = parseDeviceId(req.headers.get("X-Device-Id"));
    if (!deviceId) return err(401, "unauthorized", "Missing or invalid X-Device-Id header.");

    if (deps.limiter) {
      const limit = await deps.limiter({ deviceId, ip: clientIp(req) });
      if (!limit.ok) {
        const secs = Math.max(1, Math.ceil(limit.retryAfterSeconds));
        return err(429, "rate_limited", "Too many requests. Try again shortly.", { "Retry-After": String(secs) });
      }
    }

    const q = new URL(req.url).searchParams;
    const from = parsePoint(q.get("from"));
    const to = parsePoint(q.get("to"));
    const mode = (q.get("mode") ?? "").trim().toLowerCase();
    if (!from) return err(400, "bad_request", "from must be <lat>,<lng> with lat in [-90,90] and lng in [-180,180].");
    if (!to) return err(400, "bad_request", "to must be <lat>,<lng> with lat in [-90,90] and lng in [-180,180].");
    if (!mode) return err(400, "bad_request", "mode is required: driving, walking or cycling.");
    if (mode === "transit") return err(422, "unsupported_mode", "Transit isn't supported. Use driving, walking or cycling.");
    if (!Object.hasOwn(PROFILES, mode)) return err(400, "bad_request", "mode must be driving, walking or cycling.");
    const profile = PROFILES[mode as EtaMode];

    if (from.lat === to.lat && from.lng === to.lng) return ok({ minutes: 0, distance_m: 0, traffic: false, source: "ors" });
    if (haversineKm(from, to) > ETA_MAX_KM) return err(422, "too_far", `Those points are more than ${ETA_MAX_KM} km apart.`);

    const cacheKey = `${profile}|${from.lat},${from.lng}|${to.lat},${to.lng}`;
    const cached = cache?.get(cacheKey);
    if (cached) return ok(cached);

    const key = (deps.apiKey ?? (() => process.env.ORS_API_KEY))();
    if (!key) {
      log("[eta] ORS_API_KEY is not set");
      return err(500, "server", "Something went wrong.");
    }

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), deps.timeoutMs ?? 8000);
    let res: Response, json: unknown = null;
    try {
      res = await (deps.fetch ?? fetch)(`${ORS_BASE}/${profile}`, {
        method: "POST",
        headers: { Authorization: key, "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ coordinates: [[from.lng, from.lat], [to.lng, to.lat]] }),
        signal: ctrl.signal,
        cache: "no-store",
      });
      json = await res.json().catch(() => null);
    } catch (e) {
      log(`[eta] upstream request failed (${(e as Error)?.name === "AbortError" ? "timeout" : "network"})`);
      return err(502, "upstream", "The routing service is unavailable.");
    } finally {
      clearTimeout(timer);
    }

    if (res.status === 429) {
      log("[eta] upstream rate limited");
      return err(503, "upstream_busy", "The routing service is busy. Try again shortly.", { "Retry-After": retryAfterFrom(res) });
    }
    if (!res.ok) {
      const code = orsErrorCode(json);
      if (res.status === 404 || code === 2009 || code === 2010) return err(404, "no_route", "No route found between those points.");
      if (code === 2004) return err(422, "too_far", "Those points are too far apart for this mode.");
      log(`[eta] upstream error status ${res.status}${code ? ` code ${code}` : ""}`);
      return err(502, "upstream", "The routing service is unavailable.");
    }

    const summary = (json as { routes?: { summary?: { duration?: unknown; distance?: unknown } }[] } | null)?.routes?.[0]?.summary;
    const duration = summary?.duration, distance = summary?.distance;
    if (typeof duration !== "number" || typeof distance !== "number" || !Number.isFinite(duration) || !Number.isFinite(distance) || duration < 0 || distance < 0) {
      log("[eta] upstream returned an unexpected body");
      return err(502, "upstream", "The routing service is unavailable.");
    }
    const result: EtaResult = { minutes: Math.ceil(duration / 60), distance_m: Math.round(distance), traffic: false, source: "ors" };
    cache?.set(cacheKey, result);
    return ok(result);
  }

  return async (req: Request): Promise<Response> => {
    try {
      return await handle(req);
    } catch (e) {
      log(`[eta] unhandled ${(e as Error)?.name ?? "error"}`);
      return err(500, "server", "Something went wrong.");
    }
  };
}
