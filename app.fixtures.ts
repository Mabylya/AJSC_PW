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

  loggedInApp: async ({ app, request }, use) => {
  const response = await request.post(
    "https://api.practicesoftwaretesting.com/users/login",
    {
      data: {
        email: "customer@practicesoftwaretesting.com",
        password: "welcome01",
      },
    },
  );

  const responseBody = await response.json();

  await app.loginPage.page.addInitScript((token) => {
    localStorage.setItem("auth-token", token);
  }, responseBody.access_token);

  await app.loginPage.page.goto("/");

  await use(app);
},
});
