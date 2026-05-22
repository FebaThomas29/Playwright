import{test,expect} from '@playwright/test'

test('Visual Test in Playwright',async({page})=>{
    await page.goto("https://www.saucedemo.com/")

     await page.waitForLoadState("networkidle")
     await expect(page).toHaveScreenshot('saucedemo.png',{threshold:0.02})

     //threshold is a percentage of pixels that can be different from baseline and the current screenshot for the test to pass.
     //In this case it allows 2 percent diiffernce in pixels.
})  