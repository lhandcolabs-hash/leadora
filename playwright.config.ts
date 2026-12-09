import { defineConfig } from "@playwright/test";

const chromium = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:4173",
    launchOptions: chromium ? { executablePath: chromium } : {},
  },
  webServer: [
    {
      command:
        "python3 -m http.server 4173 --bind 127.0.0.1 --directory apps/web/out",
      url: "http://127.0.0.1:4173",
    },
    {
      command: "npm run dev:api",
      url: "http://127.0.0.1:8787/api/health",
      env: { WRANGLER_SEND_METRICS: "false" },
      timeout: 60000,
    },
  ],
});
