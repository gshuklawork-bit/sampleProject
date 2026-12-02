import {test, expect} from '@playwright/test'



test('Image abourt by network interseption', {tag:'@smoke'},async({page})=>{
    //https://picsum.photos/assets/images/favicon/favicon-32x32.png
    //await page.goto('https://picsum.photos/')
    await page.route('**/**.{svg, jpeg, png}', async(route)=>{
            await route.abort()
    })
    await page.goto('https://picsum.photos/')
    await page.waitForTimeout(5000)
})




test('Image11 abort by network interception', {tag:'@regression'},async ({ page }) => {

    await page.route('**/*', async (route) => {
        console.log(route.request().resourceType());
        if (route.request().resourceType() === 'image') {
            await route.abort();
        } else {
            await route.continue();
        }
    });

    await page.goto('https://picsum.photos/');
    await page.waitForTimeout(5000);
});