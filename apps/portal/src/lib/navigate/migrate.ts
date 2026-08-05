/**
 * Creates NavigateMyDay tables on Neon.
 *
 *   cd apps/portal && npx tsx src/lib/navigate/migrate.ts
 *
 * Requires DATABASE_URL in the environment or apps/portal/.env.local
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { ensureSchema, usingPostgres } from "./db";

function loadEnvLocal() {
  const path = resolve(process.cwd(), ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 0) continue;
    const key = trimmed.slice(0, eq);
    const value = trimmed.slice(eq + 1);
    if (!process.env[key]) process.env[key] = value;
  }
}

async function main() {
  loadEnvLocal();

  if (!usingPostgres()) {
    console.error("DATABASE_URL is missing");
    process.exit(1);
  }

  await ensureSchema();
  console.log("Navigate schema ready on Neon.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
