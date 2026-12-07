
import { test, expect } from '@playwright/test';

test('Assignment test', async ({ page }) => {

    // Generate unique email for every execution
    const email = `g.shukla.work+${Date.now()}@gmail.com`;

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.getByText('Register here', { exact: true }).click();

    await page.getByRole('textbox', { name: 'First Name' }).fill('Gaurav');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Shukla');
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'enter your number' }).fill('8840126738');

    await page.getByLabel('Male', { exact: true }).click();
    await page.locator('select:visible').selectOption('Engineer');

    await page.getByPlaceholder('Passsword', { exact: true }).fill('Test@123');
    await page.getByRole('textbox', { name: 'Confirm Password' }).fill('Test@123');

    await page.getByRole('checkbox').check();
    await page.getByRole('button').click();

    await expect(page.getByRole('heading', {
        name: 'Account Created Successfully'
    })).toBeVisible();

    console.log('Registered Email:', email);

    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await page.getByRole('textbox', { name: 'email@example.com' }).fill(email);
    await page.getByPlaceholder('enter your passsword').fill('Test@123');

    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');

    await expect(page.getByText('ADIDAS ORIGINAL', { exact: true })).toBeVisible();

    console.log('Login Successful:', email);


});
