const { test, expect } = require('@playwright/test');

test.describe('Share Contact App - Smoke Tests', () => {
  
  test('should load the app and show login screen', async ({ page }) => {
    await page.goto('/');
    
    // Check if login form is visible
    await expect(page.locator('h2')).toContainText('Login to My Share Contact App');
    await expect(page.locator('input[type="text"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toContainText('Login');
  });

  test('should login and show dashboard', async ({ page }) => {
    await page.goto('/');
    
    // Login
    await page.fill('input[type="text"]', 'testuser');
    await page.fill('input[type="password"]', 'testpass');
    await page.click('button[type="submit"]');
    
    // Check dashboard
    await expect(page.locator('h1')).toContainText('My Share Contact App');
    await expect(page.locator('text=Welcome, testuser!')).toBeVisible();
  });

  test('should show profiles and contacts sections', async ({ page }) => {
    await page.goto('/');
    
    // Login
    await page.fill('input[type="text"]', 'testuser');
    await page.fill('input[type="password"]', 'testpass');
    await page.click('button[type="submit"]');
    
    // Check sections
    await expect(page.locator('h2').first()).toContainText('My Profiles');
    await expect(page.locator('h2').nth(1)).toContainText('Received Contacts');
  });

  test('should navigate to create profile', async ({ page }) => {
    await page.goto('/');
    
    // Login
    await page.fill('input[type="text"]', 'testuser');
    await page.fill('input[type="password"]', 'testpass');
    await page.click('button[type="submit"]');
    
    // Navigate to create profile
    await page.click('text=Add New Profile');
    await expect(page.locator('h2')).toContainText('Create New Profile');
  });

  test('should logout successfully', async ({ page }) => {
    await page.goto('/');
    
    // Login
    await page.fill('input[type="text"]', 'testuser');
    await page.fill('input[type="password"]', 'testpass');
    await page.click('button[type="submit"]');
    
    // Logout
    await page.click('text=Logout');
    await expect(page.locator('h2')).toContainText('Login to My Share Contact App');
  });
}); 