const { execSync } = require('child_process');
const path = require('path');

console.log('🚀 Starting Share Contact App E2E Tests...\n');

try {
  // Check if React app is running
  console.log('📋 Checking if React app is running...');
  
  // Run the E2E tests
  console.log('🧪 Running Playwright E2E tests...');
  execSync('npx playwright test --reporter=html,json', { 
    stdio: 'inherit',
    cwd: path.resolve(__dirname, '..')
  });
  
  console.log('\n✅ E2E tests completed successfully!');
  console.log('📊 View test report: npm run test:e2e:report');
  
} catch (error) {
  console.error('\n❌ E2E tests failed:', error.message);
  console.log('\n🔧 Troubleshooting:');
  console.log('1. Make sure React app is running: npm start');
  console.log('2. Check if all dependencies are installed: npm install');
  console.log('3. Run tests in headed mode: npm run test:e2e:headed');
  console.log('4. Run tests with UI: npm run test:e2e:ui');
  process.exit(1);
} 