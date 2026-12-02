# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment.spec.js >> Assignment test
- Location: tests\Assignment.spec.js:4:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Hello, Gaurav Shukla' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Hello, Gaurav Shukla' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Hello, Gaurav Shukla' })

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎯 I'll help you prepare for your next QA job — Explore the QA Career Accelerator.":
    - /url: https://rahulshettyacademy.com/qa-career-accelerator-job-ready
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart"
    - listitem:
      - button "Sign Out"
- paragraph: Home | Search
- heading "Filters" [level=4]
- textbox "search"
- heading "Price Range" [level=6]
- textbox "Min Price"
- textbox "Max Price"
- heading "Categories" [level=6]
- text: 
- checkbox
- text: fashion
- checkbox
- text: electronics
- checkbox
- text: household
- heading "Sub Categories" [level=6]
- text: 
- checkbox
- text: t-shirts
- checkbox
- text: shirts
- checkbox
- text: shoes
- checkbox
- text: mobiles
- checkbox
- text: laptops
- heading "Search For" [level=6]
- text: 
- checkbox
- text: men
- checkbox
- text: women Showing 3 results | User can only see maximum 9 products on a page
- img
- heading "ADIDAS ORIGINAL" [level=5]
- text: $ 11500
- button "View"
- button " Add To Cart"
- img
- heading "ZARA COAT 3" [level=5]
- text: $ 11500
- button "View"
- button " Add To Cart"
- img
- heading "iphone 13 pro" [level=5]
- text: $ 55000
- button "View"
- button " Add To Cart"
- list "Pagination":
  - listitem: « Previous page
  - listitem: You're on page 1
  - listitem: Next page »
- text: Design and Developed By - Kunal Sharma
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
  13 |         await page.getByRole('textbox', { name: 'Email' }).fill('g.shukla.work+2@gmail.com');
  14 |         await page.getByRole('textbox', { name: 'enter your number' }).click();
  15 |         await page.getByRole('textbox', { name: 'enter your number' }).fill('8840126738');
  16 |         await page.getByLabel('Male', { exact: true }).click();
  17 |         await page.locator('select:visible').selectOption('Engineer');
  18 |         await page.getByPlaceholder('Passsword', { exact: true }).click();
  19 |         await page.getByPlaceholder('Passsword', { exact: true }).fill('Test@123');
  20 |         await page.getByRole('textbox', { name: 'Confirm Password' }).click();
  21 |         await page.getByRole('textbox', { name: 'Confirm Password' }).fill('Test@123');
  22 |         await page.getByRole('checkbox').check();
  23 |         await page.getByRole('button').click();
  24 |         await page.waitForTimeout(5000);
  25 |         console.log(await page.getByRole('heading', { name: 'Account Created Successfully' }).textContent());
  26 |         await page.getByRole('button', { name: 'Login' }).click();
  27 |         await page.getByRole('textbox', { name: 'email@example.com' }).click();
  28 |         await page.getByRole('textbox', { name: 'email@example.com' }).fill('g.shukla.work+2@gmail.com');
  29 |         await page.getByPlaceholder('enter your passsword').click();
  30 |         await page.getByPlaceholder('enter your passsword').fill('Test@123');
  31 |         await page.getByRole('button', { name: 'Login' }).click();
> 32 |         await expect(page.getByRole('heading', { name: 'Hello, Gaurav Shukla' })).toBeVisible();
     |                                                                                   ^ Error: expect(locator).toBeVisible() failed
  33 |         await page.waitForTimeout(5000);
  34 |         console.log(await page.getByText('ADIDAS ORIGINAL', { exact: true }).textContent());
  35 |         await page.waitForTimeout(5000);
  36 |     
  37 |     }
  38 | ) ;
```