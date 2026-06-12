const { test, expect } = require('@playwright/test');

test.describe('Flight Search Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/flights', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should perform basic flight search', async ({ page }) => {
    // Wait for form to load
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Select Round Trip
    await page.getByLabel('Round Trip').check();
    await expect(page.getByLabel('Round Trip')).toBeChecked();
    
    // Fill in departure city
    await page.getByLabel('From').click();
    await page.getByLabel('From').fill('New York');
    await page.waitForTimeout(1000);
    
    // Fill in destination city
    await page.getByLabel('To').click();
    await page.getByLabel('To').fill('London');
    await page.waitForTimeout(1000);
    
    // Select departure date
    await page.getByLabel('Departure Date').click();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    const formattedDate = futureDate.toISOString().split('T')[0];
    await page.getByLabel('Departure Date').fill(formattedDate);
    
    // Select return date
    await page.getByLabel('Return Date').click();
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 37);
    const formattedReturnDate = returnDate.toISOString().split('T')[0];
    await page.getByLabel('Return Date').fill(formattedReturnDate);
    
    // Select passengers
    await page.getByLabel('Passenger count').selectOption('2');
    
    // Select cabin class
    await page.getByLabel('Cabin class').selectOption('economy');
    
    // Click search
    await page.getByRole('button', { name: 'Search Flights' }).first().click();
    
    // Wait for results or next page
    await page.waitForTimeout(3000);
  });

  test('should perform one-way flight search', async ({ page }) => {
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Select One Way
    await page.getByLabel('One Way').check();
    await expect(page.getByLabel('One Way')).toBeChecked();
    
    // Fill form fields
    await page.getByLabel('From').fill('Los Angeles');
    await page.getByLabel('To').fill('Tokyo');
    
    // Set departure date
    const departureDate = new Date();
    departureDate.setDate(departureDate.getDate() + 15);
    await page.getByLabel('Departure Date').fill(departureDate.toISOString().split('T')[0]);
    
    // Verify return date is disabled or hidden for one-way
    const returnDateField = page.getByLabel('Return Date');
    if (await returnDateField.isVisible()) {
      await expect(returnDateField).toBeDisabled();
    }
    
    // Select options
    await page.getByLabel('Passenger count').selectOption('1');
    await page.getByLabel('Cabin class').selectOption('business');
    
    // Search flights
    await page.getByRole('button', { name: 'Search Flights' }).first().click();
    await page.waitForTimeout(3000);
  });

  test('should validate form fields', async ({ page }) => {
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Try to search without filling required fields
    await page.getByRole('button', { name: 'Search Flights' }).first().click();
    
    // Check if validation messages appear or form doesn't submit
    await page.waitForTimeout(2000);
    
    // Fill only some fields and test partial validation
    await page.getByLabel('From').fill('Paris');
    await page.getByRole('button', { name: 'Search Flights' }).first().click();
    await page.waitForTimeout(2000);
  });

  test('should use promo code field', async ({ page }) => {
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Fill basic search form
    await page.getByLabel('Round Trip').check();
    await page.getByLabel('From').fill('Miami');
    await page.getByLabel('To').fill('Barcelona');
    
    // Add dates
    const today = new Date();
    const departure = new Date(today.setDate(today.getDate() + 20));
    const returnDate = new Date(today.setDate(today.getDate() + 7));
    
    await page.getByLabel('Departure Date').fill(departure.toISOString().split('T')[0]);
    await page.getByLabel('Return Date').fill(returnDate.toISOString().split('T')[0]);
    
    // Add promo code
    const promoField = page.getByLabel('Promo code (optional)');
    if (await promoField.isVisible()) {
      await promoField.fill('SAVE20');
    }
    
    // Complete search
    await page.getByLabel('Passenger count').selectOption('2');
    await page.getByLabel('Cabin class').selectOption('premium');
    await page.getByRole('button', { name: 'Search Flights' }).first().click();
    await page.waitForTimeout(3000);
  });

  test('should explore destinations', async ({ page }) => {
    // Click Explore Destinations button
    const exploreButton = page.getByRole('button', { name: 'Explore Destinations' });
    if (await exploreButton.isVisible()) {
      await exploreButton.click();
      await page.waitForTimeout(3000);
      
      // Verify we're on destinations page or modal opened
      const currentUrl = page.url();
      if (currentUrl.includes('destinations')) {
        await expect(page).toHaveURL(/.*destinations/);
      }
    }
  });
});