import { test as base } from "@playwright/test";
import { createBrowserFixture } from "./lightpanda";

export * from "@playwright/test";
export { createBrowserFixture } from "./lightpanda";

/**
 * Base test for archipelago e2e suites: Lightpanda-driven `browser`
 * (override with `createBrowserFixture(args)` if the suite needs custom
 * CDP flags) and Umami-excluded `context`. Extend per app with page objects.
 */
export const test = base.extend({
  browser: createBrowserFixture(),
  context: async ({ context }, use) => {
    // Exclude all e2e runs from Umami analytics.
    // https://docs.umami.is/docs/exclude-my-own-visits
    await context.addInitScript(() => {
      localStorage.setItem("umami.disabled", "1");
    });
    await use(context);
  },
});
