import { expect } from "@playwright/test";
import { test } from "../app.fixtures";

[
  { sort: "Price (Low - High)", ascending: true },
  { sort: "Price (High - Low)", ascending: false },
].forEach(({ sort, ascending }) => {
  test(`Verify user can sort products by ${sort}`, async ({ app }) => {
    await app.homePage.goto();

    await app.homePage.sortBy(sort);

    // Wait until at least one price is visible
    await expect(app.homePage.productPrices.first()).toBeVisible();

    const prices = await app.homePage.getPrices();

    const expected = [...prices].sort((a, b) => a - b);

    if (!ascending) {
      expected.reverse();
    }

    expect(prices).toEqual(expected);
  });
});
