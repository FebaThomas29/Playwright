export class Cartpage{
constructor (page){
    this.page=page
    this.carticon=page.locator("//div[@id='shopping_cart_container']")
    this.checkout1=page.locator("//button[@id='checkout']")
     
}

async checkout(){
    await this.carticon.click()
    await this.checkout1.click()
}
}