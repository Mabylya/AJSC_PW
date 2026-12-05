import { Locator, Page } from "@playwright/test";

export class LoginPage {
    page: Page;
    emailField: Locator;
    passwordField: Locator;
    submit: Locator;
    constructor(page: Page){
        this.page=page; 
        this.emailField = this.page.getByTestId('email');
        this.passwordField = this.page.getByTestId('password');
        this.submit = this.page.getByTestId('login-submit');
    }
	async login(email: string, password: string) {
		await this.emailField.fill(email);
		await this.passwordField.fill(password);
		//Click the Login button.
		await this.submit.click();
        
	}
    async goto() {
    await this.page.goto('/auth/login');
  }
}