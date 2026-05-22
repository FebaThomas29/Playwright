export class LoginPage{
constructor (page){
this.page=page
this.username=page.locator("//input[@id='user-name']")
this.password=page.locator("//input[@id='password']")
this.loginbutton=page.locator("//input[@id='login-button']")
this.assertion1=page.locator("//div[text()='Swag Labs']")



}
async goto(){
    await this.page.goto("https://www.saucedemo.com/")
}
async login(username,password){
    await this.username.fill(username)
    await this.password.fill(password)
}
async clicklogin(){
    await this.loginbutton.click()
}
async assertion(){
    await this.assertion1()

}


}