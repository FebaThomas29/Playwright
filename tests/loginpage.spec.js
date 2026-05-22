import{test,expect} from '@playwright/test'
import { LoginPage } from '../Pages/loginpage' 
test('Login page Test',async({page})=>{
const loginpage=new LoginPage(page)
await loginpage.goto()
await loginpage.login("standard_user", "secret_sauce")
await loginpage.clicklogin()
await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs")

})

test('Login page invalid Test',async({page})=>{
    const loginpage=new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("qwer","1234")
    await loginpage.clicklogin()
})



