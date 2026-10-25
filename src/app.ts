import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { HTTPException } from "hono/http-exception";
import { getDb, type Db } from "./db/index.js";
import { googleGeocoder, type Geocoder } from "./nmd/geocode.js";
import { nmdRoutes } from "./nmd/routes.js";
import { verifyIdToken, type TokenVerifier } from "./nmd/identity.js";

export interface AppDeps { db?: () => Db; geocode?: Geocoder; verifyToken?: TokenVerifier }

/**
 * api.fenna.tech. Each product lives under its own prefix:
 *   /nmd/*  NavigateMyDay
 */
export function createApp(deps: AppDeps = {}) {
  const db = deps.db ?? getDb;
  const app = new Hono<{ Variables: { db: Db } }>();

  if (process.env.NODE_ENV !== "test") app.use("*", logger());
  app.use("*", cors({ origin: (o) => o, allowHeaders: ["Content-Type", "Authorization", "X-Device-Id", "Idempotency-Key"] }));
  app.use("*", async (c, next) => { c.set("db", db()); await next(); });

  app.get("/", (c) => c.json({ name: "fenna-api", products: ["nmd"] }));
  app.get("/health", async (c) => {
    await c.var.db.query("SELECT 1");
    return c.json({ ok: true });
  });

  app.route("/nmd", nmdRoutes(deps.geocode ?? googleGeocoder, deps.verifyToken ?? verifyIdToken) as never);

  app.notFound((c) => c.json({ error: "Not found.", code: "not_found" }, 404));
  app.onError((err, c) => {
    if (err instanceof HTTPException) return err.getResponse();
    console.error(err);
    return c.json({ error: "Something went wrong.", code: "server" }, 500);
  });
  return app;
}
