import {test , expect } from "playwright/test";


test('test detect language',async ({page}) => 
{

    await page.goto('translate.google.com');
    await page.locator('.rm1UF dHeVVb UnxENd').fill("Hello World")
     
}

)


