import { test, expect } from '@playwright/test';

import { RegisterPage } from '../pages/RegisterPage';

test.describe('User Registration Test Suite', () => {

    test('TC_REG_001 - Verify user registration with valid details',
        async ({ page }) => {

            // Create Page Object
            const registerPage = new RegisterPage(page);

            // Test Data
            const firstName = 'Ramana';
            const lastName = 'Test';
            const email = `ramanatest${Date.now()}@example.com`;
            const password = 'Test@12345';

            // Step 1: Open application
            await registerPage.navigateToApplication();

            // Step 2: Click Sign Up
            await registerPage.clickSignUp();

            // Verify registration page
            await expect(page).toHaveURL(/register/);

            // Step 3-6: Enter registration details
            await registerPage.enterRegistrationDetails(
                firstName,
                lastName,
                email,
                password
            );

            // Step 7: Click Create Account
            await registerPage.clickCreateAccount();

            // Expected Result:
            // Verify successful registration and redirection

            await expect(page).toHaveURL(/account/);

            console.log(
                'TC_REG_001: User registration completed successfully'
            );

        });

    test('TC_REG_003 - Verify registration with uppercase characters in First Name and Last Name',
        async ({ page }) => {

            const registerPage = new RegisterPage(page);

            const firstName = 'JOHN';
            const lastName = 'SMITH';
            const email = 'john456@gmail.com';
            const password = 'Test@12345';

            await registerPage.navigateToApplication();

            await registerPage.clickSignUp();

            await expect(page).toHaveURL(/register/);

            await registerPage.enterRegistrationDetails(
                firstName,
                lastName,
                email,
                password
            );

            await registerPage.clickCreateAccount();

            await expect(page).toHaveURL(/account/);

            console.log(
                'TC_REG_003: Uppercase name registration completed successfully'
            );

        });

});