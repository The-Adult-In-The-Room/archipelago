import { test as base } from "@archipelago/e2e";
import { CurrencyPage } from "../pages/CurrencyPage";
import { DpsCalcPage } from "../pages/DpsCalcPage";
import { Navigation } from "../pages/Navigation";
import { SeoPage } from "../pages/SeoPage";

export * from "@archipelago/e2e";

export const test = base.extend<{
  currencyPage: CurrencyPage;
  dpsCalcPage: DpsCalcPage;
  navigation: Navigation;
  seoPage: SeoPage;
}>({
  contextOptions: async ({ contextOptions }, use) => {
    await use({
      ...contextOptions,
      viewport: { width: 1280, height: 1024 },
    });
  },
  currencyPage: async ({ page }, use) => {
    await use(new CurrencyPage(page));
  },
  dpsCalcPage: async ({ page }, use) => {
    await use(new DpsCalcPage(page));
  },
  navigation: async ({ page }, use) => {
    await use(new Navigation(page));
  },
  seoPage: async ({ page }, use) => {
    await use(new SeoPage(page));
  },
});
