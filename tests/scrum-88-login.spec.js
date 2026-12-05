const { test, expect } = require('@playwright/test');

const LOGIN_URL = 'https://practicetestautomation.com/practice-test-login/';
const VALID_USERNAME = 'student';
const VALID_PASSWORD = 'Password123';
const ERROR_MESSAGE = '#error';

test.use({
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
});

async function openLoginPage(page) {
  await page.goto(LOGIN_URL);
  await expect(page.locator('#username')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('#submit')).toBeEnabled();
}

test.describe('SCRUM-88 login functionality', () => {
  test('shows login controls and keeps them usable at desktop and mobile widths', async ({ page }) => {
    await openLoginPage(page);

    for (const viewport of [
      { width: 1280, height: 800 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      const username = await page.locator('#username').boundingBox();
      const password = await page.locator('#password').boundingBox();
      const submit = await page.locator('#submit').boundingBox();

      expect(username).not.toBeNull();
      expect(password).not.toBeNull();
      expect(submit).not.toBeNull();
      expect(username.x).toBeGreaterThanOrEqual(0);
      expect(username.x + username.width).toBeLessThanOrEqual(viewport.width);
      expect(password.x + password.width).toBeLessThanOrEqual(viewport.width);
      expect(submit.x + submit.width).toBeLessThanOrEqual(viewport.width);
    }

    await expect(page.getByLabel('Username')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.locator('#password')).toHaveAttribute('type', 'password');
  });

  test('authenticates valid credentials and logs out', async ({ page }) => {
    await openLoginPage(page);
    await page.getByLabel('Username').fill(VALID_USERNAME);
    await page.getByLabel('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page).toHaveURL(/\/logged-in-successfully\//);
    await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
    await expect(page.getByText(/congratulations student/i)).toBeVisible();

    const logout = page.getByRole('link', { name: /log out/i });
    await expect(logout).toBeVisible();
    await expect(logout).toHaveAttribute('href', LOGIN_URL);
    await Promise.all([
      page.waitForURL(/\/practice-test-login\/?$/),
      logout.click(),
    ]);
    await expect(page).toHaveURL(/\/practice-test-login\/?$/);
    await expect(page.locator('#username')).toBeVisible();
  });

  for (const scenario of [
    {
      name: 'invalid username',
      username: 'incorrectUser',
      password: VALID_PASSWORD,
      message: 'Your username is invalid!',
    },
    {
      name: 'invalid password',
      username: VALID_USERNAME,
      password: 'incorrectPassword',
      message: 'Your password is invalid!',
    },
    {
      name: 'invalid username and password',
      username: 'incorrectUser',
      password: 'incorrectPassword',
      message: 'Your username is invalid!',
    },
  ]) {
    test(`rejects ${scenario.name}`, async ({ page }) => {
      await openLoginPage(page);
      await page.getByLabel('Username').fill(scenario.username);
      await page.getByLabel('Password').fill(scenario.password);
      await page.getByRole('button', { name: 'Submit' }).click();

      await expect(page).toHaveURL(/\/practice-test-login\/?$/);
      await expect(page.locator(ERROR_MESSAGE)).toBeVisible();
      await expect(page.locator(ERROR_MESSAGE)).toHaveText(scenario.message);
      await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toHaveCount(0);
    });
  }

  for (const scenario of [
    { name: 'both fields empty', username: '', password: '' },
    { name: 'username only', username: VALID_USERNAME, password: '' },
    { name: 'password only', username: '', password: VALID_PASSWORD },
    { name: 'whitespace-only fields', username: '   ', password: '   ' },
  ]) {
    test(`does not authenticate when ${scenario.name}`, async ({ page }) => {
      await openLoginPage(page);
      await page.getByLabel('Username').fill(scenario.username);
      await page.getByLabel('Password').fill(scenario.password);
      await page.getByRole('button', { name: 'Submit' }).click();

      await expect(page).toHaveURL(/\/practice-test-login\/?$/);
      await expect(page.locator(ERROR_MESSAGE)).toBeVisible();
      await expect(page.locator(ERROR_MESSAGE)).not.toBeEmpty();
    });
  }

  test('accepts special and numeric input and updates the error after a corrected login', async ({ page }) => {
    await openLoginPage(page);

    await page.getByLabel('Username').fill('  user@123!  ');
    await page.getByLabel('Password').fill('  pass#456  ');
    await expect(page.locator('#username')).toHaveValue('  user@123!  ');
    await expect(page.locator('#password')).toHaveValue('  pass#456  ');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.locator(ERROR_MESSAGE)).toBeVisible();
    await expect(page).toHaveURL(/\/practice-test-login\/?$/);

    await page.getByLabel('Username').fill(VALID_USERNAME);
    await page.getByLabel('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page).toHaveURL(/\/logged-in-successfully\//);
    await expect(page.locator(ERROR_MESSAGE)).toHaveCount(0);
  });
});
