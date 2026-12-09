import { defineConfig } from "@playwright/test";

const BASE_URL =
  process.env.REGRESSION_BASE_URL ?? "https://its-giving-winning.com/";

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
      // Content-agnostic invariants. Safe to run against any deployment:
      // nothing here names a post or a tag, so the same suite holds for
      // the fixtures locally and for production content.
      name: "regression",
      testDir: "./regression",
    },
  ],
});
