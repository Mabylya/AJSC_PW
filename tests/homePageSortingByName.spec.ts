import { expect } from "@playwright/test";
import { test } from "../app.fixtures";

[
  { sort: "Name (A - Z)", ascending: true },
  { sort: "Name (Z - A)", ascending: false },
].forEach(({ sort, ascending }) => {
  test(`Verify user can sort products by ${sort}`, async ({ app, page }) => {
    await app.homePage.goto();

    await Promise.all([
      page.waitForResponse(
        (response) =>
          response.url().includes("/products") && response.status() === 200,
      ),
      app.homePage.selectSander(),
    ]);

    await Promise.all([
      page.waitForResponse(
        (response) =>
          response.url().includes("/products") && response.status() === 200,
      ),
      app.homePage.sortBy(sort),
    ]);

    const productNames = (
      await app.homePage.productNames.allTextContents()
    ).map((name) => name.trim());

    const expected = [...productNames].sort((a, b) => a.localeCompare(b));

    if (!ascending) {
      expected.reverse();
    }

    expect(productNames).toEqual(expected);
  });
});
