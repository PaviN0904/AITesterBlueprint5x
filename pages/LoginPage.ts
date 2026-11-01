import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage Class
 *
 * Page Object Model for Wingify Login Page
 * Encapsulates all login-related elements and interactions
 *
 * WHY POM for LoginPage?
 * - Centralizes all login page selectors
 * - Provides readable, high-level methods (login, fillUsername, etc.)
 * - Makes tests independent of UI changes
 * - Easy to maintain and update when UI changes
 *
 * DIFFERENCE FROM SELENIUM:
 * Selenium: POM with WebDriver, explicit waits needed
 * Playwright: POM with auto-waiting, better locators, built-in visibility checks
 */

export class LoginPage extends BasePage {
  readonly page: Page;

  // ============================================
  // PAGE LOCATORS - Using Playwright Best Practices
  // ============================================

  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly googleSignInButton: Locator;
  readonly ssoSignInButton: Locator;
  readonly passkeySignInButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly errorMessage: Locator;
  readonly pageHeading: Locator;

  // ============================================
  // PAGE CONSTANTS
  // ============================================

  readonly LOGIN_PAGE_URL = '/#/login';
  readonly LOGIN_PAGE_TITLE = /login|sign in/i;

  // ============================================
  // CONSTRUCTOR
  // ============================================

  constructor(page: Page) {
    super(page);
    this.page = page;

    // Initialize locators after page is set
    this.emailInput = page.locator('#login-username');
    this.passwordInput = page.locator('#login-password');
    this.loginButton = page.getByRole('button', { name: /sign in/i }).first();
    this.forgotPasswordLink = page.getByRole('button', { name: /forgot password/i });
    this.googleSignInButton = page.getByRole('button', { name: /sign in with google/i });
    this.ssoSignInButton = page.getByRole('button', { name: /sign in using sso/i });
    this.passkeySignInButton = page.getByRole('button', { name: /sign in with passkey/i });
    this.rememberMeCheckbox = page.locator('#checkbox-remember');
    this.errorMessage = page.locator('[role="alert"], [class*="error"], .error-message, .alert');
    this.pageHeading = page.locator('h1, h2, .page-title, [data-testid="login-heading"]');
  }

  // ============================================
  // HIGH-LEVEL PAGE ACTIONS
  // ============================================

  /**
   * Navigate to login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.navigateTo(this.LOGIN_PAGE_URL);
    await this.waitForPageLoad();
  }

  /**
   * Perform login with email and password
   *
   * @param email - User email/username
   * @param password - User password
   * @example
   * await loginPage.login('user@example.com', 'password123');
   */
  async login(email: string, password: string): Promise<void> {
    await this.fillUsername(email);
    await this.fillPassword(password);
    await this.clickLoginButton();
    await this.waitForNavigation();
  }

  /**
   * Perform login and wait for specific URL
   */
  async loginAndWaitForUrl(email: string, password: string, expectedUrl: RegExp | string): Promise<void> {
    await this.login(email, password);
    await this.waitForUrl(expectedUrl);
  }

  // ============================================
  // FORM INTERACTION METHODS
  // ============================================

  /**
   * Fill username/email field
   */
  async fillUsername(username: string): Promise<void> {
    await this.waitForElement(this.emailInput);
    await this.fillText(this.emailInput, username);
  }

  /**
   * Fill password field
   */
  async fillPassword(password: string): Promise<void> {
    await this.waitForElement(this.passwordInput);
    await this.fillText(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPasswordLink(): Promise<void> {
    await this.click(this.forgotPasswordLink);
  }

  /**
   * Check if password field exists (password masking feature exists)
   */
  async isPasswordMaskingAvailable(): Promise<boolean> {
    const isVisible = await this.isElementVisible(this.passwordInput);
    return isVisible;
  }

  /**
   * Click Google Sign In button
   */
  async clickGoogleSignIn(): Promise<void> {
    await this.click(this.googleSignInButton);
  }

  /**
   * Click SSO Sign In button
   */
  async clickSSOSignIn(): Promise<void> {
    await this.click(this.ssoSignInButton);
  }

  /**
   * Click Passkey Sign In button
   */
  async clickPasskeySignIn(): Promise<void> {
    await this.click(this.passkeySignInButton);
  }

  /**
   * Set remember me checkbox
   */
  async setRememberMe(checked: boolean): Promise<void> {
    const isVisible = await this.isElementVisible(this.rememberMeCheckbox);
    if (isVisible) {
      await this.setCheckboxState(this.rememberMeCheckbox, checked);
    }
  }

  // ============================================
  // VERIFICATION METHODS (For Assertions)
  // ============================================

  /**
   * Verify login page is displayed
   */
  async isLoginPageDisplayed(): Promise<boolean> {
    return await this.isElementVisible(this.pageHeading);
  }

  /**
   * Verify email input field is visible
   */
  async isEmailInputVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emailInput);
  }

