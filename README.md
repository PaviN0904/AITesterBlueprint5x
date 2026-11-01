# Wingify Playwright Automation Framework

A production-ready Playwright automation framework for testing the Wingify login functionality with TypeScript.

## 📋 Project Overview

This framework is designed to:
- Automate and verify Wingify login functionality
- Demonstrate industry-standard test automation practices
- Support cross-browser testing (Chromium, Firefox, WebKit)
- Provide comprehensive reporting and debugging capabilities
- Serve as a portfolio project for senior automation testing roles

## 🛠 Tech Stack

| Component | Version |
|-----------|---------|
| **Playwright** | ^1.48.2 |
| **TypeScript** | ^5.6.3 |
| **Node.js** | 16+ recommended |
| **Test Runner** | Playwright Test |
| **Assertion Library** | expect (Playwright built-in) |

## 📁 Project Structure

```
PlaywrightAI_Framework/
├── scripts/                    # Utility scripts
│   └── inspectLoginPage.ts    # Login page analysis script
├── tests/                      # Test specifications
│   └── login.spec.ts          # Login test cases
├── pages/                      # Page Object Model
│   ├── BasePage.ts            # Base page class
│   └── LoginPage.ts           # Login page object
├── fixtures/                   # Custom test fixtures
│   └── testFixtures.ts        # Shared fixtures
├── utils/                      # Utility functions
│   └── configLoader.ts        # Configuration utilities
├── config/                     # Configuration files
│   └── testData.ts            # Test data management
├── test-data/                  # Test data files
├── test-results/               # Test execution results
├── playwright-report/          # HTML test reports
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies
├── playwright.config.ts       # Playwright configuration
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 16 or higher
- **npm** 7 or higher
- A code editor (VS Code recommended)

### Installation Steps

1. **Navigate to the project directory:**
   ```powershell
   cd C:\Users\Pavithra N\Documents\AutomationFramework\PlaywrightAI_Framework
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Install Playwright browsers:**
   ```powershell
   npx playwright install
   ```

4. **Create .env file from template:**
   ```powershell
   Copy-Item .env.example .env
   # Edit .env with your test credentials
   ```

## 🔍 Phase 1: Login Page Inspection

Before building the full framework, we need to analyze the Wingify login page structure.

### Run the Inspection Script

```powershell
npm run inspect:login
```

This script will:
- Open the Wingify login page in a browser
- Analyze all form elements (inputs, buttons, links)
- Generate a screenshot of the page
- Create a detailed analysis report: `LOGIN_PAGE_ANALYSIS.md`
- Display element counts in the console

### What to Expect

The script will:
1. Launch Chromium browser (non-headless, so you can see it)
2. Navigate to https://app.wingify.com/#/login
3. Wait for the page to fully load
4. Capture all form elements
5. Take a full-page screenshot
6. Generate an analysis report
7. Close the browser automatically

### Inspection Output

After running the script, you'll have:
- **LOGIN_PAGE_ANALYSIS.md** - Detailed analysis of page elements
- **login-page-screenshot.png** - Visual reference of the login page
- Console output with element summary

## 📝 Test Scenarios

The framework will automate the following test scenarios:

### Positive Scenarios
- ✅ Login page loads successfully
- ✅ Page title and URL verification
- ✅ Username/email field displayed
- ✅ Password field displayed
- ✅ Login button displayed and enabled
- ✅ Successful login with valid credentials
- ✅ Navigation to authenticated page after login

### Negative Scenarios
- ❌ Login with invalid username
- ❌ Login with invalid password
- ❌ Login with both invalid credentials
- ❌ Login with empty username and password
- ❌ Login with empty username only
- ❌ Login with empty password only
- ❌ Invalid email format validation
- ❌ Appropriate error message display

### Additional Scenarios
- 🔐 Password masking verification
- 👁️ Password visibility toggle
- 🔗 Forgot Password navigation
- ☑️ Remember Me functionality
- 🚪 Logout functionality

## 🔐 Credential Management

### Security Best Practices

1. **Never commit credentials:**
   - .env file is in .gitignore
   - Always use .env for local secrets

2. **Environment variables:**
   - Set TEST_EMAIL and TEST_PASSWORD in .env
   - Use process.env in tests to access credentials

