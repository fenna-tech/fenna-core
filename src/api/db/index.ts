import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import postgres from "postgres";

/** Minimal query interface so the app runs on postgres.js in production and PGlite in tests. */
export interface Db {
  query<T = Record<string, unknown>>(text: string, params?: unknown[]): Promise<T[]>;
  exec(text: string): Promise<void>;
}

let shared: Db | undefined;

/** Postgres via DATABASE_URL (Neon, Supabase, Vercel Postgres, local). One pool per instance. */
export function getDb(): Db {
  if (shared) return shared;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const sql = postgres(url, {
    max: Number(process.env.DB_POOL_MAX ?? 5),
    idle_timeout: 20,
    prepare: false, // works behind transaction-mode poolers (Neon/Supabase pgbouncer)
    onnotice: () => {}, // "already exists, skipping" notices from idempotent migrations
  });
  shared = {
    query: async (text, params = []) => (await sql.unsafe(text, params as never[])) as never,
    exec: async (text) => { await sql.unsafe(text); },
  };
  return shared;
}

const migrationsDir = join(dirname(fileURLToPath(import.meta.url)), "../../../migrations");

/** Applies migrations/*.sql in name order, once each. */
export async function migrate(db: Db): Promise<string[]> {
  await db.exec(`CREATE TABLE IF NOT EXISTS public.schema_migrations (
    name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);
  const done = new Set((await db.query<{ name: string }>("SELECT name FROM public.schema_migrations")).map((r) => r.name));
  const files = (await readdir(migrationsDir)).filter((f) => f.endsWith(".sql")).sort();
  const applied: string[] = [];
  for (const f of files) {
    if (done.has(f)) continue;
    await db.exec(await readFile(join(migrationsDir, f), "utf8"));
    await db.query("INSERT INTO public.schema_migrations (name) VALUES ($1)", [f]);
    applied.push(f);
  }
  return applied;
}
