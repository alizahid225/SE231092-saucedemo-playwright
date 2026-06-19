/**
 * LoginPage - Page Object Model for the SauceDemo login page.
 * Encapsulates all locators and actions related to login so that
 * test files never reference raw selectors directly.
 */
export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  /**
   * Navigate to the login page.
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Fill in credentials and submit the login form.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
