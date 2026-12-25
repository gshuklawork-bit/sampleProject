import { test , expect } from '@playwright/test'

test("Pop Up Validations" , async ({page}) => {
await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
//await page.goto("http://google.com")
//await page.goBack()
//await page.goForward()
await expect(page.locator('#displayed-text')).toBeVisible()
await page.locator('#hide-textbox').click()
await expect(page.locator('#displayed-text')).toBeHidden()
await page.pause()
page.on('dialog', dialog => dialog.accept())
await page.locator('#confirmbtn').click()
await page.locator('#mousehover').hover()
const frameLocator= await page.frameLocator('#courses-iframe')
await frameLocator.locator('li a[href="lifetime-access"]:visible').click()
await expect(frameLocator.locator('h2:has-text("Access")')).toHaveText('Access 13+ Courses')

})