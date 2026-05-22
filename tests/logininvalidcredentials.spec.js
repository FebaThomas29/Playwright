import{test,expect} from '@playwright/test'      //importing the credentials from util folder

test.beforeEach('Launching browser in playwright',async({page})=>{                                    // 'test beforeeach' function used for launching the same browser again and again. means same function can be reusable
    await page.goto("https://www.saucedemo.com/")
})
//const validdata= require('../util/testdatacredential.json')
         
//for(const data of validdata){
//test(`Login with Invalid credentials ${data.username} ${data.password}`,async({page})=>{                   //'backtick' means it means it will display dynamic data ,we can read dynamic data
    //const username1 =page.locator("//input[@placeholder='Username']")
    //await username1.fill(data.username)                                               //non parameterized 
    //const password1=page.locator("//input[@id='password']")
    //await password1.fill(data.password)
    ///const login =page.locator("//input[@id='login-button']")
    //await login.click()
   // await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
//})
//}