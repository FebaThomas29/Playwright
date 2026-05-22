import { Given,When,Then } from "@cucumber/cucumber";
import { chromium } from "playwright";
import assert from 'assert'
let browser
let page
Given('user is in login page',async function() {
    browser=await chromium.launch({headless:false})
    const context=await browser.newContext()
    page=await context.newPage()
    await page.goto("https://www.saucedemo.com/")

})
When('user enter valid username and password',async function(){
    await page.fill("//input[@id='user-name']",'standard_user')
    await page.fill('#password', 'secret_sauce')
    await page.click('#login-button')
})
When('user enter invalid username and password',async function() {
    await page.fill("//input[@id='user-name']",'st123er')
    await page.fill('#password', '34')
    await page.click('#login-button')
})
Then('user should see inventory page',async function() {
    await page.waitForSelector('.inventory_list')
    const title=await page.title()
    assert.ok(title.includes('Swag Labs'))
    await browser.close()
})
//const url=await page.url()
//assert.ok(url.includes('page url'))
Then('user should see error message',async function() {

    const error = await page.locator('[data-test="error"]').textContent()

    assert.ok(error.includes('Username and password do not match'))

    await browser.close()
})
