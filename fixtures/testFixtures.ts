import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * Custom Test Fixtures for Wingify Login Tests
 *
 * Fixtures provide:
 * - Automatic setup and teardown
 * - Reusable page objects (loginPage)
 * - Browser/page management
 * - Dependency injection
 *
 * WHY Fixtures?
 * - Cleaner test code (no setup in every test)
 * - Reusable across multiple tests
 * - Better error handling
 * - Type-safe page objects
 *
 * DIFFERENCE FROM SELENIUM:
 * Selenium: @BeforeMethod and @AfterMethod in test class
 * Playwright: Built-in fixtures with automatic dependency injection
 *
 * @example
 * test('login test', async ({ loginPage }) => {
 *   await loginPage.navigateToLoginPage();
 *   // loginPage is automatically created and available
 * });
 */

type TestFixtures = {
  loginPage: LoginPage;
};

/**
 * Extend Playwright's test with custom fixtures
 */
export const test = base.extend<TestFixtures>({
  /**
   * LoginPage fixture
   *
   * Provides:
   * - Automatic navigation to login page after each test
   * - Clean browser context for each test
   * - Page object instance
   * - Automatic cleanup
   */
  loginPage: async ({ page }, use) => {
    // Setup - runs before each test
    const loginPage = new LoginPage(page);

    // Uncomment to auto-navigate to login page for each test:
    // await loginPage.navigateToLoginPage();

    // Use fixture in test
    await use(loginPage);

    // Cleanup - runs after each test
    // Add any post-test cleanup here
    // For example: clear cookies, cache, etc.
  },
});

/**
 * Re-export expect for assertions
 * @example
 * import { test, expect } from '../fixtures/testFixtures';
 * expect(result).toBe(true);
 */
export { expect } from '@playwright/test';
