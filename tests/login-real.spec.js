const { test, expect } = require('@playwright/test');

test('Successful login with valid credentials on a live site', async ({ page }) => {
  // 1. Navigate to the real live login practice website
  await page.goto('https://herokuapp.com');

  // 2. Type the valid username into the Username textbox
  // (The site tells us the username is 'tomsmith')
  await page.locator('#username').fill('tomsmith');

  // 3. Type the valid password into the Password textbox
  // (The site tells us the password is 'SuperSecretPassword!')
  await page.locator('#password').fill('SuperSecretPassword!');

  // 4. Click the login button (it has a class name 'radius')
  await page.locator('button.radius').click();

  // 5. ASSERTION: Check if we successfully logged in by looking for the green flash box
  const successFlash = page.locator('#flash');
  
  // Verify that the element is visible on the page
  await expect(successFlash).toBeVisible();
  
  // Verify that the text inside contains "You logged into a secure area!"
  await expect(successFlash).toContainText('You logged into a secure area!');
});
