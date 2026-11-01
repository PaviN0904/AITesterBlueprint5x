import { Page, Locator, BrowserContext } from '@playwright/test';

/**
 * BasePage Class
 *
 * Provides reusable methods and utilities for all page objects.
 * Encapsulates common browser interactions and waiting mechanisms.
 *
 * WHY BasePage?
 * - Eliminates code duplication across page objects
 * - Centralizes common wait strategies
 * - Provides consistent navigation and interaction methods
 * - Makes test code more readable and maintainable
 *
 * DIFFERENCE FROM SELENIUM:
 * Selenium Java: BaseClass with WebDriver instance and common methods
 * Playwright: Similar concept but with built-in auto-waiting and better locator strategies
 */

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL path
   *
   * @param path - The path to navigate to (relative to baseURL)
   * @example
   * await page.navigateTo('/#/login');
   */
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'networkidle' });
  }

  /**
   * Navigate to absolute URL
   *
   * @param url - The complete URL to navigate to
   */
  async navigateToUrl(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get current page URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Wait for a specific locator to be visible
   *
   * @param locator - The locator to wait for
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForElement(locator: Locator, timeout: number = 5000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden
   */
  async waitForElementHidden(locator: Locator, timeout: number = 5000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Click an element
   *
   * Playwright auto-waits for element to be clickable
   *
   * @param locator - The element to click
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Fill a text input field
   *
   * Clears existing text and enters new text
   *
   * @param locator - The input field locator
   * @param text - The text to enter
   */
  async fillText(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  /**
   * Get text content of an element
   *
   * @param locator - The element locator
   */
  async getText(locator: Locator): Promise<string> {
    return await locator.textContent() || '';
  }

  /**
   * Get all text contents of elements matching locator
   */
  async getAllTexts(locator: Locator): Promise<string[]> {
    return await locator.allTextContents();
  }

  /**
   * Get attribute value
   *
   * @param locator - The element locator
   * @param attributeName - The attribute name to get
   */
  async getAttribute(locator: Locator, attributeName: string): Promise<string | null> {
    return await locator.getAttribute(attributeName);
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible().catch(() => false);
  }

  /**
   * Check if element is enabled
   */
  async isElementEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled().catch(() => false);
  }

  /**
   * Check if element is disabled
   */
  async isElementDisabled(locator: Locator): Promise<boolean> {
    return !(await locator.isEnabled().catch(() => false));
  }

  /**
   * Check if element is checked (for checkboxes/radio buttons)
   */
  async isElementChecked(locator: Locator): Promise<boolean> {
    return await locator.isChecked().catch(() => false);
  }

  /**
   * Check/uncheck a checkbox
   */
  async setCheckboxState(locator: Locator, checked: boolean): Promise<void> {
    if (checked) {
      await locator.check();
    } else {
      await locator.uncheck();
    }
  }

  /**
   * Press a keyboard key
   *
   * @param key - The key to press (e.g., 'Enter', 'Tab', 'Escape')
   */
  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  /**
   * Take a screenshot of the page
   *
   * @param fileName - Name of the screenshot file
   */
  async takeScreenshot(fileName: string): Promise<void> {
    await this.page.screenshot({
      path: `test-results/${fileName}`,
      fullPage: true
    });
  }

  /**
   * Wait for URL to match a pattern
   *
   * @param urlPattern - URL pattern to match (regex or string)
   */
  async waitForUrl(urlPattern: RegExp | string): Promise<void> {
    await this.page.waitForURL(urlPattern);
  }

  /**
   * Get count of elements matching locator
   */
  async getElementCount(locator: Locator): Promise<number> {
    return await locator.count();
  }

  /**
   * Scroll element into view
   */
  async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Hover over element
   */
  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  /**
   * Double-click an element
   */
  async doubleClick(locator: Locator): Promise<void> {
    await locator.dblclick();
  }

  /**
   * Right-click an element
   */
  async rightClick(locator: Locator): Promise<void> {
    await locator.click({ button: 'right' });
  }

  /**
   * Pause execution (for debugging)
   *
   * @param ms - Milliseconds to pause
   */
  async pause(ms: number = 1000): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Get element's inner HTML
   */
  async getInnerHTML(locator: Locator): Promise<string> {
    return await locator.innerHTML();
  }

  /**
   * Wait for navigation (useful after clicking links)
   */
  async waitForNavigation(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Reload the page
   */
  async reload(): Promise<void> {
    await this.page.reload({ waitUntil: 'networkidle' });
  }

  /**
   * Go back in browser history
   */
  async goBack(): Promise<void> {
    await this.page.goBack({ waitUntil: 'networkidle' });
  }

  /**
   * Go forward in browser history
   */
  async goForward(): Promise<void> {
    await this.page.goForward({ waitUntil: 'networkidle' });
  }

  /**
   * Execute JavaScript on the page
   *
   * @param script - JavaScript code to execute
   * @param args - Arguments to pass to the script
   */
  async executeScript(script: string, ...args: unknown[]): Promise<unknown> {
    return await this.page.evaluate(script, ...args);
  }

  /**
   * Get browser context
   */
  getBrowserContext(): BrowserContext {
    return this.page.context();
  }
}
