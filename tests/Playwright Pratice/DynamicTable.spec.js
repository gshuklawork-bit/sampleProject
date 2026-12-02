import { test, expect } from '@playwright/test';

test('Dynamic Table Test', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const allRows = await page.locator('table#taskTable>tbody>tr').all();

    for (const eachRow of allRows) {
        const browserName = await eachRow.locator('td').first().innerText();
        //console.log(browserName);

        if (browserName === 'Chrome') {
            const version = await eachRow.locator('td').nth(1).innerText();
            console.log(`Version of Chrome is: ${version}`);
            break; // Exit the loop after finding Chrome
        }
    }
});