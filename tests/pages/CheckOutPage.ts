import { Page, Locator } from "@playwright/test";
import { BasePage } from "./Basepage";

export class CheckOutPage extends BasePage {


    private readonly checkoutcart: Locator;
    private readonly checproductTitle: Locator;

    constructor(page: Page) {
        super(page);
        this.checkoutcart = page.locator('.shopping_cart_link');
        this.checproductTitle = page.locator('.inventory_item_name');

    }

   async clickOnCheckOutBtn()
   {
   await this.checkoutcart.click();
   }
   async getProductNameInCart(): Promise<string>
   {
       return (await this.checproductTitle.textContent())?.trim() || '';
   }

}