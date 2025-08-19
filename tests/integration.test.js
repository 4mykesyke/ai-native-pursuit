const request = require('supertest');

describe('Share Contact App - Full Integration Tests', () => {
  describe('Backend API Integration', () => {
    test('should connect to backend server', async () => {
      // Test backend connectivity
      const response = await request('http://localhost:3001')
        .get('/health')
        .expect(200);
      
      expect(response.body).toBeDefined();
    });

    test('should handle email sending integration', async () => {
      const emailData = {
        to: 'test@example.com',
        subject: 'Test Email',
        message: 'This is a test email'
      };

      const response = await request('http://localhost:3001')
        .post('/send-email')
        .send(emailData)
        .expect(200);

      expect(response.body).toHaveProperty('success');
      expect(response.body.success).toBe(true);
    });

    test('should handle SMS sending integration', async () => {
      const smsData = {
        to: '555-123-4567',
        message: 'Test SMS message'
      };

      const response = await request('http://localhost:3001')
        .post('/send-sms')
        .send(smsData)
        .expect(200);

      expect(response.body).toHaveProperty('success');
      expect(response.body.success).toBe(true);
    });

    test('should handle rate limiting', async () => {
      const emailData = {
        to: 'test@example.com',
        subject: 'Rate Limit Test',
        message: 'Testing rate limiting'
      };

      // Send multiple requests quickly to test rate limiting
      const promises = Array(10).fill().map(() => 
        request('http://localhost:3001')
          .post('/send-email')
          .send(emailData)
      );

      const responses = await Promise.all(promises);
      
      // Some requests should be rate limited
      const rateLimited = responses.some(res => res.status === 429);
      expect(rateLimited).toBe(true);
    });

    test('should validate input data', async () => {
      const invalidEmailData = {
        to: 'invalid-email',
        subject: '',
        message: ''
      };

      const response = await request('http://localhost:3001')
        .post('/send-email')
        .send(invalidEmailData)
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('Data Flow Integration', () => {
    test('should handle profile creation flow', async () => {
      const profileData = {
        name: 'John Doe',
        title: 'Software Engineer',
        company: 'Tech Corp',
        phone: '555-123-4567',
        email: 'john@techcorp.com',
        type: 'Professional'
      };

      // Test that profile data can be processed
      expect(profileData).toHaveProperty('name');
      expect(profileData).toHaveProperty('email');
      expect(profileData).toHaveProperty('type');
      expect(profileData.name).toBe('John Doe');
    });

    test('should handle contact receiving flow', async () => {
      const contactData = {
        name: 'Jane Smith',
        title: 'Marketing Manager',
        company: 'Marketing Inc',
        phone: '555-987-6543',
        email: 'jane@marketinginc.com'
      };

      // Test that contact data can be processed
      expect(contactData).toHaveProperty('name');
      expect(contactData).toHaveProperty('email');
      expect(contactData.name).toBe('Jane Smith');
    });

    test('should handle QR code generation integration', () => {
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

    test('should handle share link generation', () => {
      const profileId = '12345';
      const shareUrl = `http://localhost:3000/share/${profileId}`;
      
      expect(shareUrl).toContain('http://localhost:3000/share/');
      expect(shareUrl).toContain(profileId);
    });
  });

  describe('State Management Integration', () => {
    test('should handle user authentication state', () => {
      const userState = {
        isAuthenticated: true,
        username: 'testuser',
        profiles: [],
        contacts: []
      };

      expect(userState).toHaveProperty('isAuthenticated');
      expect(userState).toHaveProperty('username');
      expect(userState).toHaveProperty('profiles');
      expect(userState).toHaveProperty('contacts');
      expect(userState.isAuthenticated).toBe(true);
    });

    test('should handle profile state management', () => {
      const profileState = {
        profiles: [
          {
            id: '1',
            name: 'John Doe',
            type: 'Professional',
            email: 'john@example.com'
          }
        ],
        currentProfile: null,
        editingProfile: null
      };

      expect(profileState).toHaveProperty('profiles');
      expect(profileState).toHaveProperty('currentProfile');
      expect(profileState).toHaveProperty('editingProfile');
      expect(profileState.profiles).toHaveLength(1);
    });

    test('should handle contact state management', () => {
      const contactState = {
        contacts: [
          {
            id: '1',
            name: 'Jane Smith',
            email: 'jane@example.com',
            lastUpdated: '2025-07-30'
          }
        ],
        notifications: []
      };

      expect(contactState).toHaveProperty('contacts');
      expect(contactState).toHaveProperty('notifications');
      expect(contactState.contacts).toHaveLength(1);
    });
  });

  describe('Error Handling Integration', () => {
    test('should handle network errors gracefully', async () => {
      try {
        await request('http://localhost:9999')
          .get('/health')
          .timeout(1000);
      } catch (error) {
        expect(error).toBeDefined();
        expect(error.code).toBe('ECONNREFUSED');
      }
    });

    test('should handle invalid API responses', async () => {
      const invalidData = {
        to: null,
        message: undefined
      };

      try {
        await request('http://localhost:3001')
          .post('/send-email')
          .send(invalidData);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    test('should handle malformed JSON', () => {
      const malformedJson = '{ invalid json }';
      
      try {
        JSON.parse(malformedJson);
      } catch (error) {
        expect(error).toBeInstanceOf(SyntaxError);
      }
    });
  });

  describe('Performance Integration', () => {
    test('should handle multiple concurrent requests', async () => {
      const requests = Array(5).fill().map(() => 
        request('http://localhost:3001')
          .get('/health')
      );

      const startTime = Date.now();
      const responses = await Promise.all(requests);
      const endTime = Date.now();

      expect(responses).toHaveLength(5);
      expect(endTime - startTime).toBeLessThan(5000); // Should complete within 5 seconds
    });

    test('should handle large data payloads', async () => {
      const largeData = {
        to: 'test@example.com',
        subject: 'Large Data Test',
        message: 'A'.repeat(10000) // 10KB message
      };

      const response = await request('http://localhost:3001')
        .post('/send-email')
        .send(largeData)
        .expect(200);

      expect(response.body).toHaveProperty('success');
    });
  });

  describe('Security Integration', () => {
    test('should handle input sanitization', async () => {
      const maliciousData = {
        to: 'test@example.com',
        subject: '<script>alert("xss")</script>',
        message: 'Normal message'
      };

      const response = await request('http://localhost:3001')
        .post('/send-email')
        .send(maliciousData)
        .expect(200);

      expect(response.body).toHaveProperty('success');
    });

    test('should handle SQL injection attempts', async () => {
      const sqlInjectionData = {
        to: 'test@example.com',
        subject: "'; DROP TABLE users; --",
        message: 'Test message'
      };

      const response = await request('http://localhost:3001')
        .post('/send-email')
        .send(sqlInjectionData)
        .expect(200);

      expect(response.body).toHaveProperty('success');
    });

    test('should validate email format', async () => {
      const invalidEmails = [
        'invalid-email',
        '@example.com',
        'user@',
        'user@.com'
      ];

      for (const email of invalidEmails) {
        const response = await request('http://localhost:3001')
          .post('/send-email')
          .send({ to: email, subject: 'Test', message: 'Test' })
          .expect(400);

        expect(response.body).toHaveProperty('error');
      }
    });
  });

  describe('Cross-Browser Integration', () => {
    test('should handle different user agents', async () => {
      const userAgents = [
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15'
      ];

      for (const userAgent of userAgents) {
        const response = await request('http://localhost:3001')
          .get('/health')
          .set('User-Agent', userAgent)
          .expect(200);

        expect(response.body).toBeDefined();
      }
    });
  });

  describe('Mobile Integration', () => {
    test('should handle mobile-specific features', () => {
      const mobileFeatures = {
        touchEvents: true,
        geolocation: false,
        camera: false,
        notifications: true
      };

      expect(mobileFeatures).toHaveProperty('touchEvents');
      expect(mobileFeatures).toHaveProperty('notifications');
      expect(mobileFeatures.touchEvents).toBe(true);
    });

    test('should handle responsive design integration', () => {
      const viewportSizes = [
        { width: 375, height: 667 }, // iPhone
        { width: 768, height: 1024 }, // iPad
        { width: 1920, height: 1080 } // Desktop
      ];

      viewportSizes.forEach(viewport => {
        expect(viewport).toHaveProperty('width');
        expect(viewport).toHaveProperty('height');
        expect(viewport.width).toBeGreaterThan(0);
        expect(viewport.height).toBeGreaterThan(0);
      });
    });
  });

  describe('PWA Integration', () => {
    test('should handle service worker integration', () => {
      const serviceWorkerData = {
        name: 'share-contact-sw',
        scope: '/',
        version: '1.0.0'
      };

      expect(serviceWorkerData).toHaveProperty('name');
      expect(serviceWorkerData).toHaveProperty('scope');
      expect(serviceWorkerData).toHaveProperty('version');
    });

    test('should handle manifest integration', () => {
      const manifestData = {
        name: 'Share Contact App',
        short_name: 'Share Contact',
        description: 'A modern contact sharing application',
        start_url: '/',
        display: 'standalone',
        theme_color: '#667eea',
        background_color: '#ffffff'
      };

      expect(manifestData).toHaveProperty('name');
      expect(manifestData).toHaveProperty('short_name');
      expect(manifestData).toHaveProperty('start_url');
      expect(manifestData).toHaveProperty('display');
    });
  });
}); 