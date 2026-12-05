import { expect } from '@playwright/test';
import {test} from '../app.fixtures';

test('Verify user can filter products by category', async ({app,  page }) => {
  
  await app.homePage.goto();
   await app.homePage.clearSelectedTools();
   const [response] = await Promise.all([
    page.waitForResponse(response =>
      response.url().includes('/products') &&
      response.status() === 200
    ),
    app.homePage.selectSander(),
  ]);

  expect(response.ok()).toBeTruthy();
  

  await expect(app.homePage.grinder).not.toBeChecked();
  await expect(app.homePage.saw).not.toBeChecked();
  await expect(app.homePage.drill).not.toBeChecked();
  await expect(app.homePage.sander).toBeChecked();

  
  
  const productNames = (
    await app.homePage.productNames.allTextContents()
  ).map(name => name.trim());

  productNames.forEach(name => {
    expect(name).toContain('Sander');
  });
});