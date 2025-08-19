// Simple frontend tests for Share Contact app
const fs = require('fs');
const path = require('path');

describe('Frontend HTML Structure Tests', () => {
  let htmlContent;

  beforeAll(() => {
    // Read the HTML file
    const htmlPath = path.join(process.cwd(), '..', 'index.html');
    htmlContent = fs.readFileSync(htmlPath, 'utf8');
  });

  describe('HTML Structure', () => {
    test('should contain all required elements', () => {
      // Video elements
      expect(htmlContent).toMatch(/id="videoPreview"/);
      expect(htmlContent).toMatch(/id="recordOverlay"/);
      expect(htmlContent).toMatch(/id="recordButton"/);
      expect(htmlContent).toMatch(/id="stopButton"/);
      
      // Input elements
      expect(htmlContent).toMatch(/id="videoLink"/);
      expect(htmlContent).toMatch(/id="phoneNumber"/);
      expect(htmlContent).toMatch(/id="emailAddress"/);
      expect(htmlContent).toMatch(/id="recipientContact"/);
      
      // Email verification elements
      expect(htmlContent).toMatch(/id="verificationEmail"/);
      expect(htmlContent).toMatch(/id="sendVerificationBtn"/);
      expect(htmlContent).toMatch(/id="verificationCode"/);
      expect(htmlContent).toMatch(/id="verifyCodeBtn"/);
      
      // Action elements
      expect(htmlContent).toMatch(/id="sendButton"/);
      expect(htmlContent).toMatch(/id="messageBox"/);
      expect(htmlContent).toMatch(/id="installBtn"/);
    });

    test('should have correct input types', () => {
      expect(htmlContent).toMatch(/type="url".*id="videoLink"/);
      expect(htmlContent).toMatch(/type="tel".*id="phoneNumber"/);
      expect(htmlContent).toMatch(/type="email".*id="emailAddress"/);
      expect(htmlContent).toMatch(/type="email".*id="verificationEmail"/);
    });

    test('should have correct placeholders', () => {
      expect(htmlContent).toMatch(/placeholder="Paste video link"/);
      expect(htmlContent).toMatch(/placeholder="Your Phone Number"/);
      expect(htmlContent).toMatch(/placeholder="Your Email Address"/);
      expect(htmlContent).toMatch(/placeholder="Recipient Phone or Email"/);
      expect(htmlContent).toMatch(/placeholder="Email to verify"/);
      expect(htmlContent).toMatch(/placeholder="Enter 6-digit code"/);
    });

    test('should have verification code maxlength', () => {
      expect(htmlContent).toMatch(/maxlength="6"/);
      expect(htmlContent).toMatch(/id="verificationCode"/);
    });
  });

  describe('JavaScript Integration', () => {
    test('should contain backend API URL', () => {
      expect(htmlContent).toMatch(/BACKEND_URL.*localhost:3001/);
    });

    test('should have email verification functionality', () => {
      expect(htmlContent).toMatch(/sendVerificationBtn.*addEventListener/);
      expect(htmlContent).toMatch(/verifyCodeBtn.*addEventListener/);
    });

    test('should have fetch API calls', () => {
      expect(htmlContent).toMatch(/fetch.*send-verification/);
    });

    test('should have input validation', () => {
      expect(htmlContent).toMatch(/includes\('@'\)/);
      expect(htmlContent).toMatch(/6-digit/);
    });
  });

  describe('CSS Classes and Styling', () => {
    test('should have Tailwind CSS', () => {
      expect(htmlContent).toMatch(/cdn\.tailwindcss\.com/);
    });

    test('should have custom CSS classes', () => {
      expect(htmlContent).toMatch(/message-box/);
      expect(htmlContent).toMatch(/btn.*btn-action/);
      expect(htmlContent).toMatch(/hidden/);
      expect(htmlContent).toMatch(/fade-out/);
    });

    test('should have responsive design classes', () => {
      expect(htmlContent).toMatch(/max-width.*500px/);
      expect(htmlContent).toMatch(/width.*100%/);
    });
  });

  describe('PWA Features', () => {
    test('should have manifest link', () => {
      expect(htmlContent).toMatch(/manifest\.json/);
    });

    test('should have PWA installation logic', () => {
      expect(htmlContent).toMatch(/beforeinstallprompt/);
      expect(htmlContent).toMatch(/appinstalled/);
      expect(htmlContent).toMatch(/deferredPrompt/);
    });
  });

  describe('Accessibility', () => {
    test('should have proper HTML structure', () => {
      expect(htmlContent).toMatch(/<!DOCTYPE html>/);
      expect(htmlContent).toMatch(/<html lang="en">/);
      expect(htmlContent).toMatch(/<head>/);
      expect(htmlContent).toMatch(/<body>/);
    });

    test('should have viewport meta tag', () => {
      expect(htmlContent).toMatch(/viewport.*width=device-width/);
    });

    test('should have proper button text', () => {
      expect(htmlContent).toMatch(/Send/);
      expect(htmlContent).toMatch(/Send Code/);
      expect(htmlContent).toMatch(/Verify/);
      expect(htmlContent).toMatch(/Install App/);
    });
  });

  describe('Error Handling', () => {
    test('should have error handling in JavaScript', () => {
      expect(htmlContent).toMatch(/catch.*error/);
      expect(htmlContent).toMatch(/console\.error/);
    });

    test('should have user feedback mechanisms', () => {
      expect(htmlContent).toMatch(/showMessage/);
      expect(htmlContent).toMatch(/messageBox/);
    });
  });
});

describe('Frontend Logic Tests', () => {
  test('should validate email format correctly', () => {
    const isValidEmail = (email) => {
      return Boolean(email) && email.includes('@') && email.length >= 3;
    };

    expect(isValidEmail('test@example.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
    expect(isValidEmail('')).toBe(false);
    expect(isValidEmail('a@b')).toBe(true);
  });

  test('should validate verification code format', () => {
    const isValidCode = (code) => {
      return Boolean(code) && /^\d{6}$/.test(code);
    };

    expect(isValidCode('123456')).toBe(true);
    expect(isValidCode('12345')).toBe(false);
    expect(isValidCode('1234567')).toBe(false);
    expect(isValidCode('12345a')).toBe(false);
    expect(isValidCode('')).toBe(false);
  });

  test('should generate 6-digit verification codes', () => {
    const generateCode = () => {
      return Math.floor(100000 + Math.random() * 900000);
    };

    const code = generateCode();
    expect(code).toBeGreaterThanOrEqual(100000);
    expect(code).toBeLessThanOrEqual(999999);
    expect(code.toString().length).toBe(6);
  });

  test('should format verification message correctly', () => {
    const formatMessage = (code) => {
      return `Your verification code is: ${code}\n\nThis code will expire in 10 minutes.`;
    };

    const message = formatMessage('123456');
    expect(message).toContain('Your verification code is:');
    expect(message).toContain('123456');
    expect(message).toContain('This code will expire in 10 minutes');
  });
}); 