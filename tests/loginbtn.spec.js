import { test, expect } from '@playwright/test'
import { Signup } from '../Pages/signup'
import { Loginpagedemo } from '../Pages/loginpagedemo'

test('Login page Test with valid username and password', async ({ page }) => {
    const signup = new Signup(page)
    await signup.goto()
    const loginbtn = new Loginpagedemo(page)
    await loginbtn.openLogin()
    await loginbtn.logindetails("Feba","Abc@123")
    await loginbtn.clickLogin()
})
test('Login page Test with valid username and Invalid password', async ({ page }) => {
    const signup = new Signup(page)
    await signup.goto()
    const loginbtn = new Loginpagedemo(page)
    await loginbtn.openLogin()
    await loginbtn.logindetails("Feba","///")
    await loginbtn.clickLogin()
})
test('Login page Test with Invalid username and Valid password', async ({ page }) => {
    const signup = new Signup(page)
    await signup.goto()
    const loginbtn = new Loginpagedemo(page)
    await loginbtn.openLogin()
    await loginbtn.logindetails("..","Abc@123")
    await loginbtn.clickLogin()
})
test('Login page Test with Invalid username and Invalid password', async ({ page }) => {
    const signup = new Signup(page)
    await signup.goto()
    const loginbtn = new Loginpagedemo(page)
    await loginbtn.openLogin()
    await loginbtn.logindetails("//","///")
    await loginbtn.clickLogin()
})


