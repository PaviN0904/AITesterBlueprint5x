import { chromium, Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Inspection Script for Wingify Login Page
 *
 * This script analyzes the Wingify login page and documents:
 * - Page structure and title
 * - All input fields (with their labels, types, placeholders)
 * - All buttons and their labels
 * - All links and their text
 * - Page layout and design elements
 * - Form validation behavior (if accessible without credentials)
 */

async function inspectLoginPage() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  const reportPath = path.join(__dirname, '..', 'LOGIN_PAGE_ANALYSIS.md');
  let reportContent = '# Wingify Login Page Analysis Report\n\n';
  reportContent += `Generated: ${new Date().toISOString()}\n\n`;

  try {
    // Navigate to login page
    console.log('🔍 Navigating to Wingify login page...');
    reportContent += '## Page Access\n\n';
    reportContent += `- URL: https://app.wingify.com/#/login\n`;
    reportContent += `- Method: Chromium Browser (Headless: false)\n\n`;

    await page.goto('https://app.wingify.com/#/login', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    // Wait for page to fully render
    console.log('⏳ Waiting for page to fully load...');
    await page.waitForLoadState('domcontentloaded').catch(() => console.log('Page load state: DOM ready'));
    await page.waitForTimeout(3000);

    // Get page title and URL
    const pageTitle = await page.title();
    const pageUrl = page.url();

    console.log(`✅ Page loaded successfully`);
    console.log(`   Title: ${pageTitle}`);
    console.log(`   URL: ${pageUrl}`);

    reportContent += '## Page Information\n\n';
    reportContent += `- **Page Title**: ${pageTitle}\n`;
    reportContent += `- **Current URL**: ${pageUrl}\n`;
    reportContent += `- **Page Language**: ${await page.locator('html').getAttribute('lang') || 'not specified'}\n\n`;

    // Take screenshot of full page
    const screenshotPath = path.join(
      __dirname,
      '..',
      'login-page-screenshot.png'
    );
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`📸 Screenshot saved: ${screenshotPath}`);
    reportContent += `- **Screenshot**: login-page-screenshot.png\n\n`;

    // Analyze form elements
    console.log('\n🔎 Analyzing form elements...\n');
    reportContent += '## Form Elements\n\n';

    // Get all input fields
    const inputs = await page.locator('input').all();
    console.log(`📝 Found ${inputs.length} input fields:`);
    reportContent += `### Input Fields (${inputs.length})\n\n`;

    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];
      const type = await input.getAttribute('type');
      const name = await input.getAttribute('name');
      const id = await input.getAttribute('id');
      const placeholder = await input.getAttribute('placeholder');
      const ariaLabel = await input.getAttribute('aria-label');
      const isVisible = await input.isVisible();

      // Try to find associated label
      let labelText = '';
      if (id) {
        const label = await page.locator(`label[for="${id}"]`).first();
        if (await label.isVisible().catch(() => false)) {
          labelText = (await label.textContent()) || '';
        }
      }

      console.log(`   [${i + 1}] Type: ${type || 'not specified'}`);
      if (labelText) console.log(`       Label: ${labelText}`);
      if (placeholder) console.log(`       Placeholder: ${placeholder}`);
      if (ariaLabel) console.log(`       ARIA Label: ${ariaLabel}`);
      console.log(`       ID: ${id || 'none'}`);
      console.log(`       Visible: ${isVisible}\n`);

      reportContent += `#### Input ${i + 1}\n`;
      reportContent += `- **Type**: ${type || 'not specified'}\n`;
      if (labelText) reportContent += `- **Label**: ${labelText}\n`;
      if (placeholder) reportContent += `- **Placeholder**: ${placeholder}\n`;
      if (ariaLabel) reportContent += `- **ARIA Label**: ${ariaLabel}\n`;
      reportContent += `- **Name**: ${name || 'not specified'}\n`;
      reportContent += `- **ID**: ${id || 'none'}\n`;
      reportContent += `- **Visible**: ${isVisible}\n\n`;
    }

    // Get all buttons
    const buttons = await page.locator('button').all();
    console.log(`🔘 Found ${buttons.length} buttons:`);
    reportContent += `### Buttons (${buttons.length})\n\n`;

    for (let i = 0; i < buttons.length; i++) {
      const button = buttons[i];
      const text = await button.textContent();
      const type = await button.getAttribute('type');
      const disabled = await button.isDisabled();
      const ariaLabel = await button.getAttribute('aria-label');
      const isVisible = await button.isVisible();

      console.log(`   [${i + 1}] Text: "${text?.trim()}"`);
      console.log(`       Type: ${type || 'button'}`);
      console.log(`       Disabled: ${disabled}`);
      console.log(`       Visible: ${isVisible}\n`);

      reportContent += `#### Button ${i + 1}\n`;
      reportContent += `- **Text**: "${text?.trim()}"\n`;
      reportContent += `- **Type**: ${type || 'button'}\n`;
      reportContent += `- **Disabled**: ${disabled}\n`;
      if (ariaLabel) reportContent += `- **ARIA Label**: ${ariaLabel}\n`;
      reportContent += `- **Visible**: ${isVisible}\n\n`;
    }

    // Get all links
    const links = await page.locator('a').all();
    console.log(`🔗 Found ${links.length} links:`);
    reportContent += `### Links (${links.length})\n\n`;

    for (let i = 0; i < links.length; i++) {
      const link = links[i];
      const text = await link.textContent();
      const href = await link.getAttribute('href');
      const isVisible = await link.isVisible();

      console.log(`   [${i + 1}] Text: "${text?.trim()}"`);
      console.log(`       URL: ${href || 'no href'}`);
      console.log(`       Visible: ${isVisible}\n`);

      reportContent += `#### Link ${i + 1}\n`;
      reportContent += `- **Text**: "${text?.trim()}"\n`;
      reportContent += `- **HREF**: ${href || 'no href'}\n`;
      reportContent += `- **Visible**: ${isVisible}\n\n`;
    }

    // Get form structure
    const forms = await page.locator('form').all();
    reportContent += `### Form Information\n\n`;
    reportContent += `- **Number of Forms**: ${forms.length}\n`;
    if (forms.length > 0) {
      for (let i = 0; i < forms.length; i++) {
        const form = forms[i];
        const id = await form.getAttribute('id');
        const name = await form.getAttribute('name');
        const method = await form.getAttribute('method');
        reportContent += `  - Form ${i + 1}: ID="${id || 'none'}", Name="${name || 'none'}", Method="${method || 'GET'}"\n`;
      }
    }
    reportContent += '\n';

    // Check for validation elements
    reportContent += '## Form Validation & Error Elements\n\n';
    const errorElements = await page.locator('[class*="error"], [class*="validation"], [role="alert"]').all();
    reportContent += `- **Error/Alert Elements Found**: ${errorElements.length}\n\n`;

    // Check for common authentication elements
    reportContent += '## Authentication Features\n\n';

    // Check for "Remember Me"
    const rememberMeCheckbox = await page.locator('input[type="checkbox"]').count();
    reportContent += `- **Checkboxes Found**: ${rememberMeCheckbox}\n`;

    // Check for password visibility toggle
    const eyeIcons = await page.locator('[class*="eye"], [class*="toggle"], [class*="visibility"]').count();
    reportContent += `- **Visibility Toggle Elements Found**: ${eyeIcons}\n`;

    // Check for social login
    const socialButtons = await page.locator('button[class*="google"], button[class*="github"], button[class*="facebook"]').count();
    reportContent += `- **Social Login Buttons Found**: ${socialButtons}\n\n`;

    // Get page heading structure
    reportContent += '## Page Headings & Structure\n\n';
    for (let level = 1; level <= 3; level++) {
      const headings = await page.locator(`h${level}`).all();
      if (headings.length > 0) {
        reportContent += `### H${level} Tags (${headings.length})\n`;
        for (const heading of headings) {
          const text = await heading.textContent();
          reportContent += `- ${text?.trim()}\n`;
        }
        reportContent += '\n';
      }
    }

    // Test empty form submission (to find validation messages)
    reportContent += '## Test Observations\n\n';
    reportContent += '**Note**: To discover validation error messages, credentials would need to be tested.\n';
    reportContent += 'This will be done in the actual test suite with proper test credentials.\n\n';

    // Additional information
    reportContent += '## Recommendations for Test Automation\n\n';
    reportContent += '1. **Locator Strategy**: Use Playwright recommended locators:\n';
    reportContent += '   - getByRole() for buttons and form elements\n';
    reportContent += '   - getByLabel() for labeled inputs\n';
    reportContent += '   - getByPlaceholder() for placeholder-based locators\n';
    reportContent += '   - getByText() for text-based selectors\n\n';
    reportContent += '2. **Test Data Required**:\n';
    reportContent += '   - Valid email address\n';
    reportContent += '   - Valid password\n';
    reportContent += '   - Invalid email formats\n';
    reportContent += '   - Invalid credentials\n\n';
    reportContent += '3. **Credential Management**:\n';
    reportContent += '   - Store credentials in .env file\n';
    reportContent += '   - Never commit .env to git\n';
    reportContent += '   - Use environment variables for CI/CD\n\n';

    // Save report
    fs.writeFileSync(reportPath, reportContent);
    console.log(`\n✅ Analysis report saved to: ${reportPath}`);

    // Display summary
    console.log('\n' + '='.repeat(60));
    console.log('📋 INSPECTION SUMMARY');
    console.log('='.repeat(60));
    console.log(`Total Input Fields: ${inputs.length}`);
    console.log(`Total Buttons: ${buttons.length}`);
    console.log(`Total Links: ${links.length}`);
    console.log(`Total Forms: ${forms.length}`);
    console.log('='.repeat(60));
    console.log('\n📄 NEXT STEPS:');
    console.log('1. Review the generated LOGIN_PAGE_ANALYSIS.md file');
    console.log('2. Confirm the page structure and elements');
    console.log('3. Provide test credentials (email and password)');
    console.log('4. Proceed to Phase 2: Framework Architecture\n');

  } catch (error) {
    console.error('❌ Error during inspection:', error);
    reportContent += `\n## Error\n\nInspection failed: ${error}\n`;
    fs.writeFileSync(reportPath, reportContent);
  } finally {
    await browser.close();
  }
}

// Run the inspection
inspectLoginPage().catch(console.error);
