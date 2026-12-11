import { expect } from "@playwright/test";
import { test } from "../app.fixtures";

test("Verify user can view product details", async ({ app, page }) => {
  //Open URL: https://practicesoftwaretesting.com/
  await app.homePage.goto();
  await app.homePage.openProduct("Slip Joint Pliers");

  await expect(page).toHaveURL(/product/);

  await app.productDetailsPage.verifyProductDetails(
    "Slip Joint Pliers",
    "9.17",
  );
  await app.productDetailsPage.addToCartButton.click();

  // Verify alert is visible
  await expect(app.productDetailsPage.alert).toBeVisible({ timeout: 8000 });

  await expect(app.productDetailsPage.alert).toHaveText(
    "Product added to shopping cart.",
  );

  // Verify alert disappears within 8 seconds
  await expect(app.productDetailsPage.alert).toBeHidden({ timeout: 8000 });

  // Verify cart quantity is 1

  await expect(app.productDetailsPage.cartBadge).toHaveText("1");

  await app.productDetailsPage.navCart.click();
  await expect(page).toHaveURL(/checkout/);
  await expect(app.cartPage.productTitle).toHaveCount(1);
  await expect(app.cartPage.productTitle).toHaveText("Slip Joint Pliers");
  await expect(app.cartPage.proceedButton).toBeVisible();
});
