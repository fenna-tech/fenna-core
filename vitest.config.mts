import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Minimal config: resolve the "@/..." alias and compile TSX with the automatic JSX runtime
// so server components can be rendered with react-dom/server in tests.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  // Several suites boot PGlite (WASM Postgres) in beforeEach; on a busy machine that can pass the 10s default
  // hook limit, and a timed-out hook keeps running against the next test's shared variables.
  test: { hookTimeout: 60_000, testTimeout: 30_000 },
  oxc: { jsx: { runtime: "automatic" } },
});
