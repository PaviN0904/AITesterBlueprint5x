import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Test Data Configuration
 *
 * Centralizes all test data including:
 * - Credentials (from environment variables)
 * - Test data for parameterized tests
 * - Expected values and error messages
 * - Page URLs
 *
 * WHY Centralize Test Data?
 * - Easier to maintain and update
 * - Separates data from test logic
 * - Enables data-driven testing
 * - Supports multiple environments
 *
 * SECURITY NOTE:
 * - Never hardcode credentials
 * - Always use environment variables (.env file)
 * - Keep .env in .gitignore
 * - Use different credentials for different environments
 */

// ============================================
// CREDENTIALS (From .env file)
// ============================================

export const testCredentials = {
  validEmail: process.env['TEST_EMAIL'] || 'your_test_email@example.com',
  validPassword: process.env['TEST_PASSWORD'] || 'your_test_password',
};

// ============================================
// URLS
// ============================================

export const applicationUrls = {
  baseUrl: process.env['BASE_URL'] || 'https://app.wingify.com',
  loginPage: '/#/login',
  dashboardPage: '/#/dashboard',
  forgotPasswordPage: '/#/forgot-password',
  signUpPage: '/#/signup',
};

// ============================================
// TEST DATA FOR NEGATIVE SCENARIOS
// ============================================

/**
 * Invalid email test cases
 * Used for: testing invalid email format validation
 */
export const invalidEmails = [
  'notanemail',
  'missing@domain',
  '@nodomain.com',
  'spaces in@email.com',
  'double@@domain.com',
  'trailingdot.@domain.com',
  'leadingdot.@domain.com',
];

/**
 * Invalid credentials for negative testing
 */
export const invalidCredentials = [
  { email: 'invalid@example.com', password: 'wrongpassword', description: 'Invalid email' },
  { email: 'user@example.com', password: 'wrongpassword', description: 'Invalid password' },
  { email: 'invalid@example.com', password: 'wrongpassword', description: 'Both invalid' },
];

/**
 * Empty field test cases
 */
export const emptyFieldTests = [
  { email: '', password: 'password', description: 'Empty email' },
  { email: 'email@example.com', password: '', description: 'Empty password' },
  { email: '', password: '', description: 'Both empty' },
];

// ============================================
// EXPECTED VALUES AND MESSAGES
// ============================================

/**
 * Expected error messages (update after inspecting actual app)
 * IMPORTANT: These are placeholders based on common patterns
 * Update with actual messages from the Wingify application
 */
export const expectedMessages = {
  invalidEmail: /please enter a valid email|invalid email format|must be a valid email/i,
  invalidCredentials: /invalid email or password|incorrect credentials|login failed/i,
  emptyEmail: /email is required|email cannot be empty|please enter your email/i,
  emptyPassword: /password is required|password cannot be empty|please enter your password/i,
  loginSuccess: /welcome|dashboard|authenticated|logged in/i,
};

/**
 * Expected page elements and their states
 */
export const expectedPageElements = {
  emailFieldVisible: true,
  passwordFieldVisible: true,
  loginButtonVisible: true,
  loginButtonEnabled: true,
  forgotPasswordLinkVisible: true,
  signUpLinkVisible: true,
  rememberMeCheckboxVisible: false, // May or may not exist
  passwordToggleVisible: false, // May or may not exist
};

// ============================================
// TIMEOUT CONFIGURATIONS
// ============================================

export const timeouts = {
  pageLoad: 30000, // 30 seconds
  elementWait: 5000, // 5 seconds
  shortWait: 2000, // 2 seconds
  navigation: 10000, // 10 seconds
};

// ============================================
// BROWSER CONFIGURATION
// ============================================

export const browserConfig = {
  headless: process.env['HEADLESS'] === 'false' ? false : true,
  slowMo: parseInt(process.env['SLOW_MO'] || '0', 10),
  viewport: {
    width: 1280,
    height: 720,
  },
};

// ============================================
// TEST EXECUTION CONFIGURATION
// ============================================

export const testConfig = {
  workers: parseInt(process.env['WORKERS'] || '4', 10),
  timeout: parseInt(process.env['TIMEOUT'] || '30000', 10),
  retries: process.env['CI'] ? 2 : 0,
  screenshot: 'only-on-failure' as const,
  video: 'retain-on-failure' as const,
  trace: 'on-first-retry' as const,
};

// ============================================
// ENVIRONMENT INFORMATION
// ============================================

export const environment = {
  isDev: process.env['NODE_ENV'] === 'development',
  isTest: process.env['NODE_ENV'] === 'test',
  isProd: process.env['NODE_ENV'] === 'production',
  isCi: process.env['CI'] === 'true',
};

// ============================================
// TEST DATA GENERATORS
// ============================================

/**
 * Generate random email for testing
 * Useful for testing unique email scenarios
 */
export function generateRandomEmail(): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `testuser_${timestamp}_${random}@example.com`;
}

/**
 * Generate random password
 * Meeting common password requirements
 */
export function generateRandomPassword(): string {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const special = '!@#$%';

  const chars = uppercase + lowercase + numbers + special;
  let password = '';

  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return password;
}

// ============================================
// VALIDATION HELPERS
// ============================================

/**
 * Check if credentials are valid test credentials
 */
export function areCredentialsConfigured(): boolean {
  return (
    testCredentials.validEmail !== 'your_test_email@example.com' &&
    testCredentials.validPassword !== 'your_test_password'
  );
}

/**
 * Get test data summary
 */
export function getTestDataSummary(): string {
  return `
Test Data Configuration:
- Valid Credentials Configured: ${areCredentialsConfigured()}
- Base URL: ${applicationUrls.baseUrl}
- Environment: ${process.env['NODE_ENV'] || 'test'}
- Headless Mode: ${browserConfig.headless}
- Workers: ${testConfig.workers}
`;
}

// ============================================
// EXPORT ALL DATA
// ============================================

export default {
  testCredentials,
  applicationUrls,
  invalidEmails,
  invalidCredentials,
  emptyFieldTests,
  expectedMessages,
  expectedPageElements,
  timeouts,
  browserConfig,
  testConfig,
  environment,
  generateRandomEmail,
  generateRandomPassword,
  areCredentialsConfigured,
  getTestDataSummary,
};
