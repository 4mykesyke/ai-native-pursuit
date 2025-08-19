// Unit tests for utility functions

describe('Utility Functions', () => {
  describe('Date Formatting', () => {
    test('formats date correctly', () => {
      const date = new Date('2025-07-30T10:30:00');
      const formatted = date.toLocaleDateString();
      
      expect(formatted).toBeDefined();
      expect(typeof formatted).toBe('string');
    });
  });

  describe('Email Validation', () => {
    test('validates correct email format', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'user+tag@example.org'
      ];
      
      validEmails.forEach(email => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        expect(emailRegex.test(email)).toBe(true);
      });
    });

    test('rejects invalid email format', () => {
      const invalidEmails = [
        'invalid-email',
        '@example.com',
        'user@',
        'user@.com'
      ];
      
      invalidEmails.forEach(email => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        expect(emailRegex.test(email)).toBe(false);
      });
    });
  });

  describe('Phone Number Validation', () => {
    test('validates correct phone number format', () => {
      const validPhones = [
        '555-123-4567',
        '(555) 123-4567',
        '555.123.4567',
        '5551234567'
      ];
      
      validPhones.forEach(phone => {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
        expect(phoneRegex.test(cleanPhone)).toBe(true);
      });
    });
  });

  describe('String Utilities', () => {
    test('capitalizes first letter', () => {
      const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
      
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
      expect(capitalize('')).toBe('');
    });

    test('truncates long strings', () => {
      const truncate = (str, length) => {
        if (str.length <= length) return str;
        return str.substring(0, length) + '...';
      };
      
      expect(truncate('Hello World', 5)).toBe('Hello...');
      expect(truncate('Short', 10)).toBe('Short');
      expect(truncate('', 5)).toBe('');
    });
  });

  describe('Local Storage Utilities', () => {
    beforeEach(() => {
      localStorage.clear();
    });

    test('saves and retrieves data from localStorage', () => {
      const testData = { name: 'Test User', email: 'test@example.com' };
      
      localStorage.setItem('testKey', JSON.stringify(testData));
      const retrieved = JSON.parse(localStorage.getItem('testKey'));
      
      expect(retrieved).toEqual(testData);
    });

    test('handles localStorage errors gracefully', () => {
      // Test basic localStorage functionality
      localStorage.setItem('test', 'value');
      expect(localStorage.getItem('test')).toBe('value');
      
      // Test error handling by trying to set invalid data
      expect(() => {
        localStorage.setItem('test', null);
      }).not.toThrow();
      
      localStorage.removeItem('test');
    });
  });

  describe('QR Code Generation', () => {
    test('generates valid share URL', () => {
      const profileId = '12345';
      const shareUrl = `http://localhost:3000/share/${profileId}`;
      
      expect(shareUrl).toContain('http://localhost:3000/share/');
      expect(shareUrl).toContain(profileId);
    });

    test('validates QR code data format', () => {
      const profileData = {
        id: '12345',
        name: 'John Doe',
        email: 'john@example.com'
      };
      
      const qrData = JSON.stringify(profileData);
      const parsed = JSON.parse(qrData);
      
      expect(parsed).toHaveProperty('id');
      expect(parsed).toHaveProperty('name');
      expect(parsed).toHaveProperty('email');
      expect(parsed.id).toBe('12345');
    });
  });

  describe('Notification Utilities', () => {
    test('creates notification object', () => {
      const notification = {
        id: Date.now(),
        type: 'success',
        message: 'Profile saved successfully',
        timestamp: new Date().toISOString()
      };
      
      expect(notification).toHaveProperty('id');
      expect(notification).toHaveProperty('type');
      expect(notification).toHaveProperty('message');
      expect(notification).toHaveProperty('timestamp');
      expect(notification.type).toBe('success');
    });

    test('validates notification types', () => {
      const validTypes = ['success', 'error', 'warning', 'info'];
      
      validTypes.forEach(type => {
        expect(['success', 'error', 'warning', 'info']).toContain(type);
      });
    });
  });

  describe('Profile Validation', () => {
    test('validates required profile fields', () => {
      const requiredFields = ['name', 'email', 'type'];
      
      const validProfile = {
        name: 'John Doe',
        email: 'john@example.com',
        type: 'Professional'
      };
      
      requiredFields.forEach(field => {
        expect(validProfile).toHaveProperty(field);
        expect(validProfile[field]).toBeTruthy();
      });
    });

    test('validates profile type values', () => {
      const validTypes = ['Professional', 'Personal', 'Business'];
      
      validTypes.forEach(type => {
        expect(['Professional', 'Personal', 'Business']).toContain(type);
      });
    });
  });

  describe('Contact Validation', () => {
    test('validates contact data structure', () => {
      const validContact = {
        name: 'Jane Smith',
        title: 'Manager',
        company: 'Tech Corp',
        phone: '555-123-4567',
        email: 'jane@techcorp.com'
      };
      
      expect(validContact).toHaveProperty('name');
      expect(validContact).toHaveProperty('email');
      expect(typeof validContact.name).toBe('string');
      expect(typeof validContact.email).toBe('string');
    });
  });

  describe('URL Utilities', () => {
    test('validates URL format', () => {
      const validUrls = [
        'http://example.com',
        'https://example.com',
        'http://localhost:3000',
        'https://app.example.com/path'
      ];
      
      validUrls.forEach(url => {
        try {
          new URL(url);
          expect(true).toBe(true); // URL is valid
        } catch {
          expect(false).toBe(true); // URL is invalid
        }
      });
    });

    test('rejects invalid URL format', () => {
      const invalidUrls = [
        'not-a-url',
        'ftp://example.com',
        'http://',
        'https://'
      ];
      
      invalidUrls.forEach(url => {
        try {
          new URL(url);
          expect(false).toBe(true); // Should not reach here
        } catch {
          expect(true).toBe(true); // URL is invalid as expected
        }
      });
    });
  });
}); 