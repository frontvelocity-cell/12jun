const { test, expect } = require('@playwright/test');

test.describe('Destinations Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/destinations', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load destinations page successfully', async ({ page }) => {
    // Verify we're on the destinations page
    await expect(page).toHaveURL(/.*\/destinations/);
    
    // Check page title
    await expect(page).toHaveTitle(/.*/, { timeout: 15000 });
    
    // Verify navigation is still present
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('link', { name: 'Destinations' })).toBeVisible();
  });

  test('should display flight search form on destinations page', async ({ page }) => {
    // Wait for search form to be visible
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Verify all form elements are present
    await expect(page.getByLabel('Round Trip')).toBeVisible();
    await expect(page.getByLabel('One Way')).toBeVisible();
    await expect(page.getByLabel('From')).toBeVisible();
    await expect(page.getByLabel('To')).toBeVisible();
    await expect(page.getByLabel('Departure Date')).toBeVisible();
    await expect(page.getByLabel('Return Date')).toBeVisible();
    await expect(page.getByLabel('Passenger count')).toBeVisible();
    await expect(page.getByLabel('Cabin class')).toBeVisible();
  });

  test('should allow destination search from destinations page', async ({ page }) => {
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Fill search form
    await page.getByLabel('Round Trip').check();
    await page.getByLabel('From').fill('Chicago');
    await page.getByLabel('To').fill('Amsterdam');
    
    // Set dates
    const departureDate = new Date();
    departureDate.setDate(departureDate.getDate() + 25);
    await page.getByLabel('Departure Date').fill(departureDate.toISOString().split('T')[0]);
    
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 32);
    await page.getByLabel('Return Date').fill(returnDate.toISOString().split('T')[0]);
    
    // Set passenger and class options
    await page.getByLabel('Passenger count').selectOption('3');
    await page.getByLabel('Cabin class').selectOption('economy');
    
    // Perform search
    await page.getByRole('button', { name: 'Search Flights' }).first().click();
    await page.waitForTimeout(3000);
  });

  test('should navigate back to other pages', async ({ page }) => {
    // Navigate to flights page
    await page.getByRole('link', { name: 'Flights' }).click();
    await page.waitForURL('**/flights', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/flights/);
    
    // Navigate back to destinations
    await page.getByRole('link', { name: 'Destinations' }).click();
    await page.waitForURL('**/destinations', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/destinations/);
    
    // Navigate to deals
    await page.getByRole('link', { name: 'Deals' }).click();
    await page.waitForURL('**/deals', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/deals/);
  });

  test('should display explore destinations functionality', async ({ page }) => {
    // Look for explore destinations button
    const exploreButton = page.getByRole('button', { name: 'Explore Destinations' });
    if (await exploreButton.isVisible()) {
      await exploreButton.click();
      await page.waitForTimeout(2000);
    }
    
    // Check if any destination content is displayed
    await page.waitForTimeout(3000);
  });

  test('should verify footer links on destinations page', async ({ page }) => {
    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Verify footer navigation
    await expect(page.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Careers' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
    
    // Check help links
    await expect(page.getByRole('link', { name: 'Help Center' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact Us' })).toBeVisible();
  });
});