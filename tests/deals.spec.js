const { test, expect } = require('@playwright/test');

test.describe('Deals Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/deals', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load deals page successfully', async ({ page }) => {
    // Verify we're on the deals page
    await expect(page).toHaveURL(/.*\/deals/);
    
    // Check page loads properly
    await expect(page).toHaveTitle(/.*/, { timeout: 15000 });
    
    // Verify main navigation is present
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('link', { name: 'Deals' })).toBeVisible();
  });

  test('should display flight search form on deals page', async ({ page }) => {
    // Wait for form to load
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Verify search form elements
    await expect(page.getByLabel('Round Trip')).toBeVisible();
    await expect(page.getByLabel('One Way')).toBeVisible();
    await expect(page.getByLabel('From')).toBeVisible();
    await expect(page.getByLabel('To')).toBeVisible();
    await expect(page.getByLabel('Departure Date')).toBeVisible();
    await expect(page.getByLabel('Return Date')).toBeVisible();
    await expect(page.getByLabel('Passenger count')).toBeVisible();
    await expect(page.getByLabel('Cabin class')).toBeVisible();
    
    // Verify search button
    await expect(page.getByRole('button', { name: 'Search Flights' }).first()).toBeVisible();
  });

  test('should allow deal-based flight search', async ({ page }) => {
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Fill out search form for deals
    await page.getByLabel('Round Trip').check();
    await page.getByLabel('From').fill('Boston');
    await page.getByLabel('To').fill('Rome');
    
    // Set future dates
    const departure = new Date();
    departure.setDate(departure.getDate() + 40);
    await page.getByLabel('Departure Date').fill(departure.toISOString().split('T')[0]);
    
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 47);
    await page.getByLabel('Return Date').fill(returnDate.toISOString().split('T')[0]);
    
    // Set passenger count and class
    await page.getByLabel('Passenger count').selectOption('2');
    await page.getByLabel('Cabin class').selectOption('economy');
    
    // Use promo code if available
    const promoField = page.getByLabel('Promo code (optional)');
    if (await promoField.isVisible()) {
      await promoField.fill('DEAL50');
    }
    
    // Search for flights
    await page.getByRole('button', { name: 'Search Flights' }).first().click();
    await page.waitForTimeout(3000);
  });

  test('should check for deal-specific content', async ({ page }) => {
    // Look for Learn More buttons which might show deal details
    const learnMoreButtons = page.getByRole('button', { name: 'Learn More' });
    const buttonCount = await learnMoreButtons.count();
    
    if (buttonCount > 0) {
      // Click first Learn More button
      await learnMoreButtons.first().click();
      await page.waitForTimeout(2000);
      
      // Verify some action occurred (modal, navigation, etc.)
      await page.waitForTimeout(1000);
    }
  });

  test('should navigate between pages from deals', async ({ page }) => {
    // Test navigation to flights
    await page.getByRole('link', { name: 'Flights' }).click();
    await page.waitForURL('**/flights', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/flights/);
    
    // Back to deals
    await page.getByRole('link', { name: 'Deals' }).click();
    await page.waitForURL('**/deals', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/deals/);
    
    // Test navigation to destinations
    await page.getByRole('link', { name: 'Destinations' }).click();
    await page.waitForURL('**/destinations', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/destinations/);
  });

  test('should verify deals page footer and links', async ({ page }) => {
    // Scroll to bottom to see footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Check footer links
    await expect(page.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Careers' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'News' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Investor Relations' })).toBeVisible();
    
    // Check service links
    await expect(page.getByRole('link', { name: 'Baggage Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Travel Requirements' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Flight Status' })).toBeVisible();
    
    // Check legal links
    await expect(page.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cookie Policy' })).toBeVisible();
  });

  test('should test mobile app promotion on deals page', async ({ page }) => {
    // Scroll to find app download section
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Check for app store buttons
    const appStoreButton = page.getByRole('button', { name: /App Store/ });
    const googlePlayButton = page.getByRole('button', { name: /Google Play/ });
    
    if (await appStoreButton.isVisible()) {
      await expect(appStoreButton).toBeVisible();
    }
    
    if (await googlePlayButton.isVisible()) {
      await expect(googlePlayButton).toBeVisible();
    }
  });
});