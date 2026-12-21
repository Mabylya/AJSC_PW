import { test, expect } from '@playwright/test';
import { mockProducts } from '../test-data/products.mock.data';

test('should display 20 mocked products', async ({ page }) => {
 await page.route('**/products**', async (route) => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      current_page: 1,
      data: mockProducts,
      from: 1,
      last_page: 1,
      per_page: 20,
      to: 20,
      total: 20,
    }),
  
 });
});
 await page.goto('/');


  const products = page.getByTestId('product-name');
  await expect(products).toHaveCount(20);
});