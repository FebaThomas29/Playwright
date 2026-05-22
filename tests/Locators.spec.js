import{test,expect} from '@playwright/test'
test('Locator Playwright Test',async({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php")
const message=page.locator('#single-input-field') //to locate using id
page.locator('.form-control')//to locate using calls attribute
await message.type('hello') // doesnot clear any messages existing.
await message.fill('hello world') //clear the existing value using fill
//const button1=page.locator('#button-one')
//await button1.click()
const showmessage=page.locator("//button[@id='button-one']")
await showmessage.click()

})
test.only('Special Locator Playwright Test',async({page})=>{
await page.goto("https://groceryapp.uniqassosiates.com/admin/login")
const field1=page.locator("//input[@name='username']") 
await field1.type('admin')
const field2=page.locator("//input[@name='password']") 
await field2.type('admin')
const button2=page.locator("//button[@type='submit']")
await button2.click()
await page.goto("https://groceryapp.uniqassosiates.com/admin/list-admin")
await page.getByRole('buttton',{name:'Active'}).nth(0).click()

await page.getByText('Active').nth(0).click() //locating by text
})