  /**
   * Verify password input field is visible
   */
  async isPasswordInputVisible(): Promise<boolean> {
    return await this.isElementVisible(this.passwordInput);
  }

  /**
   * Verify login button is visible
   */
  async isLoginButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loginButton);
  }

  /**
   * Verify login button is enabled
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.isElementEnabled(this.loginButton);
  }

  /**
   * Verify forgot password link is visible
   */
  async isForgotPasswordLinkVisible(): Promise<boolean> {
    return await this.isElementVisible(this.forgotPasswordLink);
  }

  /**
   * Verify Google Sign In is visible
   */
  async isGoogleSignInVisible(): Promise<boolean> {
    return await this.isElementVisible(this.googleSignInButton);
  }

  /**
   * Verify SSO Sign In is visible
   */
  async isSSOSignInVisible(): Promise<boolean> {
    return await this.isElementVisible(this.ssoSignInButton);
  }

  /**
   * Verify error message is displayed
   */
  async isErrorMessageDisplayed(): Promise<boolean> {
    return await this.isElementVisible(this.errorMessage);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Get page title
   */
  async getLoginPageTitle(): Promise<string> {
    return await this.getText(this.pageHeading);
  }

  /**
   * Verify email field value
   */
  async getEmailInputValue(): Promise<string | null> {
    return await this.getAttribute(this.emailInput, 'value');
  }

  /**
   * Verify password field type (should be 'password' when not toggled)
   */
  async getPasswordFieldType(): Promise<string | null> {
    return await this.getAttribute(this.passwordInput, 'type');
  }

  /**
   * Check if password field is masked
   */
  async isPasswordMasked(): Promise<boolean> {
    const type = await this.getPasswordFieldType();
    return type === 'password';
  }

  /**
   * Check if remember me is checked
   */
  async isRememberMeChecked(): Promise<boolean> {
    const isVisible = await this.isElementVisible(this.rememberMeCheckbox);
    if (!isVisible) return false;
    return await this.isElementChecked(this.rememberMeCheckbox);
  }

  /**
   * Verify URL contains login path
   */
  async isOnLoginPage(): Promise<boolean> {
    const url = await this.getCurrentUrl();
    return url.includes('login');
  }

  // ============================================
  // UTILITY METHODS
  // ============================================

  /**
   * Clear email field
   */
  async clearEmailField(): Promise<void> {
    await this.emailInput.clear();
  }

  /**
   * Clear password field
   */
  async clearPasswordField(): Promise<void> {
    await this.passwordInput.clear();
  }

  /**
   * Clear both fields
   */
  async clearAllFields(): Promise<void> {
    await this.clearEmailField();
    await this.clearPasswordField();
  }

  /**
   * Get email input placeholder
   */
  async getEmailPlaceholder(): Promise<string | null> {
    return await this.getAttribute(this.emailInput, 'placeholder');
  }

  /**
   * Get password input placeholder
   */
  async getPasswordPlaceholder(): Promise<string | null> {
    return await this.getAttribute(this.passwordInput, 'placeholder');
  }

  /**
   * Get login button text
   */
  async getLoginButtonText(): Promise<string> {
    return await this.getText(this.loginButton);
  }

  /**
   * Verify page heading matches pattern
   */
  async verifyPageHeading(expectedText: RegExp | string): Promise<boolean> {
    const heading = await this.getLoginPageTitle();
    if (typeof expectedText === 'string') {
      return heading.includes(expectedText);
    }
    return expectedText.test(heading);
  }

  /**
   * Submit form by pressing Enter on password field
   */
  async submitFormWithEnter(): Promise<void> {
    await this.passwordInput.press('Enter');
  }

  /**
   * Check if page has specific element
   */
  async hasElement(locator: Locator): Promise<boolean> {
    return (await locator.count()) > 0;
  }
}
