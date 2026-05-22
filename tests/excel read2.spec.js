import{test,expect} from '@playwright/test'
import { getdata } from '../Util/excelread2.js'

test.only("Login with Invalid credentials",async({page})=>{
    await page.goto("https://www.saucedemo.com/")

    const username=getdata('Loginpage',1,0)
    const password=getdata('Loginpage',1,1)

    const username1 =page.locator("//input[@placeholder='Username']")
    await username1.fill(username)
    const password1=page.locator("//input[@id='password']")
    await password1.fill(password)
    const login =page.locator("//input[@id='login-button']")
    await login.click()
   // await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
})