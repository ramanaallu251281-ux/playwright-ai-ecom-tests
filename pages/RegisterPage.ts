import { Page, Locator } from '@playwright/test';

export class RegisterPage {

    readonly page: Page;

    // Locators
    readonly signUpLink: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.signUpLink = page.getByRole('link', {
            name: /sign up/i
        });

        this.firstName = page.locator('input[name="customer[first_name]"]');

        this.lastName = page.locator('input[name="customer[last_name]"]');

        this.email = page.locator('input[name="customer[email]"]');

        this.password = page.locator('input[name="customer[password]"]');

        this.createAccountButton = page.getByRole('button', {
            name: /^create$/i
        });

    }

    // Navigate to application
    async navigateToApplication(): Promise<void> {

        await this.page.goto('https://sauce-demo.myshopify.com/');

    }

    // Click Sign Up
    async clickSignUp(): Promise<void> {

        await this.signUpLink.click();

    }

    // Enter registration details
    async enterRegistrationDetails(
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ): Promise<void> {

        await this.firstName.fill(firstName);

        await this.lastName.fill(lastName);

        await this.email.fill(email);

        await this.password.fill(password);

    }

    // Click Create Account
    async clickCreateAccount(): Promise<void> {

        await this.createAccountButton.click();

    }

}