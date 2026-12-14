import { defineConfig } from "vite";
import nesting from "postcss-nesting";
import autoprefixer from "autoprefixer";
export default defineConfig({
  base: "./",
  css: { postcss: { plugins: [nesting(), autoprefixer()] } },
  server: { port: 3000 },
});
