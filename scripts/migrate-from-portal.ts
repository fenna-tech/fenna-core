/**
 * One-time copy of the old Navigate Groups portal data into api.fenna.tech's nmd schema.
 *
 *   OLD_DATABASE_URL=... DATABASE_URL=... npm run migrate:portal -- --inspect
 *   OLD_DATABASE_URL=... DATABASE_URL=... npm run migrate:portal              (dry run: counts only)
 *   OLD_DATABASE_URL=... DATABASE_URL=... npm run migrate:portal -- --apply [--geocode]
 */
import postgres from "postgres";
import { getDb, migrate, type Db } from "../src/db/index.js";
import { googleGeocoder } from "../src/nmd/geocode.js";
import { inspectOld, migratePortal } from "../src/migrations/portal.js";

const args = new Set(process.argv.slice(2));
const oldUrl = process.env.OLD_DATABASE_URL;
if (!oldUrl) { console.error("Set OLD_DATABASE_URL to the old portal's Postgres."); process.exit(1); }

const oldSql = postgres(oldUrl, { max: 1, prepare: false, onnotice: () => {} });
const old: Db = {
  query: async (t, p = []) => (await oldSql.unsafe(t, p as never[])) as never,
  exec: async (t) => { await oldSql.unsafe(t); },
};
// Read-only guard: nothing in this script writes to the old database.
await oldSql.unsafe("SET default_transaction_read_only = on");

try {
  if (args.has("--inspect")) {
    for (const t of await inspectOld(old)) console.log(`${t.table_name}: ${t.columns}`);
  } else {
    const apply = args.has("--apply");
    if (apply) await migrate(getDb());
    const report = await migratePortal(old, getDb(), { apply, geocode: args.has("--geocode") ? googleGeocoder : undefined });
    console.log(apply ? "Applied." : "Dry run (nothing written). Re-run with --apply to copy.");
    console.log("Read from old portal:", report.read);
    if (report.inserted) console.log("Inserted (existing rows are left alone):", report.inserted);
    if (report.skipped.length) console.log(`Skipped ${report.skipped.length}:\n  ` + report.skipped.join("\n  "));
  }
} catch (e: any) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  await oldSql.end();
  process.exit();
}
