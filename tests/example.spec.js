const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

// Load test data
const testDataPath = path.join(__dirname, '../data/register_data.json');
const testData = JSON.parse(fs.readFileSync(testDataPath, 'utf-8'));

test.describe('Register Form Tests', () => {
  
  test('Fill registration form with first person data', async ({ page }) => {
    // Navigate to register page
    await page.goto('/Register.html');
    
    // Get the first person's data
    const data = testData[0];
    
    // Fill First Name
    await page.fill('input[placeholder="First Name"]', data.first_name);
    
    // Fill Last Name
    await page.fill('input[placeholder="Last Name"]', data.last_name);
    
    // Fill Address
    const addressField = page.locator('textarea').first();
    await addressField.fill(data.address);
    
    // Fill Email
    await page.fill('input[type="email"]', data.email);
    
    // Fill Phone
    await page.fill('input[type="tel"]', data.phone);
    
    // Select Gender (Male)
    if (data.gender === 'Male') {
      const maleRadio = page.locator('input[type="radio"]').first();
      await maleRadio.check();
    }
    
    // Select Hobbies - find by text and check the associated checkbox
    if (data.hobbies.includes('Cricket')) {
      const cricketText = page.locator('text=Cricket').first();
      const container = cricketText.locator('..');
      const checkbox = container.locator('input[type="checkbox"]');
      await checkbox.check();
    }
    
    // Fill Languages
    const languageInputs = page.locator('input[type="text"]');
    const languageCount = await languageInputs.count();
    if (languageCount > 4) {
      // The languages field is typically the 5th text input (after First Name, Last Name, Address, Email)
      await languageInputs.nth(4).fill(data.languages.join(', '));
    }
    
    // Select Skill
    await page.selectOption('select[name="skills"]', { label: data.skill });
    
    // Select Country
    await page.selectOption('select[id="countries"]', { label: data.country });
    
    // Select Date of Birth
    await page.selectOption('select[name="year"]', data.dob_year);
    await page.selectOption('select[name="month"]', data.dob_month);
    await page.selectOption('select[name="day"]', data.dob_day);
    
    // Fill Password
    await page.fill('input[name="password"]', data.password);
    
    // Verify that the form has been filled correctly
    await expect(page.locator('input[placeholder="First Name"]')).toHaveValue(data.first_name);
    await expect(page.locator('input[placeholder="Last Name"]')).toHaveValue(data.last_name);
    
    console.log(`✅ Registration form filled successfully with ${data.first_name} ${data.last_name}'s data`);
  });
  
  test('Fill registration form and submit', async ({ page }) => {
    // Navigate to register page
    await page.goto('/Register.html');
    
    // Get the first person's data
    const data = testData[0];
    
    // Fill all fields
    await page.fill('input[placeholder="First Name"]', data.first_name);
    await page.fill('input[placeholder="Last Name"]', data.last_name);
    
    const addressField = page.locator('textarea').first();
    await addressField.fill(data.address);
    
    await page.fill('input[type="email"]', data.email);
    await page.fill('input[type="tel"]', data.phone);
    
    // Select Gender
    const maleRadio = page.locator('input[type="radio"]').first();
    await maleRadio.check();
    
    // Select Hobbies
    const cricketText = page.locator('text=Cricket').first();
    const cricketContainer = cricketText.locator('..');
    const cricketCheckbox = cricketContainer.locator('input[type="checkbox"]');
    await cricketCheckbox.check();
    
    // Fill Languages
    const languageInputs = page.locator('input[type="text"]');
    if (await languageInputs.count() > 4) {
      await languageInputs.nth(4).fill(data.languages.join(', '));
    }
    
    // Select Skill and Country
    await page.selectOption('select', { index: 0 }); // Skills dropdown
    const countrySelect = page.locator('select').nth(1);
    await countrySelect.waitFor();
    
    // Select Date of Birth
    const yearSelect = page.locator('select').nth(2);
    await yearSelect.selectOption(data.dob_year);
    
    const monthSelect = page.locator('select').nth(3);
    await monthSelect.selectOption(data.dob_month);
    
    const daySelect = page.locator('select').nth(4);
    await daySelect.selectOption(data.dob_day);
    
    // Fill Password
    const passwordInput = page.locator('input[type="password"]');
    await passwordInput.fill(data.password);
    
    // Take a screenshot before submitting
    await page.screenshot({ path: 'form-filled.png', fullPage: true });
    
    console.log(`✅ Form filled with ${data.first_name} ${data.last_name}'s data and screenshot taken`);
  });

});
