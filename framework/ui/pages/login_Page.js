const { BasePage } = require('./BasePage');

/**
 * Starter LoginPage following POM rules:
 * all locators live on `this.*` in constructor(page); actions live in async methods.
 */
class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = page.locator('[data-qa="login-email"]');
    this.passwordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.logoutLink = page.locator('a[href="/logout"]');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async logout() {
    await this.logoutLink.click();
  }
}

module.exports = { LoginPage };
