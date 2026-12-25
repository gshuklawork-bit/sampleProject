import { test , expect } from '@playwright/test'


test ('Playwright Locators ' , async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await page.locator("input[name='name']").first().fill('Gaurav');
    await page.getByLabel('Gender').selectOption('Male')
    await page.getByLabel('Check me out if you Love IceCreams!').check()
    await page.getByLabel('Employed').check()
    await page.locator("input[name='email']").fill('Gaurav@gmail.com')
    await page.getByPlaceholder('Password').fill('123445')
    await except (page.locator("input[name='bday']").fill('2026-12-12')).timeout(5000)  //assertion level timeout 
    await page.getByRole('button' , { name : 'Submit'}).click() 

})



test.only('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
   await page.getByRole('button',{name:"Login"}).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
   .getByRole("button",{name:"Add to Cart"}).click();
 
   await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 
   //await page.pause();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
})
