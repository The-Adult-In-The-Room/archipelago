import { test as base, createBrowserFixture } from "@archipelago/e2e";
import AxeBuilder from "@axe-core/playwright";
import { FeedsPage } from "../pages/FeedsPage";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { PostPage } from "../pages/PostPage";
import { TagsPage } from "../pages/TagsPage";

export * from "@archipelago/e2e";

export const test = base.extend<{
  feedsPage: FeedsPage;
  homePage: HomePage;
  makeAxeBuilder: () => AxeBuilder;
  notFoundPage: NotFoundPage;
  postPage: PostPage;
  tagsPage: TagsPage;
}>({
  // Axe accessibility scans return large result payloads via CDP; raise the
  // default 1 MB websocket message limit so the browser connection stays open.
  browser: createBrowserFixture([
    "--cdp-max-message-size",
    String(16 * 1024 * 1024),
  ]),
  feedsPage: async ({ request }, use) => {
    await use(new FeedsPage(request));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  makeAxeBuilder: async ({ page }, use) => {
    const makeAxeBuilder = () =>
      new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        // Lightpanda does not support the new-window technique axe uses
        // for cross-origin frames. Legacy mode keeps scans in-page.
        .setLegacyMode();
    await use(makeAxeBuilder);
  },
  notFoundPage: async ({ page }, use) => {
    await use(new NotFoundPage(page));
  },
  postPage: async ({ page }, use) => {
    await use(new PostPage(page));
  },
  tagsPage: async ({ page }, use) => {
    await use(new TagsPage(page));
  },
});
