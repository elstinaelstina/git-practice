// tests/pom-login.spec.js
const { test, expect } = require('../fixtures/baseTest');
const { faker } = require('@faker-js/faker');

// test.describe groups all authentication tests into one clean bucket
test.describe('SauceDemo Authentication Suite', () => {

  // Test Case 1: Your original working happy-path test
  test('POM and Fixture-driven Authentication Verification', async ({ loginPage, page }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(loginPage.headerTitle).toBeVisible();
    await expect(loginPage.headerTitle).toHaveText('Products');
  });

  // Test Case 2: Your new Senior-level randomized data test
  test('Security Boundary Check - Randomized Bad Credentials', async ({ loginPage, page }) => {
    await loginPage.navigate();

    // Dynamically generate randomized data at runtime 
    const dynamicFakeUser = faker.internet.username();
    const dynamicFakePassword = faker.internet.password();

    // Execute the test with unpredictable data inputs
    await loginPage.login(dynamicFakeUser, dynamicFakePassword);

    // Verify system error state resilience
    const errorContainer = page.locator('[data-test="error"]');
    await expect(errorContainer).toBeVisible();
    await expect(errorContainer).toContainText(/Username and password do not match/i);
  });

});
