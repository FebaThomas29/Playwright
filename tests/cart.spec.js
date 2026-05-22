import{test,expect} from '@playwright/test'
import { LoginPage } from '../Pages/loginpage' 
import { Inventorypage } from '../Pages/inventorypage'
import { Cartpage } from '../Pages/cart'

test('Check out Test',async({page})=>{
const loginpage=new LoginPage(page)
await loginpage.goto()
await loginpage.login("standard_user", "secret_sauce")
await loginpage.clicklogin()
const inventorypage=new Inventorypage(page)
await inventorypage.addcart()
const cart=new Cartpage(page)
await cart.checkout()
})