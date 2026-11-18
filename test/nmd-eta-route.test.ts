import { describe, expect, it } from "vitest";
import * as route from "../src/app/api/nmd/eta/route";

describe("src/app/api/nmd/eta/route.ts", () => {
  it("declares the nodejs runtime and force-dynamic", () => {
    expect(route.runtime).toBe("nodejs");
    expect(route.dynamic).toBe("force-dynamic");
  });

  it("serves GET and rejects a missing device id without calling anything upstream", async () => {
    const res = await route.GET(new Request("https://fenna.test/api/nmd/eta?from=1,2&to=3,4&mode=driving"));
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: "Missing or invalid X-Device-Id header.", code: "unauthorized" });
    expect(res.headers.get("Cache-Control")).toBe("no-store");
  });

  it("answers the same-point case end to end with no key or network", async () => {
    const res = await route.GET(new Request("https://fenna.test/api/nmd/eta?from=1,2&to=1,2&mode=cycling", { headers: { "X-Device-Id": "device-route-0001" } }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ minutes: 0, distance_m: 0, traffic: false, source: "ors" });
  });

  it.each(["POST", "PUT", "PATCH", "DELETE"] as const)("%s is 405 with {error, code}, Allow: GET and no-store", async (method) => {
    const res = await route[method]();
    expect(res.status).toBe(405);
    expect(await res.json()).toEqual({ error: "Use GET.", code: "method_not_allowed" });
    expect(res.headers.get("Allow")).toBe("GET");
    expect(res.headers.get("Cache-Control")).toBe("no-store");
  });
});
