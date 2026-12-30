import { test, expect } from '@playwright/test';

import { RegisterPage } from '../pages/RegisterPage';
import { getRegistrationTestData } from '../test-data/registrationData';

test.describe('User Registration Test Suite', () => {

    test('TC_REG_001 - Verify user registration with valid details',
        async ({ page }) => {

            // Create Page Object
            const registerPage = new RegisterPage(page);

            const testData = await getRegistrationTestData('TC_REG_001');

            // Step 1: Open application
            await registerPage.navigateToApplication();

            // Step 2: Click Sign Up
            await registerPage.clickSignUp();

            // Verify registration page
            await expect(page).toHaveURL(/register/);

            // Step 3-6: Enter registration details
            await registerPage.enterRegistrationDetails(
                testData.firstName,
                testData.lastName,
                testData.email,
                testData.password
            );

            // Step 7: Click Create Account
            await registerPage.clickCreateAccount();
            // Expected Result:
            // Verify successful registration and redirection
            await expect(page).toHaveURL(/account/);
            console.log('TC_REG_001: User registration completed successfully');
        });

    test('TC_REG_002 - Verify registration with uppercase characters in First Name and Last Name',
        async ({ page }) => {
            const registerPage = new RegisterPage(page);

            const testData = await getRegistrationTestData('TC_REG_002');

            await registerPage.navigateToApplication();
            await registerPage.clickSignUp();
            await expect(page).toHaveURL(/register/);
            await registerPage.enterRegistrationDetails(
                testData.firstName,
                testData.lastName,
                testData.email,
                testData.password
            );
            await registerPage.clickCreateAccount();
            await expect(page).toHaveURL(/account/);
            console.log('TC_REG_002: Uppercase name registration completed successfully');
        });
});