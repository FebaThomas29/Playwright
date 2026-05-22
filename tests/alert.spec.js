import{test,expect} from '@playwright/test'
test('Alert Test in PlayWright',async({page})=>{
await page.goto("https://selenium.qabible.in/javascript-alert.php")
page.on('dialog',async dialog=>{ //to listens for the alert popup using dialog event
expect(dialog.message()).toBe('I am a Javascript alert box!')
await dialog.accept()
})
const click1=page.locator("//button[@onclick='jsAlert()']")
await click1.click()
})


test('Alert Prompt', async({page})=>{
  await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog',async dialog=>{
    //expect(dialog.message()).toBe('Please enter your name')
    console.log(dialog.message())
    await dialog.accept('Hello world')
   // await dialog.dismiss() to cancel popup
    })
    const promtalert=await page.locator("//button[@class='btn btn-danger']").click()

})