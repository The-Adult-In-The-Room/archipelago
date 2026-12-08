import { test as base } from "@archipelago/e2e";
import { AboutPage } from "../pages/AboutPage";
import { HomePage } from "../pages/HomePage";
import { Navigation } from "../pages/Navigation";
import { ProjectsPage } from "../pages/ProjectsPage";
import { SeoPage } from "../pages/SeoPage";
import { ThemeToggle } from "../pages/ThemeToggle";

export * from "@archipelago/e2e";

export const test = base.extend<{
  homePage: HomePage;
  aboutPage: AboutPage;
  projectsPage: ProjectsPage;
  navigation: Navigation;
  themeToggle: ThemeToggle;
  seoPage: SeoPage;
}>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  aboutPage: async ({ page }, use) => {
    await use(new AboutPage(page));
  },
  projectsPage: async ({ page }, use) => {
    await use(new ProjectsPage(page));
  },
  navigation: async ({ page }, use) => {
    await use(new Navigation(page));
  },
  themeToggle: async ({ page }, use) => {
    await use(new ThemeToggle(page));
  },
  seoPage: async ({ page }, use) => {
    await use(new SeoPage(page));
  },
});
