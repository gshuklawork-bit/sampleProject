# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UiBasics.spec.js >>  Context Playwright Test
- Location: tests\UiBasics.spec.js:27:6

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Google"
Received: "Cloud HR Software India | Payroll, Attendance & HRMS | MyWorkMyDay"
Timeout:  5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    12 × locator resolved to <html lang="en">…</html>
       - unexpected value "Cloud HR Software India | Payroll, Attendance & HRMS | MyWorkMyDay"

```

```yaml
- text: Your HR, simplified. See how easy workforce management can be— get your free demo today.
- navigation:
  - link "MyWorkMyDay logo":
    - /url: /#home
    - img "MyWorkMyDay logo"
  - link "About Us":
    - /url: /about
  - button "Features":
    - text: Features
    - img
  - link "Pricing":
    - /url: /pricing
  - link "Book a Demo":
    - /url: /contact
- main:
  - region "Cloud HR software to manage attendance, leave, payroll and hiring in one place.":
    - text: HRMS for Indian businesses
    - heading "Cloud HR software to manage attendance, leave, payroll and hiring in one place." [level=1]
    - heading "Built for growing Indian businesses that need complete HR software without enterprise complexity or enterprise pricing." [level=3]
    - paragraph:
      - img
      - text: Setup support included
    - paragraph:
      - img
      - text: Live in under 2 weeks
    - paragraph:
      - img
      - text: No setup fee
    - text: Work Email *
    - img
    - textbox "Work Email *":
      - /placeholder: name@company.com
    - text: I want to streamline
    - img
    - combobox "Select a goal"
    - text: Company Size
    - img
    - combobox "Select company size"
    - button "Book a Demo":
      - text: Book a Demo
      - img
    - paragraph:
      - img
      - text: Attendance
    - paragraph:
      - img
      - text: Leave
    - paragraph:
      - img
      - text: Payroll
    - paragraph:
      - img
      - text: Hiring
    - paragraph:
      - img
      - text: Employee Management
    - paragraph:
      - img
      - text: Mobile
    - img "MyWorkMyDay workforce dashboard"
  - text: Business clarity starts with people
  - heading "Trusted by growing Indian businesses to manage everyday HR." [level=2]
  - paragraph: A complete suite of tools built to work together seamlessly in one unified ecosystem.
  - img "ThinkSys logo"
  - img "VEDASecure logo"
  - img "CloudForestX logo"
  - img "FractionalQA logo"
  - img "Radiate logo"
  - heading "5,000+" [level=3]
  - text: Active Users
  - heading "99.9%" [level=3]
  - text: Payroll Accuracy
  - heading "Trusted Across" [level=3]
  - text: Multiple Industries
  - heading "PF, ESIC, PT, GST" [level=3]
  - text: Indian Statutory Compliance
  - heading "Your HR team is doing data entry, not HR." [level=2]
  - paragraph: Attendance sits in one spreadsheet. Leave balances in another. Payroll gets rebuilt from both every month, and every month something doesn't reconcile.
  - paragraph: The individual files aren't the problem. The gaps between them are.
- text: Connect Instantly
- heading "We’re here to help simplify operations." [level=2]
- paragraph: Our experts are ready with custom demos, onboarding support, and 24/7 technical assistance.
- link "CALL SUPPORT 8448723111":
  - /url: tel:8448723111
  - img
  - text: CALL SUPPORT 8448723111
  - img
- link "EMAIL SALES sales@myworkmyday.com":
  - /url: mailto:sales@myworkmyday.com
  - img
  - text: EMAIL SALES sales@myworkmyday.com
  - img
- contentinfo:
  - link "MyWorkMyDay logo":
    - /url: /#home
    - img "MyWorkMyDay logo"
  - paragraph: An all-in-one workforce management platform for modern enterprises. We help you build a better workplace- one day at a time.
  - link "Twitter":
    - /url: https://x.com/myworkmyday
    - img "Twitter"
  - link "LinkedIn":
    - /url: https://www.linkedin.com/company/myworkmyday
    - img "LinkedIn"
  - link "Facebook":
    - /url: https://www.facebook.com/myworkmyday
    - img "Facebook"
  - link "Instagram":
    - /url: https://www.instagram.com/myworkmyday/
    - img "Instagram"
  - heading "Product" [level=4]
  - list:
    - listitem:
      - link "Features":
        - /url: /#features
    - listitem:
      - link "Pricing":
        - /url: /pricing#pricing-hero
  - heading "Company" [level=4]
  - list:
    - listitem:
      - link "About Us":
        - /url: /about#about
    - listitem:
      - link "Contact":
        - /url: /contact
  - heading "Subscribe to our newsletter" [level=4]
  - paragraph: Stay updated with the latest insights in HR technology and workforce management.
  - text: Enter your email for the MyWorkMyDay newsletter
  - img
  - textbox "Enter your email for the MyWorkMyDay newsletter":
    - /placeholder: Enter your email
  - button "Subscribe to the MyWorkMyDay newsletter":
    - img
  - paragraph: Newsletter form ready
  - heading "Download Mobile App" [level=4]
  - paragraph: Download our app instantly from the App Store or Google Play Store.
  - link "Download MyWorkMyDay on the Apple App Store":
    - /url: https://apps.apple.com/us/app/myworkmyday/id1226437811
    - img "Download on the App Store"
  - link "Download MyWorkMyDay on Google Play":
    - /url: https://play.google.com/store/apps/details?id=com.thinksys.tsbuddy
    - img "Get it on Google Play"
  - link "Privacy Policy":
    - /url: /privacy-policy
  - paragraph: © 2026 MyWorkMyDay Inc. All rights reserved.
- alert
```

# Test source

```ts
  1  | const { test , expect} = require("@playwright/test");
  2  | 
  3  | // Browser Context Test
  4  | test.only("Browser Context Playwright Test", async ({ browser }) => {
  5  | 
  6  |     const context = await browser.newContext();
  7  |     const page = await context.newPage();
  8  |     await page.goto("https://dth2bpnu70uuy.cloudfront.net/login");
  9  |     console.log (await page.title());
  10 |     await page.locator('input#login-identifier').fill("shukla.gaurav@thinksys.com");
  11 |     await page.locator('input#login-password').fill("Test@123");
  12 |     await page.locator('.toggle-track').click() ;
  13 |     await page.locator('button[type="submit"]').click();
  14 | 
  15 | 
  16 | });
  17 | 
  18 | // Page Context Test
  19 | test("Page Context Playwright Test", async ({ page }) => {
  20 | 
  21 |     await page.goto("https://www.google.com");
  22 |      console.log (await page.title());
  23 |      await expect(page).toHaveTitle("Google") ;
  24 | 
  25 | });
  26 | 
  27 | test.only(" Context Playwright Test", async ({ page }) => {
  28 | 
  29 |     await page.goto("https://myworkmyday.com");
  30 |      console.log (await page.title());
> 31 |      await expect(page).toHaveTitle("Google") ;
     |                         ^ Error: expect(page).toHaveTitle(expected) failed
  32 | 
  33 | } ) ;
```