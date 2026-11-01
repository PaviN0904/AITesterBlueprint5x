import { test, expect } from '../fixtures/testFixtures';
import { testCredentials, invalidCredentials, invalidEmails, emptyFieldTests } from '../config/testData';

/**
 * Wingify Login Test Suite
 *
 * This test suite demonstrates:
 * - Using custom fixtures (loginPage)
 * - Page Object Model pattern
 * - Test organization with test.describe()
 * - Positive and negative test scenarios
 * - Data-driven testing with test.each()
 * - Proper assertions with expect()
 *
 * STRUCTURE:
 * - Positive scenarios: Happy path tests
 * - Negative scenarios: Error handling tests
 * - Additional scenarios: Special features
 *
 * NOTE:
 * After running Phase 1 inspection script:
 * 1. Update LoginPage locators with actual selectors from LOGIN_PAGE_ANALYSIS.md
 * 2. Update expectedMessages with actual error messages from the app
 * 3. Run tests to verify they work
 */

test.describe('Wingify Login Tests', () => {

  // ============================================
  // POSITIVE SCENARIOS
  // ============================================

  test.describe('Positive Scenarios', () => {

    /**
     * Test: Verify login page loads successfully
     *
     * Purpose: Ensure the login page is accessible and loads without errors
     * Steps:
     * 1. Navigate to login page
     * 2. Verify page is displayed
     */
    test('Verify login page loads successfully', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act & Assert
      const isDisplayed = await loginPage.isLoginPageDisplayed();
      expect(isDisplayed).toBeTruthy();
    });

    /**
     * Test: Verify page URL and title
     *
     * Purpose: Confirm correct page navigation
     */
    test('Verify page title and URL', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      const currentUrl = await loginPage.getCurrentUrl();
      const pageTitle = await loginPage.getPageTitle();

      // Assert
      expect(currentUrl).toContain('login');
      expect(pageTitle.toLowerCase()).toContain('login');
    });

    /**
     * Test: Verify username/email field is displayed
     */
    test('Verify username/email field is displayed', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act & Assert
      const isVisible = await loginPage.isEmailInputVisible();
      expect(isVisible).toBeTruthy();
    });

    /**
     * Test: Verify password field is displayed
     */
    test('Verify password field is displayed', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act & Assert
      const isVisible = await loginPage.isPasswordInputVisible();
      expect(isVisible).toBeTruthy();
    });

    /**
     * Test: Verify login button is displayed and enabled
     */
    test('Verify login button is displayed and enabled', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act & Assert
      const isVisible = await loginPage.isLoginButtonVisible();
      const isEnabled = await loginPage.isLoginButtonEnabled();

      expect(isVisible).toBeTruthy();
      expect(isEnabled).toBeTruthy();
    });

    /**
     * Test: Verify successful login with valid credentials
     *
     * PREREQUISITE: Valid test credentials configured in .env
     * SKIP: If credentials are not configured
     */
    test('Verify successful login with valid credentials', async ({ loginPage }) => {
      test.skip(
        testCredentials.validEmail === 'your_test_email@example.com',
        'Valid test credentials not configured'
      );

      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      await loginPage.login(testCredentials.validEmail, testCredentials.validPassword);

      // Assert - Check if logged in successfully
      // Update expectedUrl based on actual post-login navigation
      const currentUrl = await loginPage.getCurrentUrl();
      expect(currentUrl).not.toContain('login');
    });

    /**
     * Test: Verify navigation to authenticated page after successful login
     */
    test('Verify navigation after successful login', async ({ loginPage }) => {
      test.skip(
        testCredentials.validEmail === 'your_test_email@example.com',
        'Valid test credentials not configured'
      );

      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      await loginPage.login(testCredentials.validEmail, testCredentials.validPassword);

      // Assert - Verify we're no longer on login page
      const isOnLogin = await loginPage.isOnLoginPage();
      expect(isOnLogin).toBeFalsy();
    });
  });

  // ============================================
  // NEGATIVE SCENARIOS
  // ============================================

  test.describe('Negative Scenarios', () => {

    /**
     * Test: Verify login with empty username and password
     */
    test('Verify login with empty username and password', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      await loginPage.clickLoginButton();

      // Assert - Should show error or stay on login page
      const isStillOnLogin = await loginPage.isOnLoginPage();
      expect(isStillOnLogin).toBeTruthy();
    });

    /**
     * Test: Verify login with empty email
     */
    test('Verify login with empty email', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      await loginPage.fillPassword('somepassword');
      await loginPage.clickLoginButton();

      // Assert
      const isStillOnLogin = await loginPage.isOnLoginPage();
      expect(isStillOnLogin).toBeTruthy();
    });

    /**
     * Test: Verify login with empty password
     */
    test('Verify login with empty password', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      await loginPage.fillUsername('user@example.com');
      await loginPage.clickLoginButton();

      // Assert
      const isStillOnLogin = await loginPage.isOnLoginPage();
      expect(isStillOnLogin).toBeTruthy();
    });

    /**
     * Test: Verify login with invalid email format
     * Uses data-driven testing with test.each()
     */
    test.describe('Invalid Email Format Tests', () => {
      invalidEmails.forEach((invalidEmail) => {
        test(`Verify login rejects invalid email: "${invalidEmail}"`, async ({ loginPage }) => {
          // Arrange
          await loginPage.navigateToLoginPage();

          // Act
          await loginPage.fillUsername(invalidEmail);
          await loginPage.fillPassword('password');
          await loginPage.clickLoginButton();

          // Assert - Should show error or stay on login page
          const isStillOnLogin = await loginPage.isOnLoginPage();
          expect(isStillOnLogin).toBeTruthy();
        });
      });
    });

    /**
     * Test: Verify invalid credentials handling
     * Data-driven test with multiple invalid credentials
     */
    test.describe('Invalid Credentials Tests', () => {
      invalidCredentials.forEach(({ email, password, description }) => {
        test(`${description} - Verify login fails`, async ({ loginPage }) => {
          // Arrange
          await loginPage.navigateToLoginPage();

          // Act
          await loginPage.login(email, password);

          // Assert
          const isStillOnLogin = await loginPage.isOnLoginPage();
          expect(isStillOnLogin).toBeTruthy();
        });
      });
    });

    /**
     * Test: Verify appropriate error messages are displayed
     */
    test('Verify error message is displayed on failed login', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      await loginPage.login('invalid@example.com', 'wrongpassword');

      // Assert
      const hasError = await loginPage.isErrorMessageDisplayed();
      expect(hasError).toBeTruthy();
    });
  });

  // ============================================
  // ADDITIONAL SCENARIOS
  // ============================================

  test.describe('Additional Scenarios', () => {

    /**
     * Test: Verify password field is masked
     */
    test('Verify password masking', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      await loginPage.fillPassword('password');
      const isMasked = await loginPage.isPasswordMasked();

      // Assert
      expect(isMasked).toBeTruthy();
    });

    /**
     * Test: Verify password visibility toggle (if available)
     */
    test('Verify password visibility toggle', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();
      const hasToggle = await loginPage.hasElement(loginPage.passwordVisibilityToggle);

      test.skip(!hasToggle, 'Password visibility toggle not available');

      // Act
      await loginPage.fillPassword('password');
      const initiallyMasked = await loginPage.isPasswordMasked();
      await loginPage.togglePasswordVisibility();
      const afterToggleMasked = await loginPage.isPasswordMasked();

      // Assert
      expect(initiallyMasked).toBe(true);
      expect(afterToggleMasked).toBe(false);
    });

    /**
     * Test: Verify Forgot Password link navigation
     */
    test('Verify Forgot Password link navigation', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();
      const hasForgotLink = await loginPage.isForgotPasswordLinkVisible();

      test.skip(!hasForgotLink, 'Forgot Password link not available');

      // Act
      await loginPage.clickForgotPasswordLink();

      // Assert - Should navigate away from login page
      const isStillOnLogin = await loginPage.isOnLoginPage();
      expect(isStillOnLogin).toBeFalsy();
    });

    /**
     * Test: Verify Remember Me functionality
     */
    test('Verify Remember Me functionality', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();
      const hasRememberMe = await loginPage.hasElement(loginPage.rememberMeCheckbox);

      test.skip(!hasRememberMe, 'Remember Me checkbox not available');

      // Act
      await loginPage.setRememberMe(true);
      const isChecked = await loginPage.isRememberMeChecked();

      // Assert
      expect(isChecked).toBeTruthy();
    });

    /**
     * Test: Verify Sign Up link navigation
     */
    test('Verify Sign Up link navigation', async ({ loginPage }) => {
      // Arrange
      await loginPage.navigateToLoginPage();
      const hasSignUpLink = await loginPage.isSignUpLinkVisible();

      test.skip(!hasSignUpLink, 'Sign Up link not available');

      // Act
      await loginPage.clickSignUpLink();

      // Assert - Should navigate away from login page
      const isStillOnLogin = await loginPage.isOnLoginPage();
      expect(isStillOnLogin).toBeFalsy();
    });

    /**
     * Test: Verify login with Enter key
     */
    test('Verify login submission with Enter key', async ({ loginPage }) => {
      test.skip(
        testCredentials.validEmail === 'your_test_email@example.com',
        'Valid test credentials not configured'
      );

      // Arrange
      await loginPage.navigateToLoginPage();

      // Act
      await loginPage.fillUsername(testCredentials.validEmail);
      await loginPage.fillPassword(testCredentials.validPassword);
      await loginPage.submitFormWithEnter();

      // Assert
      const isStillOnLogin = await loginPage.isOnLoginPage();
      expect(isStillOnLogin).toBeFalsy();
    });
  });

  // ============================================
  // CLEANUP (Optional)
  // ============================================

  test.afterEach(async ({ loginPage }) => {
    // Optional: Take screenshot on failure
    // await loginPage.takeScreenshot(`login-test-${Date.now()}.png`);
  });
});
