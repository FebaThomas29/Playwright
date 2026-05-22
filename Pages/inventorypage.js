export class Inventorypage{
    constructor(page){
     this.page=page
    this.addcart1=page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
    this.addcart2=page.locator("//button[@id='add-to-cart-sauce-labs-bike-light']")  
    }

    async addcart(){
    await this.addcart1.click()
    await this.addcart2.click()
}

}