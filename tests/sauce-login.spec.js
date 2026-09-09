const { test, expect } = require('@playwright/test');

test('Successful login on SauceDemo', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // FIX 1: Assert the exact inventory URL string route
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    const headerTitle = page.locator('.title');
    await expect(headerTitle).toBeVisible();
    
    // FIX 2: Correct case matching for "Products" header title text
    await expect(headerTitle).toHaveText('Products');
});
