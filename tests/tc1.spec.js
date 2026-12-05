import {test , except} from '@playwright/test'



test ( 'tc1' , async ({page}) =>


  {
      await page.goto("https://www.google.com")

    }



) 

  