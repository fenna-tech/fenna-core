import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import { createEtaCache, createEtaHandler, type EtaDeps } from "../src/api/nmd/eta";
import { combineLimiters, createMemoryRateLimiter } from "../src/api/nmd/ratelimit";

const KEY = "test-ors-key-0123456789";
const DEVICE = "device-eta-0001";
const NYC = "40.7128,-74.0060";
const BKLYN = "40.6782,-73.9442";

const orsOk = (duration: number, distance: number) => Response.json({ routes: [{ summary: { duration, distance } }] });

let fetchMock: ReturnType<typeof vi.fn>;
let log: Mock<(message: string) => void>;

function makeHandler(over: Partial<EtaDeps> = {}) {
  return createEtaHandler({ fetch: fetchMock as unknown as typeof fetch, apiKey: () => KEY, log, ...over });
}

async function get(
  handler: ReturnType<typeof makeHandler>,
  query: Record<string, string> | string,
  headers: Record<string, string> = { "X-Device-Id": DEVICE },
) {
  const qs = typeof query === "string" ? query : new URLSearchParams(query).toString();
  const res = await handler(new Request(`https://fenna.test/api/nmd/eta?${qs}`, { headers }));
  const text = await res.text();
  return { res, status: res.status, text, body: JSON.parse(text) as any };
}

const valid = { from: NYC, to: BKLYN, mode: "driving" };

function expectError(r: Awaited<ReturnType<typeof get>>, status: number, code: string) {
  expect(r.status).toBe(status);
  expect(r.body.code).toBe(code);
  expect(typeof r.body.error).toBe("string");
  expect(Object.keys(r.body).sort()).toEqual(["code", "error"]);
  expect(r.res.headers.get("Cache-Control")).toBe("no-store");
  expect(r.text).not.toContain(KEY);
}

beforeEach(() => {
  fetchMock = vi.fn(async () => orsOk(754.2, 8123.6));
  log = vi.fn<(message: string) => void>();
});

