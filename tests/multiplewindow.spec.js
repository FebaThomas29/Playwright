import{test,expect} from '@playwright/test'
test('Multiple window Handling Test in PlayWright',async({page,context})=>{
await page.goto("https://demo.guru99.com/popup.php")
const popup=context.waitForEvent('page') //wait for new page
const click1=page.locator("//a[text()='Click Here']")
await click1.click()
const childpage=await popup

await childpage.waitForLoadState() //wait for new page to load , ensure the pop up page is fully loaded before interacting.
const email=childpage.locator("//input[@name='emailid']")
await email.fill("feba29@gmail.com")
const button1=childpage.locator("//input[@name='btnLogin']")
await button1.click()

})