import { expect, test } from '../fixtures/test';

test.describe('Home page', () => {
  test('renders the application and verifies the ready state', async ({ homePage }) => {
    await homePage.goto();

    await expect(homePage.heading).toBeVisible();
    await expect(homePage.status).toBeVisible();
  });
});
