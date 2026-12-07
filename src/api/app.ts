import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { HTTPException } from "hono/http-exception";
import { getDb, type Db } from "./db/index";
import { googleGeocoder, type Geocoder } from "./nmd/geocode";
import { nmdRoutes } from "./nmd/routes";
import { verifyIdToken, type TokenVerifier } from "./nmd/identity";
import type { CallerLimiter } from "./nmd/ratelimit";
import { createDefaultJoinLimiter } from "./nmd/ratelimit-upstash";

export interface AppDeps { db?: () => Db; geocode?: Geocoder; verifyToken?: TokenVerifier; joinLimiter?: CallerLimiter }

/**
 * fenna.tech product APIs. Mounted at /api (and aliased at root for legacy api.fenna.tech calls):
 *   /api/nmd/*  NavigateMyDay
 */
export function createApp(deps: AppDeps = {}) {
  const db = deps.db ?? getDb;
  const app = new Hono<{ Variables: { db: Db } }>();

  if (process.env.NODE_ENV !== "test") app.use("*", logger());
  app.use("*", cors({ origin: (o) => o, allowHeaders: ["Content-Type", "Authorization", "X-Device-Id", "Idempotency-Key"] }));
  app.use("*", async (c, next) => { c.set("db", db()); await next(); });

  const routes = new Hono<{ Variables: { db: Db } }>();
  routes.get("/", (c) => c.json({ name: "fenna-api", products: ["nmd"] }));
  routes.get("/health", async (c) => {
    await c.var.db.query("SELECT 1");
    return c.json({ ok: true });
  });
  routes.route("/nmd", nmdRoutes(deps.geocode ?? googleGeocoder, deps.verifyToken ?? verifyIdToken, deps.joinLimiter ?? createDefaultJoinLimiter()) as never);

  app.route("/api", routes);
  app.route("/", routes);

  app.notFound((c) => c.json({ error: "Not found.", code: "not_found" }, 404));
  app.onError((err, c) => {
    if (err instanceof HTTPException) return err.getResponse();
    console.error(err);
    return c.json({ error: "Something went wrong.", code: "server" }, 500);
  });
  return app;
}
