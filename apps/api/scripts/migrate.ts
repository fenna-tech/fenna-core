import { getDb, migrate } from "../src/db/index.js";

const applied = await migrate(getDb());
console.log(applied.length ? `Applied: ${applied.join(", ")}` : "Database is up to date.");
process.exit(0);
