import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Minimal config: resolve the "@/..." alias and compile TSX with the automatic JSX runtime
// so server components can be rendered with react-dom/server in tests.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  oxc: { jsx: { runtime: "automatic" } },
});
