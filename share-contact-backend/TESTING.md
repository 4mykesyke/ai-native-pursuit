# 🧪 Testing Guide - Share Contact App

This document provides a comprehensive guide to testing the Share Contact application, including unit tests, integration tests, and end-to-end tests.

## 📋 Test Overview

### Test Types
- **Unit Tests**: Jest-based tests for individual functions and components
- **Integration Tests**: API endpoint testing and frontend-backend communication
- **End-to-End Tests**: Playwright-based browser automation tests
- **Performance Tests**: Load testing and response time validation

### Test Coverage
- **Backend**: 27 unit tests covering API endpoints, email service, and validation
- **Frontend**: 22 tests covering UI elements, user interactions, and accessibility
- **E2E**: 15+ scenarios across multiple browsers and devices
- **API**: 12 integration tests for backend endpoints

## 🚀 Quick Start

### Prerequisites
```bash
# Install Node.js dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Running Tests

#### Unit Tests (Jest)
```bash
# Run all unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

#### End-to-End Tests (Playwright)
```bash
# Run all E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Run E2E tests in headed mode (visible browser)
npm run test:e2e:headed

# Run E2E tests in debug mode
npm run test:e2e:debug
```

#### All Tests
```bash
# Run unit tests + E2E tests
npm run test:all

# Run tests for CI environment
npm run test:ci
```

## 📁 Test Structure

```
share-contact-backend/
├── simple.test.js              # Backend unit tests
├── frontend-simple.test.js     # Frontend structure tests
├── e2e/
│   ├── app.spec.js            # E2E app functionality tests
│   └── api.spec.js            # API integration tests
├── playwright.config.js       # Playwright configuration
└── jest.config.js             # Jest configuration
```

## 🧪 Test Categories

### 1. Backend Unit Tests (`simple.test.js`)

**API Endpoints:**
- `GET /test` - Health check endpoint
- `POST /send-verification` - Email verification
- `POST /send-email` - Email sending

**Email Service:**
- Mock email service functionality
- Verification code generation
- Error handling

**Validation:**
- Email format validation
- Verification code format validation
- Input sanitization

### 2. Frontend Structure Tests (`frontend-simple.test.js`)

**HTML Structure:**
- Required DOM elements presence
- Input types and attributes
- Accessibility features

**JavaScript Integration:**
- Backend API integration
- Event handlers
- Form validation

**CSS & Styling:**
- Tailwind CSS integration
- Responsive design classes
- Custom styling

### 3. End-to-End Tests (`e2e/app.spec.js`)

**User Interactions:**
- Page loading and navigation
- Form input and validation
- Button interactions
- Error handling

**Email Verification Flow:**
- Email input and validation
- Verification code sending
- Code input and verification
- Success/error states

**Responsive Design:**
- Mobile viewport testing
- Tablet viewport testing
- Desktop viewport testing

**Accessibility:**
- Input attributes
- Button labels
- HTML structure

### 4. API Integration Tests (`e2e/api.spec.js`)

**Backend Health:**
- Server status checks
- CORS headers
- Response formats

**Email Verification:**
- Successful verification requests
- Error handling
- Concurrent requests
- Edge cases

**Performance:**
- Response times
- Load handling
- Error recovery

## 🔧 Configuration

### Jest Configuration
```javascript
// jest.config.js
export default {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.js', '**/?(*.)+(spec|test).js'],
  collectCoverageFrom: [
    'server.js',
    '../index.html',
    '!**/node_modules/**',
    '!**/coverage/**'
  ]
};
```

### Playwright Configuration
```javascript
// playwright.config.js
module.exports = defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  use: {
    baseURL: 'http://localhost:8000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
  ],
  webServer: [
    {
      command: 'cd .. && python3 -m http.server 8000',
      url: 'http://localhost:8000',
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'npm start',
      url: 'http://localhost:3001/test',
      reuseExistingServer: !process.env.CI,
    }
  ],
});
```

