import { defineConfig } from "vitest/config";
import nesting from "postcss-nesting";
import autoprefixer from "autoprefixer";
import { instrument } from "./tests/instrument";
const coverage = process.env.CASEFORM_COVERAGE === "1";
export default defineConfig({
  base: "./",
  css: { postcss: { plugins: [nesting(), autoprefixer()] } },
  server: { port: 3000 },
  plugins: coverage ? [instrument()] : [],
  build: coverage ? { sourcemap: true, outDir: "coverage/site" } : {},
  test: { setupFiles: coverage ? ["tests/unit/coverage.ts"] : [] },
});
