const{test,expect} = require('../fixtures/baseTest');
test('POM and Fixture-driven Authentication Verification',async({loginPage,page})=>{
    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(loginPage.headerTitle).toBeVisible();
    await expect(loginPage.headerTitle).toHaveText('Products');
});