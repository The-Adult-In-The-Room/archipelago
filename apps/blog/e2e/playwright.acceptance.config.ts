import path from "node:path";
import { defineConfig } from "@playwright/test";

const BASE_URL = "http://localhost:3000";

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["dot"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "acceptance",
      testDir: "./acceptance",
    },
  ],
  webServer: {
    command: "npm run preview",
    url: BASE_URL,
    timeout: 120_000,
    reuseExistingServer: !process.env.CI,
    stdout: "pipe",
    stderr: "ignore",
    env: {
      BLOG_CONTENT_DIR: path.resolve("e2e/fixtures/content"),
    },
  },
});
