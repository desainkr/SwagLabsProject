import { test, expect } from "@playwright/test"
import { LoginPage } from "./pages/Loginpage";
import { ProductPage } from "./pages/ProductPage";
import { CheckOutPage } from "./pages/CheckOutPage";
import { log } from "node:console";

test('login test', async ({ page }) => {

    const lp = new LoginPage(page);
    await lp.navigate("https://www.saucedemo.com/");
    await lp.waitForpageLoad();
    await lp.swaglabLogin("standard_user", "secret_sauce");
    await page.waitForTimeout(2000)
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(page.getByText('Swag Labs', { exact: true })).toBeVisible();
    const products = new ProductPage(page);
    const isproduct = await products.isProductTextVisible();
    expect(isproduct).toBeTruthy();
    // print all product deatils 
    await products.validateProductDetails();
    //Add to cart selected product 
    await products.addtoCartByName("Sauce Labs Bolt T-Shirt");
    const checkout= new CheckOutPage(page);
    await checkout.clickOnCheckOutBtn()
    await page.waitForTimeout(1000);
    const productname= await checkout.getProductNameInCart();
    expect(productname).toBe("Sauce Labs Bolt T-Shirt");
   

});