3. **CI/CD Integration:**
   - Set GitHub Secrets for credentials
   - Pass secrets as environment variables during CI execution

### Example .env File

```env
TEST_EMAIL=your_test_email@example.com
TEST_PASSWORD=your_test_password
BASE_URL=https://app.wingify.com
HEADLESS=true
TIMEOUT=30000
```

## 📖 Development Workflow

### Phase 1: Login Page Inspection ✅ (CURRENT)
- Run inspection script
- Analyze page structure
- Document UI elements
- Identify test scenarios

### Phase 2: Framework Architecture
- Design Page Object Model
- Create BasePage and LoginPage classes
- Define test fixtures
- Plan test structure

### Phase 3: Project Initialization
- Initialize Playwright configuration
- Set up TypeScript configuration
- Install dependencies
- Configure browsers

### Phase 4: POM Implementation
- Implement LoginPage class
- Create reusable methods
- Define locators
- Add utility functions

### Phase 5: Test Implementation
- Implement positive test cases
- Implement negative test cases
- Create data-driven tests
- Add test hooks (beforeEach, afterEach)

### Phase 6: Advanced Features
- Configure fixtures
- Implement custom hooks
- Add browser context management
- Enable trace/video recording

### Phase 7: Reporting & Debugging
- Configure HTML reporting
- Add screenshot on failure
- Enable trace viewer
- Set up debug mode

### Phase 8: CI/CD Integration
- GitHub Actions workflow
- Jenkins pipeline
- Headless execution
- Report publishing

### Phase 9: Final Validation
- Execute all tests
- Debug failures
- Validate reports
- Document findings

## 🎯 Next Steps

1. **Run the inspection script:**
   ```powershell
   npm run inspect:login
   ```

2. **Review the generated analysis report:**
   - Open `LOGIN_PAGE_ANALYSIS.md`
   - Verify all page elements are captured
   - Note any special UI features

3. **Provide test credentials:**
   - Create .env file with valid test credentials
   - Ensure credentials have access to Wingify application

4. **Confirm findings:**
   - Verify the page analysis is accurate
   - Identify any missing elements
   - Confirm test scenarios

5. **Proceed to Phase 2:**
   - Finalize framework architecture
   - Design Page Object Model
   - Plan test implementation

## 📚 Learning Resources

### Playwright Documentation
- [Playwright Official Docs](https://playwright.dev)
- [Test Runner Guide](https://playwright.dev/docs/intro)
- [Locators Guide](https://playwright.dev/docs/locators)
- [Assertions Reference](https://playwright.dev/docs/test-assertions)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Type Definitions](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)

### Selenium to Playwright Migration
- [Playwright vs Selenium](https://playwright.dev/docs/why-playwright)
- [API Comparison](https://playwright.dev/docs/api/class-page)

## 💡 Key Concepts

### Page Object Model (POM)
- Encapsulates page elements and interactions
- Improves maintainability and reusability
- Separates test logic from page logic

### Locators
- User-centric: getByRole(), getByLabel()
- Content-based: getByPlaceholder(), getByText()
- Fallback: locator() for complex selectors

### Fixtures
- Shared setup and teardown
- Browser and page management
- Test data provisioning

### Test Hooks
- beforeAll: Execute once before all tests
- beforeEach: Execute before each test
- afterEach: Execute after each test
- afterAll: Execute once after all tests

## 🔧 Troubleshooting

### Inspection Script Fails to Load Page
- **Issue**: "Timeout waiting for page to load"
- **Solution**: Check internet connection, increase timeout in script

### Dependencies Installation Error
- **Issue**: "npm ERR! code ERESOLVE"
- **Solution**: Run `npm install --legacy-peer-deps`

### TypeScript Compilation Error
- **Issue**: "Cannot find module '@playwright/test'"
- **Solution**: Run `npm install` to ensure all dependencies are installed

## 📞 Support & Contribution

- **Issues**: Document any problems in test execution
- **Feedback**: Share insights for framework improvements
- **Enhancements**: Suggest additional features or test scenarios

## 📄 License

ISC License - Free for educational and professional use

---

**Framework Version**: 1.0.0  
**Created**: November 2026  
**Last Updated**: November 2026  
**Status**: Phase 1 - Login Page Inspection
