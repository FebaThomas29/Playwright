import{test,expect} from '@playwright/test' //official testrunner of playwright
test('Browser Context Playwright Test',async({browser})=>{ //testcase
const context=await browser.newContext() //browser launch
const page=await context.newPage() //new tab
await page.goto("https://selenium.qabible.in/") //to pass the url
})

test.only('Page playwright Test', async({page})=>{
     await page.goto("https://selenium.qabible.in/")
     const title=await page.title()
     console.log(title)
    await expect(page).toHaveTitle("Obsqura Testings")
})

