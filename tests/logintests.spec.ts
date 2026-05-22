import{test,expect} from '@playwright/test'
import { LoginPage } from '../Pages/loginpagemain'
test('Login page Test',async({page})=>{
const loginpage=new LoginPage(page)
await loginpage.goto()
await loginpage.login("standard_user", "secret_sauce")
await loginpage.clicklogin()
await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs")

})