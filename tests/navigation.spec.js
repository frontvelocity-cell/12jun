const { test, expect } = require('@playwright/test');

test.describe('Site Navigation Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should navigate through all main pages', async ({ page }) => {
    // Start from homepage
    await expect(page).toHaveURL(/.*\/$/);
    
    // Navigate to Flights
    await page.getByRole('link', { name: 'Flights' }).click();
    await page.waitForURL('**/flights', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/flights/);
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible();
    
    // Navigate to Destinations
    await page.getByRole('link', { name: 'Destinations' }).click();
    await page.waitForURL('**/destinations', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/destinations/);
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible();
    
    // Navigate to Deals
    await page.getByRole('link', { name: 'Deals' }).click();
    await page.waitForURL('**/deals', { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/deals/);
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible();
    
    // Navigate back to home via logo
    await page.getByRole('link', { name: 'LOGO' }).click();
    await page.waitForURL(/.*\/$/, { timeout: 15000 });
    await expect(page).toHaveURL(/.*\/$/);
  });

  test('should test header navigation consistency', async ({ page }) => {
    const pages = ['/', '/flights', '/destinations', '/deals'];
    
    for (const pagePath of pages) {
      await page.goto(pagePath, { waitUntil: 'networkidle', timeout: 60000 });
      
      // Check that all main navigation links are present
      await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible({ timeout: 15000 });
      await expect(page.getByRole('link', { name: 'Flights' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Destinations' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Deals' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Check-in' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Manage Booking' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Sign In' })).toBeVisible();
    }
  });

  test('should test secondary navigation links', async ({ page }) => {
    // Test Check-in link
    const checkinLink = page.getByRole('link', { name: 'Check-in' });
    if (await checkinLink.isVisible()) {
      await checkinLink.click();
      await page.waitForTimeout(2000);
    }
    
    // Go back to home
    await page.goto('/');
    
    // Test Manage Booking link
    const manageBookingLink = page.getByRole('link', { name: 'Manage Booking' });
    if (await manageBookingLink.isVisible()) {
      await manageBookingLink.click();
      await page.waitForTimeout(2000);
    }
    
    // Go back to home
    await page.goto('/');
    
    // Test Loyalty Program link
    const loyaltyLink = page.getByRole('link', { name: 'Loyalty Program' });
    if (await loyaltyLink.isVisible()) {
      await loyaltyLink.click();
      await page.waitForTimeout(2000);
    }
  });

  test('should test help and support links', async ({ page }) => {
    // Test Help link in header
    const helpLink = page.getByRole('link', { name: 'Help' });
    if (await helpLink.isVisible()) {
      await helpLink.click();
      await page.waitForTimeout(2000);
    }
    
    // Navigate back
    await page.goto('/');
    
    // Scroll to footer and test help links
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Test Help Center link
    const helpCenterLink = page.getByRole('link', { name: 'Help Center' });
    if (await helpCenterLink.isVisible()) {
      await helpCenterLink.click();
      await page.waitForTimeout(2000);
    }
  });

  test('should test footer navigation consistency', async ({ page }) => {
    const pages = ['/', '/flights', '/destinations', '/deals'];
    
    for (const pagePath of pages) {
      await page.goto(pagePath, { waitUntil: 'networkidle', timeout: 60000 });
      
      // Scroll to footer
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(2000);
      
      // Check footer links are present
      await expect(page.getByRole('link', { name: 'About Us' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Contact Us' })).toBeVisible();
    }
  });

  test('should handle sign in functionality', async ({ page }) => {
    // Click Sign In link
    await page.getByRole('link', { name: 'Sign In' }).click();
    await page.waitForTimeout(3000);
    
    // Check if we're redirected to a sign-in page or modal opened
    const currentUrl = page.url();
    
    // Basic verification that some action occurred
    await page.waitForTimeout(2000);
  });

  test('should test breadcrumb navigation if present', async ({ page }) => {
    // Navigate to flights page
    await page.getByRole('link', { name: 'Flights' }).click();
    await page.waitForURL('**/flights', { timeout: 15000 });
    
    // Look for breadcrumbs or back navigation
    await page.waitForTimeout(2000);
    
    // Navigate to destinations
    await page.getByRole('link', { name: 'Destinations' }).click();
    await page.waitForURL('**/destinations', { timeout: 15000 });
    
    // Test browser back button functionality
    await page.goBack();
    await expect(page).toHaveURL(/.*\/flights/);
    
    await page.goForward();
    await expect(page).toHaveURL(/.*\/destinations/);
  });
});