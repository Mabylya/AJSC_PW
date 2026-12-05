import { expect } from "@playwright/test";
import { test } from '../app.fixtures';


test('Verify logged in user can buy the product', async({loggedInApp, page}) =>{

  const app = loggedInApp;
  await app.homePage.goto();

 
await expect(app.homePage.productNames.first()).toBeVisible({
  timeout: 10000
});

  const product = await app.homePage.verifyProductDetails();

    await Promise.all([
      page.waitForResponse(response =>
        response.url().includes('/products') &&
        response.status() === 200
      ),
      
     app.homePage.productNames.first().click()
    
     
  ]);

   await expect(page).toHaveURL(/product/);
   await app.productDetailsPage.addToCartButton.click();
   
  // Verify alert is visible
  await expect(app.productDetailsPage.alert).toBeVisible({ timeout: 8000 });


  await expect(app.productDetailsPage.alert).toHaveText('Product added to shopping cart.');

  // Verify alert disappears within 8 seconds
  await expect(app.productDetailsPage.alert).toBeHidden({ timeout: 8000 });

  // Verify cart quantity is 1
  
  await expect(app.productDetailsPage.cartBadge).toHaveText('1');

  await app.productDetailsPage.navCart.click();
await expect(page).toHaveURL(/checkout/);
await expect(app.cartPage.productTitle).toHaveCount(1);
await expect(app.cartPage.proceedButton).toBeVisible();
const cartProduct = await app.cartPage.cartInfo();


expect(cartProduct.cartProductName)
  .toBe(product.homeProductName);


expect(cartProduct.cartProductPrice)
  .toBe(product.homeProductPrice);

  await app.cartPage.proceedButton.click();
  await expect(app.cartPage.proceedButton1).toBeVisible({ timeout: 8000 });
  await app.cartPage.proceedButton1.click();
  await expect(page).toHaveURL(/checkout/);

  await app.cartPage.fillMissingBillingAddressFields();
  await app.cartPage.proceedButton2.click();
  await app.cartPage.selectPaymentMethod();
  await expect(app.cartPage.paymentSuccess).toBeVisible({ timeout: 8000 });








});
