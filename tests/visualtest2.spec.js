import{test,expect} from '@playwright/test'

test('Visual Test in Playwright',async({page})=>{
    await page.goto("https://selenium.qabible.in/")

     await page.waitForLoadState("networkidle")

await page.locator('.carousel.slide').evaluate((element)=>{ //if there is space between class element in dome use a dot in between them.
    element.style.display='none'//to hide elements which is dynamic eg.banners in a site
}) 
    await expect(page).toHaveScreenshot('qabible.png',{threshold:0.02})
})