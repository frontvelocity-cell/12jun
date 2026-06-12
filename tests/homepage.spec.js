const { test, expect } = require('@playwright/test');

test.describe('Homepage Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load homepage successfully', async ({ page }) => {
    // Verify page title and main elements
    await expect(page).toHaveTitle(/.*/, { timeout: 15000 });
    
    // Check navigation elements visibility
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('link', { name: 'Flights' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Destinations' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Deals' })).toBeVisible();
  });

  test('should display flight search form', async ({ page }) => {
    // Wait for form to be visible
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Verify trip type radio buttons
    await expect(page.getByLabel('Round Trip')).toBeVisible();
    await expect(page.getByLabel('One Way')).toBeVisible();
    
    // Verify form fields
    await expect(page.getByLabel('From')).toBeVisible();
    await expect(page.getByLabel('To')).toBeVisible();
    await expect(page.getByLabel('Departure Date')).toBeVisible();
    await expect(page.getByLabel('Return Date')).toBeVisible();
    
    // Verify dropdowns
    await expect(page.getByLabel('Passenger count')).toBeVisible();
    await expect(page.getByLabel('Cabin class')).toBeVisible();
    
    // Verify search button
    await expect(page.getByRole('button', { name: 'Search Flights' }).first()).toBeVisible();
  });

  test('should navigate to different sections', async ({ page }) => {
    // Test navigation to Flights page
    await page.getByRole('link', { name: 'Flights' }).click();
    await page.waitForURL('**/flights', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/flights/);
    
    await page.goBack({ waitUntil: 'networkidle' });
    
    // Test navigation to Destinations page
    await page.getByRole('link', { name: 'Destinations' }).click();
    await page.waitForURL('**/destinations', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/destinations/);
    
    await page.goBack({ waitUntil: 'networkidle' });
    
    // Test navigation to Deals page
    await page.getByRole('link', { name: 'Deals' }).click();
    await page.waitForURL('**/deals', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/deals/);
  });

  test('should display footer links', async ({ page }) => {
    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Verify footer links
    await expect(page.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact Us' })).toBeVisible();
  });

  test('should display app download buttons', async ({ page }) => {
    // Scroll to find app download buttons
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Check for app store buttons
    const appStoreButton = page.getByRole('button', { name: /App Store/ });
    const googlePlayButton = page.getByRole('button', { name: /Google Play/ });
    
    await expect(appStoreButton).toBeVisible();
    await expect(googlePlayButton).toBeVisible();
  });
});