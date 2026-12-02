# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment.spec.js >> Assignment test
- Location: tests\Assignment.spec.js:4:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('option', { name: 'Student' })
    - locator resolved to <option value="2: Student" _ngcontent-qlb-c32="">Student</option>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    22 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | 
  4  | test('Assignment test', async ({ page }) => 
  5  |     {
  6  |         await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  7  |         await page.getByText('Register here', { exact: true }).click();
  8  |         await page.getByRole('textbox', { name: 'First Name' }).click();
  9  |         await page.getByRole('textbox', { name: 'First Name' }).fill('Gaurav');
  10 |         await page.getByRole('textbox', { name: 'Last Name' }).click();
  11 |         await page.getByRole('textbox', { name: 'Last Name' }).fill('Shukla');
  12 |         await page.getByRole('textbox', { name: 'Email' }).click();
  13 |         await page.getByRole('textbox', { name: 'Email' }).fill('g.shukla.work@gmail.com');
  14 |         await page.getByRole('textbox', { name: 'enter your number' }).click();
  15 |         await page.getByRole('textbox', { name: 'enter your number' }).fill('8840126738');
  16 |         await page.getByLabel('Male', { exact: true }).click();
  17 |         await page.getByText('Occupation', { exact: true }).click();
> 18 |         await page.getByRole('option', { name: 'Student' }).click();
     |                                                             ^ Error: locator.click: Target page, context or browser has been closed
  19 |         await page.getByPlaceholder('Passsword', { exact: true }).click();
  20 |         await page.getByPlaceholder('Passsword', { exact: true }).fill('Test@123');
  21 |         
  22 |         await page.getByRole('textbox', { name: 'Confirm Password' }).click();
  23 |         await page.getByRole('textbox', { name: 'Confirm Password' }).fill('Test@123');
  24 |         await page.getByRole('checkbox').check();
  25 |         await page.getByRole('button').click();
  26 |         await page.waitForTimeout(5000);
  27 |     }
  28 | ) ;
```