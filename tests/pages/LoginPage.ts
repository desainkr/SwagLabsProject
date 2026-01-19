import { Page, Locator } from "@playwright/test";
import { BasePage } from "./Basepage";

export class LoginPage extends BasePage {

    private readonly usernameTxt: Locator;
    private readonly passwordTxt: Locator;
    private readonly loginBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameTxt = page.getByPlaceholder("Username")
        this.passwordTxt = page.getByPlaceholder("Password")
        this.loginBtn = page.getByRole('button', { name: 'Login' });
    }

    public async swaglabLogin(Uname:string,pwd:string) {
        await this.usernameTxt.fill(Uname);
        await this.passwordTxt.fill(pwd);
        await this.loginBtn.click();
    }



}