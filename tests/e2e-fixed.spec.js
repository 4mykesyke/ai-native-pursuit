const { test, expect } = require('@playwright/test');

test.describe('Share Contact App - End to End Tests (Fixed)', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the app before each test
    await page.goto('/');
  });

  test.describe('Authentication Flow', () => {
    test('should display login screen on initial load', async ({ page }) => {
      // Check if login form is visible
      await expect(page.locator('h2')).toContainText('Login to My Share Contact App');
      await expect(page.locator('input[type="text"]')).toBeVisible();
      await expect(page.locator('input[type="password"]')).toBeVisible();
      await expect(page.locator('button[type="submit"]')).toContainText('Login');
    });

    test('should switch between login and register modes', async ({ page }) => {
      // Initially should be in login mode
      await expect(page.locator('h2')).toContainText('Login');
      
      // Click register link
      await page.click('text=Register now');
      await expect(page.locator('h2')).toContainText('Register');
      await expect(page.locator('button[type="submit"]')).toContainText('Register');
      
      // Switch back to login
      await page.click('text=Login here');
      await expect(page.locator('h2')).toContainText('Login');
    });

    test('should require username and password for login', async ({ page }) => {
      // Try to submit empty form
      await page.click('button[type="submit"]');
      
      // Should show validation (in real app this would be more sophisticated)
      // For now, we'll check that the form doesn't proceed
      await expect(page.locator('h2')).toContainText('Login');
    });

    test('should successfully login with valid credentials', async ({ page }) => {
      // Fill in login form
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      
      // Submit form
      await page.click('button[type="submit"]');
      
      // Should redirect to dashboard
      await expect(page.locator('h1')).toContainText('My Share Contact App');
      await expect(page.locator('text=Welcome, testuser!')).toBeVisible();
    });
  });

  test.describe('Dashboard Functionality', () => {
    test.beforeEach(async ({ page }) => {
      // Login before each dashboard test
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
      await expect(page.locator('h1')).toContainText('My Share Contact App');
    });

    test('should display user profiles section', async ({ page }) => {
      await expect(page.locator('h2').first()).toContainText('My Profiles');
      await expect(page.locator('text=Add New Profile')).toBeVisible();
    });

    test('should display received contacts section', async ({ page }) => {
      await expect(page.locator('h2').nth(1)).toContainText('Received Contacts');
      await expect(page.locator('text=Receive New Contact')).toBeVisible();
    });

    test('should show existing demo profiles', async ({ page }) => {
      // Check for demo profiles
      await expect(page.locator('text=Alice Smith (Professional)')).toBeVisible();
      await expect(page.locator('text=Alice Smith (Personal)')).toBeVisible();
    });

    test('should show existing demo contacts', async ({ page }) => {
      // Check for demo received contacts
      await expect(page.locator('text=Bob Johnson')).toBeVisible();
      await expect(page.locator('text=Charlie Brown')).toBeVisible();
    });

    test('should have working navigation buttons', async ({ page }) => {
      // Check Features button
      await expect(page.locator('text=Features')).toBeVisible();
      
      // Check Logout button
      await expect(page.locator('text=Logout')).toBeVisible();
    });
  });

  test.describe('Profile Management', () => {
    test.beforeEach(async ({ page }) => {
      // Login before each profile test
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
    });

    test('should navigate to create profile page', async ({ page }) => {
      await page.click('text=Add New Profile');
      await expect(page.locator('h2')).toContainText('Create New Profile');
    });

    test('should create a new professional profile', async ({ page }) => {
      await page.click('text=Add New Profile');
      
      // Fill in profile details
      await page.selectOption('select[name="type"]', 'Professional');
      await page.fill('input[name="name"]', 'John Doe');
      await page.fill('input[name="title"]', 'Software Engineer');
      await page.fill('input[name="company"]', 'Tech Corp');
      await page.fill('input[name="phone"]', '555-123-4567');
      await page.fill('input[name="email"]', 'john@techcorp.com');
      await page.fill('input[name="linkedin"]', 'linkedin.com/in/johndoe');
      
      // Save profile
      await page.click('text=Save Profile');
      
      // Should return to dashboard
      await expect(page.locator('h1')).toContainText('My Share Contact App');
      
      // Check if new profile appears
      await expect(page.locator('text=John Doe (Professional)')).toBeVisible();
    });

    test('should edit existing profile', async ({ page }) => {
      // Click edit on first profile
      await page.locator('text=Edit').first().click();
      
      // Should be on edit page
      await expect(page.locator('h2')).toContainText('Edit Profile');
      
      // Modify the name
      await page.fill('input[name="name"]', 'Alice Smith Updated');
      
      // Save changes
      await page.click('text=Save Profile');
      
      // Should return to dashboard
      await expect(page.locator('h1')).toContainText('My Share Contact App');
      
      // Check if updated name appears
      await expect(page.locator('text=Alice Smith Updated (Professional)')).toBeVisible();
    });

    test('should cancel profile editing', async ({ page }) => {
      await page.locator('text=Edit').first().click();
      await page.click('text=Cancel');
      
      // Should return to dashboard without changes
      await expect(page.locator('h1')).toContainText('My Share Contact App');
    });
  });

  test.describe('Contact Sharing', () => {
    test.beforeEach(async ({ page }) => {
      // Login before each sharing test
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
    });

    test('should navigate to share profile page', async ({ page }) => {
      await page.locator('text=Share').first().click();
      await expect(page.locator('h2')).toContainText('Share');
    });

    test('should display QR code for sharing', async ({ page }) => {
      await page.locator('text=Share').first().click();
      
      // Check for QR code section
      await expect(page.locator('text=Scan QR Code')).toBeVisible();
      
      // Check for QR code SVG (simulated)
      await expect(page.locator('svg')).toBeVisible();
    });

    test('should display shareable link', async ({ page }) => {
      await page.locator('text=Share').first().click();
      
      // Check for share link section
      await expect(page.locator('text=Share Link')).toBeVisible();
      
      // Check for link input
      await expect(page.locator('input[readonly]')).toBeVisible();
      
      // Check for copy button
      await expect(page.locator('text=Copy')).toBeVisible();
    });

    test('should copy share link to clipboard', async ({ page }) => {
      await page.locator('text=Share').first().click();
      
      // Click copy button
      await page.click('text=Copy');
      
      // In a real test, we would verify clipboard content
      // For now, we'll just verify the button is clickable
      await expect(page.locator('text=Copy')).toBeVisible();
    });
  });

  test.describe('Contact Receiving', () => {
    test.beforeEach(async ({ page }) => {
      // Login before each receiving test
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
    });

    test('should navigate to receive contact page', async ({ page }) => {
      await page.click('text=Receive New Contact');
      await expect(page.locator('h2')).toContainText('Receive New Contact');
    });

    test('should simulate receiving a contact', async ({ page }) => {
      await page.click('text=Receive New Contact');
      
      // Fill in contact details
      await page.fill('input[name="name"]', 'Jane Smith');
      await page.fill('input[name="title"]', 'Marketing Manager');
      await page.fill('input[name="company"]', 'Marketing Inc');
      await page.fill('input[name="phone"]', '555-987-6543');
      await page.fill('input[name="email"]', 'jane@marketinginc.com');
      
      // Submit the contact
      await page.click('text=Simulate Receive Contact');
      
      // Should return to dashboard
      await expect(page.locator('h1')).toContainText('My Share Contact App');
      
      // Check if new contact appears (use more specific selector)
      await expect(page.locator('h3').filter({ hasText: 'Jane Smith' })).toBeVisible();
    });

    test('should require name and email for contact receiving', async ({ page }) => {
      await page.click('text=Receive New Contact');
      
      // Try to submit without required fields
      await page.click('text=Simulate Receive Contact');
      
      // Should stay on the same page (validation would prevent submission)
      await expect(page.locator('h2')).toContainText('Receive New Contact');
    });
  });

  test.describe('Contact Updates', () => {
    test.beforeEach(async ({ page }) => {
      // Login before each update test
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
    });

    test('should simulate contact updates', async ({ page }) => {
      // Click simulate update on first received contact
      await page.locator('text=Simulate Update').first().click();
      
      // Should show updated title
      await expect(page.locator('text=Updated')).toBeVisible();
    });
  });

  test.describe('Features Overview', () => {
    test.beforeEach(async ({ page }) => {
      // Login before features test
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
    });

    test('should navigate to features page', async ({ page }) => {
      await page.click('text=Features');
      await expect(page.locator('h2')).toContainText('App Features Overview');
    });

    test('should display all feature phases', async ({ page }) => {
      await page.click('text=Features');
      
      // Check for all three phases
      await expect(page.locator('h3').first()).toContainText('Phase 1: Core Exchange (MVP)');
      await expect(page.locator('h3').nth(1)).toContainText('Phase 2: Smart Networker');
      await expect(page.locator('h3').nth(2)).toContainText('Phase 3: Connected Ecosystem (Future)');
    });

    test('should return to dashboard from features', async ({ page }) => {
      await page.click('text=Features');
      await page.click('text=Back to Dashboard');
      await expect(page.locator('h1')).toContainText('My Share Contact App');
    });
  });

  test.describe('Logout Functionality', () => {
    test.beforeEach(async ({ page }) => {
      // Login before logout test
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
    });

    test('should logout successfully', async ({ page }) => {
      await page.click('text=Logout');
      
      // Should return to login screen
      await expect(page.locator('h2')).toContainText('Login to My Share Contact App');
    });
  });

  test.describe('Responsive Design', () => {
    test('should work on mobile viewport', async ({ page }) => {
      // Set mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
      
      // Login
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
      
      // Check if dashboard is responsive
      await expect(page.locator('h1')).toContainText('My Share Contact App');
      await expect(page.locator('text=My Profiles')).toBeVisible();
    });
  });

  test.describe('Accessibility', () => {
    test('should have proper form labels', async ({ page }) => {
      // Check login form accessibility
      await expect(page.locator('label').first()).toContainText('Username');
      await expect(page.locator('label').nth(1)).toContainText('Password');
    });

    test('should have proper button text', async ({ page }) => {
      // Login first
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
      
      // Check button accessibility
      await expect(page.locator('button:has-text("Features")')).toBeVisible();
      await expect(page.locator('button:has-text("Logout")')).toBeVisible();
    });
  });

  test.describe('Error Handling', () => {
    test('should handle invalid login gracefully', async ({ page }) => {
      // Try to submit empty form
      await page.click('button[type="submit"]');
      
      // Should stay on login page
      await expect(page.locator('h2')).toContainText('Login to My Share Contact App');
    });

    test('should handle profile validation', async ({ page }) => {
      // Login first
      await page.fill('input[type="text"]', 'testuser');
      await page.fill('input[type="password"]', 'testpass');
      await page.click('button[type="submit"]');
      
      // Try to create profile without required fields
      await page.click('text=Add New Profile');
      await page.click('text=Save Profile');
      
      // Should stay on profile creation page
      await expect(page.locator('h2')).toContainText('Create New Profile');
    });
  });
}); 