import {test,expect} from '@playwright/test'

test.beforeEach('launching browser in playwright', async({page})=>{
await page.goto("https://www.saucedemo.com/")
})
test('Login with valid credentials',async({page})=>{
    const user= page.locator('#user-name')
    await user.fill("standard_user")
    const password = page.locator('#password')
    await password.fill("secret_sauce")
    const login = page.locator("//input[@type='submit']")
    await login.click()

    const product1=page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
    await product1.click()
    const product2=page.locator("//button[@id='add-to-cart-sauce-labs-bike-light']")
    await product2.click()
    const addcart=page.locator("//div[@id='shopping_cart_container']")
    await addcart.click()

    const checkout=page.locator("//button[@id='checkout']")
    await checkout.click()
    await page.waitForLoadState("networkidle")
    //const firstname=page.locator("//input[@id='first-name']")
    //await firstname.fill("Feba")
    await page.locator('#')
    const lastname=page.locator("//input[@id='last-name']")
    await lastname.fill("Thomas")
    const pincode1=page.locator("//input[@id='postal-code']")
    await pincode1.fill("695582")
    const continue1=page.locator("//input[@id='continue']")
    await continue1.click()

    const finish1=page.locator("//button[@id='finish']")
    await finish1.click()
    await expect(page.locator("//h2[@data-test='complete-header']")).toBeVisible()
    await expect(page.locator("//h2[@data-test='complete-header']")).toHaveText("Thank you for your order!")


    


})
