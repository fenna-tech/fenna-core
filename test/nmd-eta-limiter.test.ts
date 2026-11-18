import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const limitMock = vi.fn();
const ctor = vi.fn();

vi.mock("@upstash/redis", () => ({ Redis: class { constructor(o: unknown) { ctor("redis", o); } } }));
vi.mock("@upstash/ratelimit", () => ({
  Ratelimit: class {
    static slidingWindow(n: number, w: string) { return { n, w }; }
    constructor(o: { limiter: unknown; prefix: string }) { ctor("ratelimit", o.limiter, o.prefix); }
    limit(k: string) { return limitMock(k); }
  },
}));

const { createDefaultEtaLimiter } = await import("../src/api/nmd/ratelimit-upstash");

const who = { deviceId: "device-eta-0001", ip: "203.0.113.5" };

beforeEach(() => { limitMock.mockReset(); ctor.mockReset(); vi.spyOn(console, "warn").mockImplementation(() => {}); });
afterEach(() => vi.restoreAllMocks());

describe("createDefaultEtaLimiter without Upstash env", () => {
  it("falls back to in-memory limits: 60 per device, then 429-worthy", async () => {
    const limiter = createDefaultEtaLimiter({});
    for (let i = 0; i < 60; i++) expect((await limiter({ deviceId: "d-fallback-1", ip: `10.0.0.${i}` })).ok).toBe(true);
    const r = await limiter({ deviceId: "d-fallback-1", ip: "10.0.1.1" });
    expect(r.ok).toBe(false);
    expect(r.retryAfterSeconds).toBeGreaterThan(0);
    expect(ctor).not.toHaveBeenCalled(); // Redis is never constructed
  });

  it("caps an IP at 120 across devices", async () => {
    const limiter = createDefaultEtaLimiter({ UPSTASH_REDIS_REST_URL: "https://x.upstash.io" }); // token missing
    for (let i = 0; i < 120; i++) expect((await limiter({ deviceId: `dev-ip-${i}-xx`, ip: "192.0.2.77" })).ok).toBe(true);
    expect((await limiter({ deviceId: "dev-ip-new-xx", ip: "192.0.2.77" })).ok).toBe(false);
  });
});

describe("createDefaultEtaLimiter with Upstash env", () => {
  const env = { UPSTASH_REDIS_REST_URL: "https://x.upstash.io", UPSTASH_REDIS_REST_TOKEN: "t" };

  it("uses sliding windows of 60 and 120 per 10 minutes under separate prefixes", async () => {
    limitMock.mockResolvedValue({ success: true, reset: Date.now() + 1000 });
    const limiter = createDefaultEtaLimiter(env);
    expect((await limiter(who)).ok).toBe(true);
    const rl = ctor.mock.calls.filter((c) => c[0] === "ratelimit").map((c) => [c[1], c[2]]);
    expect(rl).toEqual([
      [{ n: 60, w: "10 m" }, "fenna:nmd:eta:device"],
      [{ n: 120, w: "10 m" }, "fenna:nmd:eta:ip"],
    ]);
    expect(limitMock.mock.calls.map((c) => c[0]).sort()).toEqual([who.deviceId, who.ip].sort());
  });

  it("reports the wait from Upstash's reset time when blocked", async () => {
    limitMock.mockResolvedValue({ success: false, reset: Date.now() + 42_500 });
    const r = await createDefaultEtaLimiter(env)(who);
    expect(r.ok).toBe(false);
    expect(r.retryAfterSeconds).toBeGreaterThanOrEqual(42);
    expect(r.retryAfterSeconds).toBeLessThanOrEqual(43);
  });

  it("falls back to memory (and allows) when Upstash throws", async () => {
    limitMock.mockRejectedValue(new Error("connection refused"));
    const r = await createDefaultEtaLimiter(env)(who);
    expect(r.ok).toBe(true);
  });
});
