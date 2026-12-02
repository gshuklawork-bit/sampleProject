const { test , expect} = require("@playwright/test");

// Browser Context Test
test.only("Browser Context Playwright Test", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://dth2bpnu70uuy.cloudfront.net/login");
    console.log (await page.title());
    await page.locator('input#login-identifier').fill("shukla.gaurav@thinksys.com");
    await page.locator('input#login-password').fill("Test@1234");
    await page.locator('.toggle-track').click() ;
    await page.locator('button[type="submit"]').click();
    console.log(await page.locator(':text("Invalid email or password")').textContent());

});

// Page Context Test
test("Page Context Playwright Test", async ({ page }) => {

    await page.goto("https://www.google.com");
     console.log (await page.title());
     await expect(page).toHaveTitle("Google") ;

});

test(" Context Playwright Test", async ({ page }) => {

    await page.goto("https://myworkmyday.com");
     console.log (await page.title());
     //await expect(page).toHaveTitle("Google") ;

} ) ;