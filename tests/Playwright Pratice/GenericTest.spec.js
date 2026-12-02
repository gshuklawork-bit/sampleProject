import {test,expect} from '@playwright/test'

//Launch all the URL

let all_url=[
    'https://testportcheck.uatemodal.com',
'https://freightliner.uatemodal.com',
'https://ptpportmanager.uatemodal.com',
'https://pov.uatemodal.com',
'https://premium.uatemodal.com',
'https://polb.uatemodal.com',
'https://gpa.uatemodal.com'
]

all_url.map((url)=>{
            test(`URL ${url}`, async({context})=>{
                const page=await context.newPage()
                await page.goto(url)
                let pg_title=await  page.title()
                if(pg_title==='eModal Community Portal'){
                   await page.getByRole('textbox', {name:'Username'}).fill('pravuri');
    await page.getByRole('button', {name:'NEXT'}).click();
    await page.getByRole('textbox', {name:'password'}).fill('EltL3l5myjmxACh2yEYL$%-+');
    await page.getByRole('button', {name:'NEXT'}).click();     
                }
                if(pg_title==='Freightliner Port Manager'){
                    const [page2]=await Promise.all([context.waitForEvent('page'),page.getByRole('button', {name:'LOGIN TO MY VBS'}).click()])
        await page2.getByRole('textbox',{name:'Username'}).fill('gwrrcsr')
        await page2.getByRole('textbox',{name:'Password'}).fill('Advent@12')
        await page2.getByRole('button', {name:'LOGIN'}).click()
                }
                if(pg_title==='Port Manager Port Truck Pass (NYNJ)'){
                    await page.getByRole('textbox',{name:'Username'}).fill('nynjcsr001')
        await page.getByRole('button', {name:'NEXT'}).click();
    await page.getByRole('textbox', {name:'password'}).fill('advent12');
    await page.getByRole('button', {name:'NEXT'}).click();
                }
                if(pg_title==='Port of Virginia'){
                    await page.getByRole('textbox',{name:'Username'}).fill('adminpcs')
        await page.getByRole('button', {name:'NEXT'}).click();
    await page.getByRole('textbox', {name:'password'}).fill('advent12');
    await page.getByRole('button', {name:'NEXT'}).click();
                }
                if(pg_title==='SprintPass Pro'){
                   await page.getByText('Log In').click()
await page.getByRole('textbox',{name:'Username'}).fill('envio360csr')
        await page.getByRole('button', {name:'NEXT'}).click();
    await page.getByRole('textbox', {name:'password'}).fill('Advent@12');
    await page.getByRole('button', {name:'NEXT'}).click();
                }
                if(pg_title==='Login'){
                    await page.getByText('Log In').click()
await page.getByRole('textbox',{name:'Username'}).fill('polbcsrnew')
        await page.getByRole('button', {name:'NEXT'}).click();
    await page.getByRole('textbox', {name:'password'}).fill('Advent@12');
    await page.getByRole('button', {name:'NEXT'}).click();
                }

            })  
    })