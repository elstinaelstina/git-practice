class LoginPage{
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton =page.locator('[data-test="login-button"]');
        this.headerTitle =page.locator('.title');
    }
    async navigate() {
        await this.page.goto('https://saucedemo.com');
    }
    async login(username,password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
module.exports = {LoginPage};