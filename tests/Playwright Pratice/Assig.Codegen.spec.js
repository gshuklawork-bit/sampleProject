import { test, expect } from '@playwright/test';

const email = process.env.PLAYWRIGHT_TEST_EMAIL;
const password = process.env.PLAYWRIGHT_TEST_PASSWORD;

test('logs in and adds the first product to the cart', async ({ page }) => {
  test.skip(
    !email || !password,
    'Set PLAYWRIGHT_TEST_EMAIL and PLAYWRIGHT_TEST_PASSWORD to run this test.'
  );

  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.getByPlaceholder('email@example.com').fill(email);
  await page.getByPlaceholder('enter your passsword').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  const addToCartButton = page.getByRole('button', { name: /Add To Cart/i }).first();
  await expect(addToCartButton).toBeVisible();
  await addToCartButton.click();
  await expect(page.getByText('Product Added To Cart')).toBeVisible();
});
