# Airline Booking Website - Playwright Automation

This project contains automated tests for the airline booking website using Playwright.

## Overview

The test suite covers the main functionality of the airline booking website including:
- Homepage functionality
- Flight search and booking flow
- Destinations page
- Deals and promotions
- Site navigation

## Project Structure

```
├── package.json              # Project dependencies and scripts
├── playwright.config.js      # Playwright configuration
├── tests/                    # Test files
│   ├── homepage.spec.js      # Homepage tests
│   ├── flight-search.spec.js # Flight search functionality
│   ├── destinations.spec.js  # Destinations page tests
│   ├── deals.spec.js         # Deals page tests
│   └── navigation.spec.js    # Site navigation tests
└── README.md                 # This file
```

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npm run install:browsers
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (with browser UI)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with UI mode
```bash
npm run test:ui
```

### Run specific test file
```bash
npx playwright test tests/homepage.spec.js
```

### Run tests in specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Reports

After running tests, view the HTML report:
```bash
npm run report
```

## Test Configuration

### Timeouts
- Global test timeout: 120 seconds
- Action timeout: 30 seconds
- Navigation timeout: 60 seconds
- Expect timeout: 15 seconds

### Browsers
Tests run on:
- Chromium (Desktop)
- Firefox (Desktop)
- WebKit/Safari (Desktop)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

### Base URL
The tests are configured to run against:
`http://xperion1.centralindia.cloudapp.azure.com:3002`

## Test Features

### Best Practices Implemented
- **Element Visibility Checks**: All interactions verify element visibility first
- **Increased Timeouts**: Custom timeouts for slow-loading elements
- **Verified Selectors**: Multiple selector strategies for reliability
- **Explicit Waits**: Strategic waits for dynamic content

### Test Coverage

#### Homepage Tests (`homepage.spec.js`)
- Page loading verification
- Flight search form validation
- Navigation functionality
- Footer links verification
- App download buttons

#### Flight Search Tests (`flight-search.spec.js`)
- Round trip flight search
- One-way flight search
- Form validation
- Promo code usage
- Destination exploration

#### Destinations Tests (`destinations.spec.js`)
- Destinations page loading
- Search form on destinations page
- Cross-page navigation
- Footer verification

#### Deals Tests (`deals.spec.js`)
- Deals page functionality
- Deal-specific content
- Mobile app promotion
- Footer consistency

#### Navigation Tests (`navigation.spec.js`)
- Complete site navigation flow
- Header consistency across pages
- Footer consistency
- Sign-in functionality
- Breadcrumb navigation

## Troubleshooting

### Common Issues

1. **Tests timing out**
   - Check if the website is accessible
   - Increase timeout values in playwright.config.js

2. **Element not found errors**
   - Verify the website structure hasn't changed
   - Update selectors in test files

3. **Network issues**
   - Ensure stable internet connection
   - Check if the test server is running

### Debug Mode
Run tests in debug mode to step through test execution:
```bash
npm run test:debug
```

### Screenshots and Videos
Failed tests automatically capture:
- Screenshots
- Videos (on failure)
- Traces (on retry)

Find these in `test-results/` directory.

## Contributing

1. Add new test files to the `tests/` directory
2. Follow the existing naming convention: `feature-name.spec.js`
3. Use the established patterns for waits, assertions, and selectors
4. Update this README if adding new test categories

## Environment Variables

Optional environment variables:
- `CI=true` - Enables CI-specific settings (retries, workers)
- `HEADED=true` - Run tests in headed mode

## Contact

For questions about this test suite, please contact the Test Automation Team.
