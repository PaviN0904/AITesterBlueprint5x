# PlaywrightAI Framework - Setup Guide

## 🎯 Objective

Set up the Wingify Playwright automation framework and run the login page inspection script to analyze the application UI.

## 📋 Prerequisites

Before proceeding, ensure you have:

- ✅ **Node.js** 16+ installed ([Download](https://nodejs.org/))
- ✅ **npm** 7+ (comes with Node.js)
- ✅ **Git** installed for version control
- ✅ **VS Code** or any code editor
- ✅ **Internet connection** to download dependencies and access Wingify app

## 🚀 Step-by-Step Setup

### Step 1: Navigate to Project Directory

Open PowerShell and navigate to the framework folder:

```powershell
cd C:\Users\Pavithra N\Documents\AutomationFramework\PlaywrightAI_Framework
```

Verify you're in the correct directory:

```powershell
pwd
# Should output: C:\Users\Pavithra N\Documents\AutomationFramework\PlaywrightAI_Framework

ls
# Should show: .env.example, .gitignore, README.md, package.json, scripts, etc.
```

### Step 2: Install Dependencies

Install all required npm packages:

```powershell
npm install
```

**Expected output:**
```
added XXX packages in X.XXs
```

**Troubleshooting:**
- If you see `npm ERR! code ERESOLVE`, run: `npm install --legacy-peer-deps`
- If you see permission errors on Windows, run PowerShell as Administrator

### Step 3: Install Playwright Browsers

Playwright requires browser binaries. Install them with:

```powershell
npx playwright install
```

**Expected output:**
```
Downloading Chromium...
Downloading Firefox...
Downloading WebKit...
✓ All browsers downloaded successfully
```

This may take 2-5 minutes depending on your internet speed.

### Step 4: Verify Installation

Test that everything is installed correctly:

```powershell
npx playwright --version
# Should output: Version X.XX.X
```

### Step 5: Set Up Environment File

Create your local .env file from the template:

```powershell
# Windows PowerShell
Copy-Item .env.example -Destination .env

# Or manually copy the file in File Explorer
# Right-click .env.example → Copy
# Paste it → Rename to .env
```

### Step 6: Configure Test Credentials (Optional for Inspection)

Edit the `.env` file with a text editor:

```powershell
# Open with Notepad
notepad .env

# Or open with VS Code
code .env
```

**Current values in .env:**
```env
TEST_EMAIL=your_test_email@example.com
TEST_PASSWORD=your_test_password
BASE_URL=https://app.wingify.com
HEADLESS=true
SLOW_MO=0
TIMEOUT=30000
WORKERS=4
NODE_ENV=test
```

**Note:** For the inspection script, actual credentials are optional. The script just needs to load and analyze the page structure.

## 🔍 Run the Login Page Inspection

Now you're ready to run the inspection script!

### Command

```powershell
npm run inspect:login
```

### What Happens

1. **Browser Launches** (non-headless mode)
   - You'll see the Chromium browser open
   - Do not close it while the script runs

2. **Page Navigation**
   - Browser navigates to https://app.wingify.com/#/login
   - Page will load with JavaScript rendering

3. **Analysis Starts**
   - Console shows "🔍 Navigating to Wingify login page..."
   - Script analyzes all page elements

4. **Results Generated**
   - Screenshot saved: `login-page-screenshot.png`
   - Report generated: `LOGIN_PAGE_ANALYSIS.md`
   - Browser closes automatically

5. **Output in Console**
   ```
   ✅ Page loaded successfully
   Title: [Page Title]
   URL: [Current URL]
   
   📝 Found X input fields:
   [Details of each input]
   
   🔘 Found X buttons:
   [Details of each button]
   
   🔗 Found X links:
   [Details of each link]
   
   ✅ Analysis report saved to: [Path]\LOGIN_PAGE_ANALYSIS.md
   ```

### Expected Files Created

After running the inspection, you should have:

```
PlaywrightAI_Framework/
├── LOGIN_PAGE_ANALYSIS.md          ← New analysis report
├── login-page-screenshot.png       ← New screenshot
├── scripts/
│   └── inspectLoginPage.ts
├── package.json
├── .env.example
├── .env
└── README.md
```

## 📖 Review the Analysis Report

After the inspection completes:

1. **Open `LOGIN_PAGE_ANALYSIS.md`**
   ```powershell
   code LOGIN_PAGE_ANALYSIS.md
   # Or open with your editor of choice
   ```

2. **Review Key Sections:**
   - Page Title and URL
   - Form Elements (input fields with types, names, placeholders)
   - Buttons (text, type, enabled/disabled state)
   - Links (text and hrefs)
   - Page Structure

3. **Take Note Of:**
   - Input field names and types
   - Button labels and functionality
   - Any validation or error elements
   - Links for navigation (Forgot Password, Sign Up, etc.)

## ✅ Verification Checklist

Confirm setup completed successfully:

- [ ] Node.js 16+ installed (`node --version`)
- [ ] npm 7+ installed (`npm --version`)
- [ ] Dependencies installed (`npm install` completed)
- [ ] Playwright browsers installed (`npx playwright install` completed)
- [ ] .env file created (copy of .env.example)
- [ ] Inspection script executed (`npm run inspect:login`)
- [ ] `LOGIN_PAGE_ANALYSIS.md` generated
- [ ] `login-page-screenshot.png` created

## 🐛 Troubleshooting

### Issue: "npm: The term 'npm' is not recognized"

**Solution:**
- Node.js not installed or not in PATH
- Reinstall Node.js from https://nodejs.org/
- Close and reopen PowerShell after installation

### Issue: "Command 'npx' not found"

**Solution:**
- Same as above - npm installation issue
- Try restarting your computer after Node.js installation

### Issue: "Timeout waiting for page to load"

**Solution:**
- Check your internet connection
- The Wingify server might be temporarily unavailable
- Try running again after a few minutes

### Issue: Browser launches but page doesn't load

**Solution:**
- Internet connection might be slow
- Wingify server might be down
- Try accessing https://app.wingify.com/#/login in your browser first

### Issue: "Cannot find module '@playwright/test'"

**Solution:**
```powershell
# Reinstall dependencies
rm -Recurse -Force node_modules
npm install
```

### Issue: "TypeScript compilation error"

**Solution:**
```powershell
# Clear and reinstall
npm install
npx tsc --version
```

## 📚 Next Steps

Once the inspection completes successfully:

1. **Review the analysis report**
   - Understand the page structure
   - Identify all form elements
   - Note any special features

2. **Confirm findings with me**
   - Share the `LOGIN_PAGE_ANALYSIS.md` content
   - Point out any unclear elements
   - Discuss test scenarios

3. **Prepare test credentials** (for Phase 5)
   - Get valid Wingify test account
   - Or create one if available
   - Add to .env file

4. **Proceed to Phase 2**
   - Framework architecture design
   - Page Object Model planning
   - Test structure planning

## 🎓 Learning Points

### Why Run Inspection First?

1. **Understand the Application**
   - See actual page structure
   - Identify available UI elements
   - Discover selectors and locators

2. **Plan Tests Accurately**
   - Know which tests are possible
   - Understand validation behavior
   - Identify special features

3. **Avoid Assumptions**
   - Never assume element locations
   - Never invent non-existent fields
   - Base tests on actual page behavior

### Playwright Concepts Used

- **Page Navigation**: `page.goto()` with waiting
- **Locator Selection**: `page.locator()` with various strategies
- **DOM Inspection**: Getting attributes, text content, visibility
- **Screenshots**: Capturing full page images
- **Async/Await**: Handling asynchronous browser operations

## 📞 Get Help

If you encounter issues:

1. **Check console output** - Look for specific error messages
2. **Review troubleshooting section** above
3. **Check internet connection** - Wingify must be accessible
4. **Verify Node.js installation** - Run `node --version`

---

**Framework**: PlaywrightAI_Framework  
**Status**: Phase 1 - Login Page Inspection  
**Last Updated**: November 2026
