import { Page, Locator } from "@playwright/test";
import { BasePage } from "./Basepage";
import { error } from "node:console";

export class ProductPage extends BasePage {

    private readonly productxt: Locator;
    private readonly productList: Locator;
    private readonly productTitle: Locator;
    private readonly productDescription: Locator;
    private readonly productPrice: Locator;
    private readonly addToCart: Locator;
    constructor(page: Page) {
        super(page);
        this.productxt = page.getByText('Products', { exact: true });
        this.productList = page.locator(".inventory_item");
        this.productTitle = page.locator(".inventory_item_name");
        this.productDescription = page.locator(".inventory_item_desc");
        this.productPrice = page.locator(".inventory_item_price");
        this.addToCart = page.getByRole('button', { name: 'Add to cart' });


    }
    async addtoCartByName(targetProductName: string) 
    {
        const productnamecount = await this.productList.count();
        console.log(productnamecount);

        for (let i = 0; i < productnamecount; i++) {
            const product = this.productList.nth(i);
            const name = await product.locator(this.productTitle).innerText();
            console.log(name);
            if ((await name).trim() === targetProductName) 
            {
                await product.locator(this.addToCart).click();
                console.log(`product ${targetProductName} is added to the cart`);
                return;

            }


        }
        throw new Error(`product ${targetProductName} is NOT found on the page`);

    }



    async isProductTextVisible(): Promise<boolean> {
        return await this.productxt.isVisible();

    }

    async validateProductDetails() {
        const product = await this.productList.count();
        console.log(`total product found : ${product}`);

        for (let i = 0; i < product; i++) {
            const title = await this.productList
                .nth(i)
                .locator(this.productTitle)
                .innerText();
            console.log(`product ${i + 1} title : ${title}`);

            if (!title) {
                throw new Error(`Product ${i + 1} is missing a title`)
            }

        }

        for (let i = 0; i < product; i++) {
            const description = await this.productList
                .nth(i)
                .locator(this.productDescription)
                .innerText();
            console.log(`product ${i + 1} description : ${description}`);

            if (!description) {
                throw new Error(`Product ${i + 1} is missing a description`)
            }

        }

        for (let i = 0; i < product; i++) {
            const price = await this.productList
                .nth(i)
                .locator(this.productPrice)
                .innerText();
            console.log(`product ${i + 1} price : ${price}`);

            if (!price) {
                throw new Error(`Product ${i + 1} is missing a price`)
            }

        }
        for (let i = 0; i < product; i++) {
            const addToCart = await this.productList
                .nth(i)
                .locator(this.addToCart)
                .innerText();
            console.log(`product ${i + 1} addToCart : ${addToCart}`);

            if (!addToCart) {
                throw new Error(`Product ${i + 1} is missing a addToCart`)
            }

        }

    }

}