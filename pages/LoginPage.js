// pages/LoginPage.js (Senior Evolution)
class LoginPage {
  constructor(page) {
    this.page = page;
    
    // ❌ Junior Approach (Brittle structural locators)
    // this.usernameInput = page.locator('[data-test="username"]');
    
    //  Senior AI-Aligned Semantic Approach 
    // This utilizes the browser's accessibility tree. Even if developers change the element ID, 
    // class name, or structure, this locator self-heals as long as the visual text or label remains functional.
    this.usernameInput = page.getByRole('textbox', { name: /username/i });
    this.passwordInput = page.getByRole('textbox', { name: /password/i });
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.headerTitle = page.getByText('Products');
  }

  async navigate() {
    await this.page.goto('https://saucedemo.com');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
module.exports = { LoginPage };
