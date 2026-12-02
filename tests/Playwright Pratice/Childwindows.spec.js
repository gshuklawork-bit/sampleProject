import { test, expect , Locator } from '@playwright/test';
import { link } from 'node:fs'; 


test('ChildWindows' , async ({browser}) => 

{    const context = await browser.newContext()
     const page = await context.newPage()
     await page.goto("https://rahulshettyacademy.com/loginpagepractice")
     const link = await page.getByRole('link', { name: 'Free Access to InterviewQues/ResumeAssistance/Material' })
     console.log(link)
     const [newPage]=await Promise.all([
     context.waitForEvent('page') , //listen for any new page to be open   pending,fulfilled,rejected
     link.click() ] )// newpage is opened
     const text = await newPage.locator(".red").textContent()
     console.log(text)




}
)


test.only('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })
 