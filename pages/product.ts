import { Locator, Page,expect } from "@playwright/test";

export class productpage{
    readonly page:Page
    readonly addtocart:Locator;
    readonly cartbadge:Locator;
    readonly clickcart:Locator;
    readonly checkout:Locator;

constructor (page:Page){
    this.page=page;
    this.addtocart=page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    this.cartbadge=page.locator('.shopping_cart_link')
    this.clickcart=page.locator('.shopping_cart_link')
    this.checkout=page.locator('#checkout')
}
 

  async products(){
    
       await this.addtocart.click()
      // await expect(this.cartbadge).toHaveText('1')
       await this.clickcart.click()
       await this.checkout.click()
  }
}