# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Playwright Pratice\ImageBlock.spec.js >> Image11 abort by network interception
- Location: tests\Playwright Pratice\ImageBlock.spec.js:30:6

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | test('Image abourt by network interseption', async({page})=>{
  4  |     //https://picsum.photos/assets/images/favicon/favicon-32x32.png
  5  |     //await page.goto('https://picsum.photos/')
  6  |     await page.route('**/**.{svg, jpeg, png}', async(route)=>{
  7  |             await route.abort()
  8  |     })
  9  |     await page.goto('https://picsum.photos/')
  10 |     await page.waitForTimeout(5000)
  11 | })
  12 | 
  13 | 
  14 | 
  15 | 
  16 | 
  17 | test('Image1 abort by network interception', async ({ page }) => {
  18 | 
  19 |     await page.route('**/*.{svg,jpeg,jpg,png}', async (route) => {
  20 |         await route.abort();
  21 |     });
  22 | 
  23 |     await page.goto('https://picsum.photos/');
  24 |     await page.waitForTimeout(5000);
  25 | });
  26 | 
  27 | 
  28 | 
  29 | 
  30 | test.only('Image11 abort by network interception', async ({ page }) => {
  31 | 
  32 |     await page.route('**/*', async (route) => {
  33 |         if (route.request().resourceType() === 'image') {
  34 |             await route.abort();
  35 |         } else {
  36 |             await route.continue();
  37 |         }
  38 |     });
  39 | 
  40 |     await page.goto('https://picsum.photos/');
> 41 |     await page.waitForTimeout(5000);
     |                ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  42 | });
```