describe("200", () => {
  it("returns minutes (ceil), distance (round), traffic false and source ors, cacheable for 2 minutes", async () => {
    const r = await get(makeHandler(), valid);
    expect(r.status).toBe(200);
    expect(r.body).toEqual({ minutes: 13, distance_m: 8124, traffic: false, source: "ors" });
    expect(r.res.headers.get("Cache-Control")).toBe("private, max-age=120");
  });

  it("calls ORS with the profile, [lng,lat] order, rounded coordinates, and the key in Authorization", async () => {
    await get(makeHandler(), { from: "40.712776,-74.005974", to: "40.678199,-73.944199", mode: "driving" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://api.openrouteservice.org/v2/directions/driving-car");
    expect(init.method).toBe("POST");
    expect(init.headers.Authorization).toBe(KEY);
    expect(JSON.parse(init.body)).toEqual({ coordinates: [[-74.006, 40.7128], [-73.9442, 40.6782]] });
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it.each([
    ["driving", "driving-car"], ["walking", "foot-walking"], ["cycling", "cycling-regular"],
    ["Driving", "driving-car"], ["WALKING", "foot-walking"], [" Cycling ", "cycling-regular"],
  ])("mode %s uses profile %s", async (mode, profile) => {
    const r = await get(makeHandler(), { ...valid, mode });
    expect(r.status).toBe(200);
    expect(fetchMock.mock.calls[0]![0]).toBe(`https://api.openrouteservice.org/v2/directions/${profile}`);
  });

  it("rounds a whole minute up only when there is a remainder, and 0 seconds stays 0", async () => {
    fetchMock.mockResolvedValueOnce(orsOk(600, 1000));
    expect((await get(makeHandler(), valid)).body.minutes).toBe(10);
    fetchMock.mockResolvedValueOnce(orsOk(601, 1000));
    expect((await get(makeHandler(), valid)).body.minutes).toBe(11);
  });

  it("same point after rounding: 200 zeros, no ORS call", async () => {
    const r = await get(makeHandler(), { from: "40.71281,-74.00601", to: "40.71284,-74.00604", mode: "walking" });
    expect(r.status).toBe(200);
    expect(r.body).toEqual({ minutes: 0, distance_m: 0, traffic: false, source: "ors" });
    expect(r.res.headers.get("Cache-Control")).toBe("private, max-age=120");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("serves repeats from the in-memory cache, keyed by rounded coordinates and profile", async () => {
    const h = makeHandler();
    await get(h, valid);
    const again = await get(h, { ...valid, from: "40.71281,-74.00599" }); // rounds to the same point
    expect(again.body).toEqual({ minutes: 13, distance_m: 8124, traffic: false, source: "ors" });
    expect(again.res.headers.get("Cache-Control")).toBe("private, max-age=120");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await get(h, { ...valid, mode: "walking" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("cache entries expire, and errors are never cached", async () => {
    let t = 0;
    const h = makeHandler({ cache: createEtaCache({ ttlMs: 1000, now: () => t }) });
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 500 }));
    expect((await get(h, valid)).status).toBe(502);
    expect((await get(h, valid)).status).toBe(200);
    await get(h, valid);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    t = 1000;
    await get(h, valid);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("cache can be disabled", async () => {
    const h = makeHandler({ cache: false });
    await get(h, valid); await get(h, valid);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe("400 bad_request", () => {
  it.each([
    ["missing from", { to: BKLYN, mode: "driving" }],
    ["missing to", { from: NYC, mode: "driving" }],
    ["missing mode", { from: NYC, to: BKLYN }],
    ["empty mode", { from: NYC, to: BKLYN, mode: "" }],
    ["unknown mode", { from: NYC, to: BKLYN, mode: "boat" }],
    ["mode is an Object.prototype key (constructor)", { from: NYC, to: BKLYN, mode: "constructor" }],
    ["mode is an Object.prototype key (__proto__)", { from: NYC, to: BKLYN, mode: "__proto__" }],
    ["mode is an Object.prototype key (toString)", { from: NYC, to: BKLYN, mode: "toString" }],
    ["mode is an Object.prototype key (hasOwnProperty)", { from: NYC, to: BKLYN, mode: "hasOwnProperty" }],
    ["from not numeric", { from: "abc,def", to: BKLYN, mode: "driving" }],
    ["from has three parts", { from: "1,2,3", to: BKLYN, mode: "driving" }],
    ["from wrong separator", { from: "40.7;-74", to: BKLYN, mode: "driving" }],
    ["to is a single number", { from: NYC, to: "40.7", mode: "driving" }],
    ["exponent notation", { from: "1e1,2", to: BKLYN, mode: "driving" }],
    ["NaN", { from: "NaN,NaN", to: BKLYN, mode: "driving" }],
    ["lat > 90", { from: "90.5,10", to: BKLYN, mode: "driving" }],
    ["lat < -90", { from: "-91,10", to: BKLYN, mode: "driving" }],
    ["lng > 180", { from: "10,180.5", to: BKLYN, mode: "driving" }],
    ["lng < -180", { from: NYC, to: "10,-181", mode: "driving" }],
  ])("%s", async (_n, query) => {
    expectError(await get(makeHandler(), query), 400, "bad_request");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("accepts the range limits and a space after the comma", async () => {
    expect((await get(makeHandler(), { from: "90,180", to: "89.9999, 179.9999", mode: "walking" })).status).toBe(200);
    expect((await get(makeHandler(), { from: "-90,-180", to: "-89.9999,-179.9999", mode: "walking" })).status).toBe(200);
  });
});

describe("401 unauthorized", () => {
  it.each([
    ["missing", {}],
    ["blank", { "X-Device-Id": "   " }],
    ["too short", { "X-Device-Id": "short" }],
    ["too long", { "X-Device-Id": "x".repeat(129) }],
  ])("%s X-Device-Id", async (_n, headers) => {
    expectError(await get(makeHandler(), valid, headers), 401, "unauthorized");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("trims the device id like the other handlers (8 to 128 chars)", async () => {
    expect((await get(makeHandler(), valid, { "X-Device-Id": `  ${"x".repeat(8)}  ` })).status).toBe(200);
    expect((await get(makeHandler(), valid, { "X-Device-Id": "x".repeat(128) })).status).toBe(200);
  });
});

describe("404 no_route", () => {
  it.each([
    ["ORS 404 status", () => new Response("{}", { status: 404 })],
    ["ORS 404 with code 2010 (no routable point)", () => Response.json({ error: { code: 2010, message: "SECRET upstream text" } }, { status: 404 })],
    ["ORS 404 with code 2009 (no route)", () => Response.json({ error: { code: 2009, message: "SECRET upstream text" } }, { status: 404 })],
    ["code 2009 on a 400", () => Response.json({ error: { code: 2009, message: "SECRET upstream text" } }, { status: 400 })],
    ["code 2010 as a bare number", () => Response.json({ error: 2010 }, { status: 400 })],
  ])("%s", async (_n, make) => {
    fetchMock.mockResolvedValueOnce(make());
    const r = await get(makeHandler(), valid);
    expectError(r, 404, "no_route");
    expect(r.text).not.toContain("SECRET");
  });
});

describe("422", () => {
  it.each(["transit", "Transit", "TRANSIT"])("mode=%s is unsupported_mode", async (mode) => {
    expectError(await get(makeHandler(), { ...valid, mode }), 422, "unsupported_mode");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("points more than 500 km apart are too_far, with no ORS call", async () => {
    const r = await get(makeHandler(), { from: NYC, to: "34.0522,-118.2437", mode: "driving" });
    expectError(r, 422, "too_far");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("the limit is 500 km (NYC to Boston, about 306 km, is fine; New York to Chicago, about 1150 km, is not)", async () => {
    expect((await get(makeHandler(), { from: NYC, to: "42.3601,-71.0589", mode: "driving" })).status).toBe(200);
    expectError(await get(makeHandler(), { from: NYC, to: "41.8781,-87.6298", mode: "driving" }), 422, "too_far");
  });

  it("antipodal and dateline-crossing pairs do not break the distance math", async () => {
    expectError(await get(makeHandler(), { from: "0,0", to: "0,180", mode: "driving" }), 422, "too_far");
    expect((await get(makeHandler(), { from: "0,179.9999", to: "0,-179.9999", mode: "driving" })).status).toBe(200);
  });

  it("an ORS 'exceeds the limit' error (code 2004) is too_far, not an upstream failure", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ error: { code: 2004, message: "SECRET" } }, { status: 400 }));
    const r = await get(makeHandler(), { ...valid, mode: "walking" });
    expectError(r, 422, "too_far");
    expect(r.text).not.toContain("SECRET");
  });
});

describe("429 rate_limited", () => {
  it("returns Retry-After seconds and never calls ORS", async () => {
    const limiter = vi.fn(async () => ({ ok: false, retryAfterSeconds: 90.4 }));
    const r = await get(makeHandler({ limiter }), valid, { "X-Device-Id": DEVICE, "X-Forwarded-For": "203.0.113.9, 10.0.0.1" });
    expectError(r, 429, "rate_limited");
    expect(r.res.headers.get("Retry-After")).toBe("91");
    expect(limiter).toHaveBeenCalledWith({ deviceId: DEVICE, ip: "203.0.113.9" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("is checked after the device id and before parameter validation", async () => {
    const limiter = vi.fn(async () => ({ ok: false, retryAfterSeconds: 5 }));
    expectError(await get(makeHandler({ limiter }), valid, {}), 401, "unauthorized");
    expect(limiter).not.toHaveBeenCalled();
    expectError(await get(makeHandler({ limiter }), { from: "bad" }), 429, "rate_limited");
  });

  it("Retry-After is at least 1 second", async () => {
    const limiter = async () => ({ ok: false, retryAfterSeconds: 0 });
    expect((await get(makeHandler({ limiter }), valid)).res.headers.get("Retry-After")).toBe("1");
  });

  it("60 requests per device and 120 per IP per 10 minutes (memory limiter, same shape as the default)", async () => {
    let t = 0;
    const limiter = combineLimiters(
      createMemoryRateLimiter({ limit: 60, windowMs: 600_000, now: () => t }),
      createMemoryRateLimiter({ limit: 120, windowMs: 600_000, now: () => t }),
    );
    const h = makeHandler({ limiter });
    const ip = { "X-Device-Id": DEVICE, "X-Forwarded-For": "198.51.100.1" };
    for (let i = 0; i < 60; i++) expect((await get(h, valid, ip)).status).toBe(200);
    const blocked = await get(h, valid, ip);
    expectError(blocked, 429, "rate_limited");
    expect(blocked.res.headers.get("Retry-After")).toBe("600");
    // A different device on another IP is unaffected. The IP has used 61 (the blocked try counts too),
    // so 59 more requests from new devices fit under its cap of 120.
    expect((await get(h, valid, { "X-Device-Id": "device-eta-0002", "X-Forwarded-For": "198.51.100.2" })).status).toBe(200);
    for (let i = 0; i < 59; i++) expect((await get(h, valid, { "X-Device-Id": `device-ip-${i}-aaa`, "X-Forwarded-For": "198.51.100.1" })).status).toBe(200);
    expectError(await get(h, valid, { "X-Device-Id": "device-ip-fresh-1", "X-Forwarded-For": "198.51.100.1" }), 429, "rate_limited");
    t = 600_001; // window passes
    expect((await get(h, valid, ip)).status).toBe(200);
  });
});

describe("503 upstream_busy", () => {
  it("ORS 429 maps to 503 with Retry-After from upstream", async () => {
    fetchMock.mockResolvedValueOnce(new Response("SECRET upstream text", { status: 429, headers: { "Retry-After": "17" } }));
    const r = await get(makeHandler(), valid);
    expectError(r, 503, "upstream_busy");
    expect(r.res.headers.get("Retry-After")).toBe("17");
    expect(r.text).not.toContain("SECRET");
  });

  it("falls back to 30 seconds when ORS sends no usable Retry-After", async () => {
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 429 }));
    expect((await get(makeHandler(), valid)).res.headers.get("Retry-After")).toBe("30");
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 429, headers: { "Retry-After": "soon" } }));
    expect((await get(makeHandler(), { ...valid, mode: "walking" })).res.headers.get("Retry-After")).toBe("30");
  });
});

describe("502 upstream", () => {
  it.each([
    ["ORS 500", () => Response.json({ error: { code: 2099, message: "SECRET" } }, { status: 500 })],
    ["ORS 503", () => new Response("SECRET", { status: 503 })],
    ["ORS 401 (bad key)", () => Response.json({ error: "SECRET" }, { status: 401 })],
    ["ORS 403", () => new Response("SECRET", { status: 403 })],
    ["ORS 400 with another code", () => Response.json({ error: { code: 2003, message: "SECRET" } }, { status: 400 })],
    ["200 with no routes", () => Response.json({ routes: [] })],
    ["200 with an empty object", () => Response.json({})],
    ["200 with non-numeric summary", () => Response.json({ routes: [{ summary: { duration: "10", distance: "5" } }] })],
    ["200 with negative values", () => Response.json({ routes: [{ summary: { duration: -1, distance: 5 } }] })],
    ["200 that is not JSON", () => new Response("<html>SECRET</html>", { status: 200 })],
  ])("%s", async (_n, make) => {
    fetchMock.mockResolvedValueOnce(make());
    const r = await get(makeHandler(), valid);
    expectError(r, 502, "upstream");
    expect(r.text).not.toContain("SECRET");
    expect(log.mock.calls.flat().join(" ")).not.toContain("SECRET");
  });

  it("network failure", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError(`fetch failed for ${KEY}`));
    const r = await get(makeHandler(), valid);
    expectError(r, 502, "upstream");
    expect(log.mock.calls.flat().join(" ")).not.toContain(KEY);
  });

  it("timeout aborts the upstream request", async () => {
    let signal: AbortSignal | undefined;
    fetchMock.mockImplementationOnce((_u: string, init: RequestInit) => new Promise((_res, rej) => {
      signal = init.signal as AbortSignal;
      signal.addEventListener("abort", () => rej(new DOMException("The operation was aborted.", "AbortError")));
    }));
    const r = await get(makeHandler({ timeoutMs: 20 }), valid);
    expectError(r, 502, "upstream");
    expect(signal!.aborted).toBe(true);
  });

  it("uses an 8 second timeout by default", async () => {
    vi.useFakeTimers();
    try {
      fetchMock.mockImplementationOnce((_u: string, init: RequestInit) => new Promise((_res, rej) => {
        (init.signal as AbortSignal).addEventListener("abort", () => rej(new DOMException("aborted", "AbortError")));
      }));
      const pending = get(makeHandler(), valid);
      await vi.advanceTimersByTimeAsync(7999);
      expect(fetchMock.mock.calls[0]![1].signal.aborted).toBe(false);
      await vi.advanceTimersByTimeAsync(1);
      expectError(await pending, 502, "upstream");
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("500 server", () => {
  it("ORS_API_KEY not configured", async () => {
    const r = await get(makeHandler({ apiKey: () => undefined }), valid);
    expectError(r, 500, "server");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(log).toHaveBeenCalledWith("[eta] ORS_API_KEY is not set");
  });

  it("anything unhandled, without leaking the message", async () => {
    const limiter = async () => { throw new Error(`boom ${KEY}`); };
    const r = await get(makeHandler({ limiter }), valid);
    expectError(r, 500, "server");
    expect(r.text).not.toContain("boom");
    expect(log.mock.calls.flat().join(" ")).not.toContain(KEY);
  });
});
