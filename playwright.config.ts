import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
const baseURL = "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "tests/browser",
  timeout: 60000,
  use: {
    baseURL,
    launchOptions: {
      executablePath:
        process.env.CHROMIUM_PATH ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    },
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    url: baseURL,
  },
});