## 🚀 Continuous Integration

### GitHub Actions Workflow

The project includes comprehensive CI/CD pipelines:

1. **Frontend Tests**: HTML validation, PWA manifest checks
2. **Backend Tests**: Unit tests, E2E tests
3. **Security Audit**: Dependency vulnerability checks
4. **Quality Checks**: Code formatting, linting
5. **Deployment**: Automatic deployment to GitHub Pages

### CI Triggers
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop` branches

### CI Jobs
- **Unit & Integration Tests**: Jest tests with coverage
- **End-to-End Tests**: Playwright tests across browsers
- **Security Audit**: npm audit and dependency checks
- **Code Quality**: Prettier and ESLint checks
- **Performance Tests**: API response time testing
- **Deployment**: GitHub Pages deployment

## 📊 Test Reports

### Coverage Reports
```bash
# Generate coverage report
npm run test:coverage

# View coverage in browser
open coverage/lcov-report/index.html
```

### Playwright Reports
```bash
# Generate HTML report
npm run test:e2e

# View report in browser
npm run playwright:report
```

### CI Artifacts
- Test results uploaded as GitHub Actions artifacts
- Coverage reports sent to Codecov
- Performance metrics stored for analysis

## 🐛 Debugging Tests

### Jest Debugging
```bash
# Run specific test file
npm test -- simple.test.js

# Run tests with verbose output
npm test -- --verbose

# Run tests in debug mode
node --inspect-brk node_modules/.bin/jest --runInBand
```

### Playwright Debugging
```bash
# Run tests in debug mode
npm run test:e2e:debug

# Run specific test
npx playwright test app.spec.js --debug

# Run tests with UI
npm run test:e2e:ui
```

### Browser Debugging
```bash
# Run tests in headed mode
npm run test:e2e:headed

# Run tests with slow motion
npx playwright test --headed --timeout=0
```

## 📈 Performance Testing

### API Performance
```bash
# Test API response times
curl -w "@curl-format.txt" -o /dev/null -s "http://localhost:3001/test"
```

### Load Testing
```bash
# Run concurrent API requests
for i in {1..10}; do
  curl -X POST http://localhost:3001/send-verification \
    -H "Content-Type: application/json" \
    -d '{"to":"test@example.com"}' &
done
wait
```

## 🔒 Security Testing

### Dependency Audit
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Check outdated packages
npm outdated
```

### Input Validation
- Email format validation
- SQL injection prevention
- XSS protection
- CSRF protection

## 📱 Mobile Testing

### Responsive Design
- Mobile viewport testing (375x667)
- Tablet viewport testing (768x1024)
- Desktop viewport testing (1920x1080)

### Touch Interactions
- Tap events
- Swipe gestures
- Form input on mobile
- PWA installation

## 🎯 Best Practices

### Writing Tests
1. **Arrange-Act-Assert**: Structure tests clearly
2. **Descriptive Names**: Use clear test names
3. **Isolation**: Each test should be independent
4. **Coverage**: Aim for high test coverage
5. **Maintainability**: Keep tests simple and readable

### Test Data
- Use realistic test data
- Avoid hardcoded values
- Use factories for complex objects
- Clean up test data after tests

### Error Handling
- Test both success and failure scenarios
- Verify error messages
- Test edge cases
- Handle async operations properly

## 🚨 Troubleshooting

### Common Issues

**Tests failing in CI but passing locally:**
- Check environment differences
- Verify dependency versions
- Check for race conditions

**Playwright tests timing out:**
- Increase timeout values
- Check server startup time
- Verify network connectivity

**Coverage reports not generating:**
- Check Jest configuration
- Verify file paths
- Check for ignored files

### Getting Help
1. Check test logs for error messages
2. Run tests in debug mode
3. Review CI/CD pipeline logs
4. Check GitHub Actions artifacts

## 📚 Additional Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Testing Best Practices](https://testing-library.com/docs/guiding-principles)

---

**Happy Testing! 🎉** 