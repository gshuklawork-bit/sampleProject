import {test , except} from '@playwright/test'



test ( 'tc1' , async ({page}) =>


  {
      await page.goto("www.google.com").toHavetext()

    }



) 

  