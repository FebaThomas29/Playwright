import { test, expect } from '@playwright/test'
import { Signup } from '../Pages/signup'

test('Signup page Test', async ({ page }) => {

    const signup = new Signup(page)

    await signup.goto()
    await signup.openSignup()
    await signup.details("Feba", "Abc@123")
    await signup.clickSignup()

})

test('CloseBtn click test',async({page})=>{

    const closebtn = new Signup(page)

    await closebtn.goto()
    await closebtn.openSignup()
    await closebtn.details("Feba", "Abc@123")
    await closebtn.clickClose()
})



