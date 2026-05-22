import{test,expect} from '@playwright/test'
test('Dropdown Test in PlayWright',async({page})=>{
await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")

const dropdown1=page.locator("//select[@id='dropdowm-menu-1']")
await dropdown1.selectOption({value:'c#'})
await dropdown1.selectOption({label:'SQL'})
await dropdown1.selectOption({index:1})


})

/*test('Checkbox Test in PlayWright',async({page})=>{
await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
const checkbox1=page.locator("//input[@value='option-1']")
//await checkbox1.click()
await checkbox1.check()
const checkbox2=page.locator("//input[@value='option-3']")
await checkbox2.uncheck()
console.log(await checkbox1.isChecked())
})

test('Radiobutton Test in PlayWright',async({page})=>{
await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
const radiobutton1=page.locator("//input[@value='blue']")
//await checkbox1.click()
await radiobutton1.check()
const radiobutton2=page.locator("//input[@value='yellow']")
await radiobutton2.check()
})*/