import { expect } from "@playwright/test";
import { test } from "../app.fixtures";

test("Verify user can view product details", async ({ app, page }) => {
  //Open URL: https://practicesoftwaretesting.com/
  await app.homePage.goto();
  await app.homePage.openProduct("Combination Pliers");

  await expect(page).toHaveURL(/product/);

  await app.productDetailsPage.verifyProductDetails(
    "Combination Pliers",
    "14.15",
  );
});
