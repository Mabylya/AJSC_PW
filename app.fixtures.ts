import { test as base } from "@playwright/test";
import { App } from "./pages/app";

type AppFixtures = {
  app: App;
  loggedInApp: App;
};

export const test = base.extend<AppFixtures>({
  app: async ({ page }, use) => {
    const app = new App(page);

    await use(app);
  },

  loggedInApp: async ({ app }, use) => {
    await app.loginPage.goto();

    await app.loginPage.login(
      "customer@practicesoftwaretesting.com",
      "welcome01",
    );

    await app.loginPage.page.waitForURL(/account/);

    await use(app);
  },
});
