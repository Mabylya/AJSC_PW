import { Page } from "@playwright/test";
import { AccountPage } from "./account.page";
import { LoginPage } from "./login.page";
import { CartPage } from "./cart.page";
import { HomePage } from "./home.page";
import { ProductDetailsPage } from "./productDetails.page";

export class App{
    accountPage: AccountPage;
    loginPage: LoginPage;
    cartPage: CartPage;
    homePage: HomePage;
    productDetailsPage: ProductDetailsPage;

constructor(page: Page) {
    this.accountPage = new AccountPage(page);
    this.loginPage = new LoginPage(page);
    this.cartPage = new CartPage(page);
    this.homePage = new HomePage(page);
    this.productDetailsPage = new ProductDetailsPage(page);

}
}