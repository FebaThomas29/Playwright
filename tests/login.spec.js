import{test,expect} from '@playwright/test'
test.beforeEach('Launching browser in playwright', async({page})=>{
await page.goto("https://www.saucedemo.com/")
})
//const validdata= require('../util/testdatacredential.json') //importing the file from another file same folder one dot and another folder two dot
test.only("Login with valid credentials",async({page})=>{

     const username=validdata.username
     const password=validdata.password
    const username1=page.locator("//input[@id='user-name']")
    await username1.fill(username)
    const password1=page.locator("//input[@id='password']")
    await password1.fill(password)
    const login1=page.locator("//input[@id='login-button']")
    await login1.click()
    await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs")


})
test("Login with Invalid credentials",async({page})=>{
    //await page.goto("https://www.saucedemo.com/")
    const username=page.locator("//input[@id='user-name']")
    await username.fill("1234")
    const password=page.locator("//input[@id='password']")
    await password.fill("1234")
    const login1=page.locator("//input[@id='login-button']")
    await login1.click()
    await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    


})
