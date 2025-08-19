// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Share Contact App', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the app
    await page.goto('/');
  });

  test('should load the main page with all elements', async ({ page }) => {
    // Check if the page loads correctly
    await expect(page).toHaveTitle(/Share Contact/);
    
    // Check for main elements
    await expect(page.locator('h1')).toContainText('Share Contact');
    await expect(page.locator('#videoPreview')).toBeVisible();
    await expect(page.locator('#recordButton')).toBeVisible();
    await expect(page.locator('#sendButton')).toBeVisible();
    
    // Check for input fields
    await expect(page.locator('#videoLink')).toBeVisible();
    await expect(page.locator('#phoneNumber')).toBeVisible();
    await expect(page.locator('#emailAddress')).toBeVisible();
    await expect(page.locator('#recipientContact')).toBeVisible();
    
    // Check for email verification section
    await expect(page.locator('#verificationEmail')).toBeVisible();
    await expect(page.locator('#sendVerificationBtn')).toBeVisible();
    await expect(page.locator('#verificationCode')).toBeVisible();
    await expect(page.locator('#verifyCodeBtn')).toBeVisible();
  });

  test('should handle video link input', async ({ page }) => {
    const videoLink = 'https://example.com/test-video.mp4';
    
    // Enter a video link
    await page.fill('#videoLink', videoLink);
    
    // Check if the value is set
    await expect(page.locator('#videoLink')).toHaveValue(videoLink);
    
    // The record overlay should still be visible initially
    await expect(page.locator('#recordOverlay')).toBeVisible();
  });

  test('should handle contact information input', async ({ page }) => {
    const phoneNumber = '+1234567890';
    const emailAddress = 'test@example.com';
    const recipientContact = 'recipient@example.com';
    
    // Fill in contact information
    await page.fill('#phoneNumber', phoneNumber);
    await page.fill('#emailAddress', emailAddress);
    await page.fill('#recipientContact', recipientContact);
    
    // Verify the values are set
    await expect(page.locator('#phoneNumber')).toHaveValue(phoneNumber);
    await expect(page.locator('#emailAddress')).toHaveValue(emailAddress);
    await expect(page.locator('#recipientContact')).toHaveValue(recipientContact);
  });

  test('should handle email verification flow', async ({ page }) => {
    const testEmail = 'test@example.com';
    
    // Fill in email for verification
    await page.fill('#verificationEmail', testEmail);
    
    // Click send verification button
    await page.click('#sendVerificationBtn');
    
    // Wait for the button to show loading state
    await expect(page.locator('#sendVerificationBtn')).toHaveText('Sending...');
    
    // Wait for the API call to complete (mock response)
    await page.waitForTimeout(2000);
    
    // Button should be back to normal state
    await expect(page.locator('#sendVerificationBtn')).toContainText('Send Code');
    
    // Check if verification code input is focused
    await expect(page.locator('#verificationCode')).toBeFocused();
  });

  test('should validate email format', async ({ page }) => {
    const invalidEmail = 'invalid-email';
    
    // Fill in invalid email
    await page.fill('#verificationEmail', invalidEmail);
    
    // Click send verification button
    await page.click('#sendVerificationBtn');
    
    // Should show error message
    await expect(page.locator('#messageBox')).toBeVisible();
    await expect(page.locator('#messageBox')).toContainText('valid email address');
  });

  test('should handle verification code input', async ({ page }) => {
    const validCode = '123456';
    const invalidCode = '12345';
    
    // Test valid 6-digit code
    await page.fill('#verificationCode', validCode);
    await expect(page.locator('#verificationCode')).toHaveValue(validCode);
    
    // Test invalid code
    await page.fill('#verificationCode', invalidCode);
    await page.click('#verifyCodeBtn');
    
    // Should show error message for invalid code
    await expect(page.locator('#messageBox')).toBeVisible();
    await expect(page.locator('#messageBox')).toContainText('6-digit');
  });

  test('should handle Enter key on email input', async ({ page }) => {
    const testEmail = 'test@example.com';
    
    // Fill in email and press Enter
    await page.fill('#verificationEmail', testEmail);
    await page.press('#verificationEmail', 'Enter');
    
    // Should trigger the send verification process
    await expect(page.locator('#sendVerificationBtn')).toHaveText('Sending...');
  });

  test('should handle Enter key on verification code input', async ({ page }) => {
    const validCode = '123456';
    
    // Fill in code and press Enter
    await page.fill('#verificationCode', validCode);
    await page.press('#verificationCode', 'Enter');
    
    // Should trigger the verification process
    await expect(page.locator('#verifyCodeBtn')).toHaveText('Verifying...');
  });

  test('should show and hide message box', async ({ page }) => {
    // Initially message box should be hidden
    await expect(page.locator('#messageBox')).toHaveClass(/hidden/);
    
    // Trigger an action that shows a message (e.g., invalid email)
    await page.fill('#verificationEmail', 'invalid');
    await page.click('#sendVerificationBtn');
    
    // Message box should be visible
    await expect(page.locator('#messageBox')).toBeVisible();
    await expect(page.locator('#messageBox')).not.toHaveClass(/hidden/);
    
    // Wait for message to auto-hide (5 seconds)
    await page.waitForTimeout(6000);
    
    // Message box should be hidden again
    await expect(page.locator('#messageBox')).toHaveClass(/hidden/);
  });

  test('should handle button states during operations', async ({ page }) => {
    const testEmail = 'test@example.com';
    
    // Initially button should be enabled
    await expect(page.locator('#sendVerificationBtn')).toBeEnabled();
    
    // Fill email and click button
    await page.fill('#verificationEmail', testEmail);
    await page.click('#sendVerificationBtn');
    
    // Button should be disabled during operation
    await expect(page.locator('#sendVerificationBtn')).toBeDisabled();
    await expect(page.locator('#sendVerificationBtn')).toHaveText('Sending...');
    
    // Wait for operation to complete
    await page.waitForTimeout(2000);
    
    // Button should be enabled again
    await expect(page.locator('#sendVerificationBtn')).toBeEnabled();
    await expect(page.locator('#sendVerificationBtn')).toContainText('Send Code');
  });

  test('should handle form validation', async ({ page }) => {
    // Try to send verification without email
    await page.click('#sendVerificationBtn');
    
    // Should show error message
    await expect(page.locator('#messageBox')).toBeVisible();
    await expect(page.locator('#messageBox')).toContainText('email address');
    
    // Try to verify without code
    await page.click('#verifyCodeBtn');
    
    // Should show error message
    await expect(page.locator('#messageBox')).toBeVisible();
    await expect(page.locator('#messageBox')).toContainText('verification code');
  });

  test('should handle PWA installation button', async ({ page }) => {
    // PWA install button should be hidden initially
    await expect(page.locator('#installBtn')).toHaveCSS('display', 'none');
    
    // The button should exist but be hidden
    await expect(page.locator('#installBtn')).toBeAttached();
  });

  test('should have proper accessibility attributes', async ({ page }) => {
    // Check for proper input types
    await expect(page.locator('#videoLink')).toHaveAttribute('type', 'url');
    await expect(page.locator('#phoneNumber')).toHaveAttribute('type', 'tel');
    await expect(page.locator('#emailAddress')).toHaveAttribute('type', 'email');
    await expect(page.locator('#verificationEmail')).toHaveAttribute('type', 'email');
    
    // Check for maxlength on verification code
    await expect(page.locator('#verificationCode')).toHaveAttribute('maxlength', '6');
    
    // Check for proper placeholders
    await expect(page.locator('#videoLink')).toHaveAttribute('placeholder', 'Paste video link');
    await expect(page.locator('#phoneNumber')).toHaveAttribute('placeholder', 'Your Phone Number');
    await expect(page.locator('#emailAddress')).toHaveAttribute('placeholder', 'Your Email Address');
    await expect(page.locator('#verificationEmail')).toHaveAttribute('placeholder', 'Email to verify');
    await expect(page.locator('#verificationCode')).toHaveAttribute('placeholder', 'Enter 6-digit code');
  });

  test('should handle responsive design', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // All elements should still be visible and functional
    await expect(page.locator('#videoPreview')).toBeVisible();
    await expect(page.locator('#recordButton')).toBeVisible();
    await expect(page.locator('#sendButton')).toBeVisible();
    await expect(page.locator('#verificationEmail')).toBeVisible();
    
    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    
    // All elements should still be visible
    await expect(page.locator('#videoPreview')).toBeVisible();
    await expect(page.locator('#recordButton')).toBeVisible();
    await expect(page.locator('#sendButton')).toBeVisible();
    
    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // All elements should still be visible
    await expect(page.locator('#videoPreview')).toBeVisible();
    await expect(page.locator('#recordButton')).toBeVisible();
    await expect(page.locator('#sendButton')).toBeVisible();
  });

  test('should handle error scenarios gracefully', async ({ page }) => {
    // Test with empty email
    await page.click('#sendVerificationBtn');
    await expect(page.locator('#messageBox')).toContainText('email address');
    
    // Test with invalid email format
    await page.fill('#verificationEmail', 'not-an-email');
    await page.click('#sendVerificationBtn');
    await expect(page.locator('#messageBox')).toContainText('valid email address');
    
    // Test with short verification code
    await page.fill('#verificationCode', '123');
    await page.click('#verifyCodeBtn');
    await expect(page.locator('#messageBox')).toContainText('6-digit');
  });

  test('should maintain state during interactions', async ({ page }) => {
    const testEmail = 'test@example.com';
    const testCode = '123456';
    
    // Fill in email and code
    await page.fill('#verificationEmail', testEmail);
    await page.fill('#verificationCode', testCode);
    
    // Navigate away and back (simulate page refresh)
    await page.reload();
    
    // Values should be cleared (as expected for a fresh page)
    await expect(page.locator('#verificationEmail')).toHaveValue('');
    await expect(page.locator('#verificationCode')).toHaveValue('');
  });
}); 