import { test , expect } from '@playwright/test'


test ( 'EventHub' , async ({page}) => {

await page.goto("https://eventhub.rahulshettyacademy.com/login")
await page.getByPlaceholder('you@email.com').fill('Test+gaurav@gmail.com')
await page.locator('#password').fill('Test@123')
await page.getByRole('button',{ name:'Sign In'}).click()
await page.getByRole('button',{name:'Admin'}).click()
await page.locator('a').filter({ hasText: 'Manage Events' }).first().click()
await page.getByText('Title*').fill('Gaurav Event')
await page.getByPlaceholder('Describe the event…').fill('This is Gaurav Test Event')
await page.locator('#category').selectOption('Workshop')
await page.getByText('City*').fill('Noida')
await page.getByRole('textbox', { name: 'Venue*' }).fill('Prateek Grand City , Noida')
await page.getByLabel('Event Date & Time*').fill('2027-06-30T10:00')
await page.getByLabel('Price ($)').fill('500')
await page.getByLabel('Total Seats').fill('20')
await page.getByLabel('Image URL (optional)').fill('https://images.unsplash.com/photo-1682685794700-1e7f3c5d8b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29uZmVyZW5jZXxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80')
await page.getByRole('button' , {name:'+ Add Event'}).click()
//await expect(page.locator('div').filter({ hasText: 'Event created' })).toContainText('Event created successfully')
await page.getByRole('link', { name :'Events'}).first().click()
await page.getByRole('article').filter({ hasText: 'WorkshopGaurav EventWed, 30' }).getByTestId('book-now-btn').click()
await page.getByLabel('Full Name*').fill('Gaurav Shukla')
await page.getByLabel('Email*').fill('gaurav@gmail.com')
await page.getByLabel('Phone Number*').fill('9876543210')
await page.getByRole('button',{name:'Confirm Booking'}).click()
})


test.only( 'MyBookings' , async ( {page}) => {

await page.goto("https://eventhub.rahulshettyacademy.com/login")
await page.getByPlaceholder('you@email.com').fill('Test+gaurav@gmail.com')
await page.locator('#password').fill('Test@123')
await page.getByRole('button',{ name:'Sign In'}).click()
await page.getByText('My Bookings').first().click()
await page.getByRole('button',{name:'View Details'}).click()
await page.getByTestId('check-refund-btn').click()
await expect(page.getByText('Eligible for refund. Single-ticket bookings qualify for a full refund.', { exact: true })).toBeVisible()


})