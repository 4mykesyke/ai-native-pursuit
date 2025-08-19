// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('API Integration Tests', () => {
  test('should test backend health endpoint', async ({ request }) => {
    const response = await request.get('http://localhost:3001/test');
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.message).toBe('Backend is working!');
    expect(data.timestamp).toBeDefined();
  });

  test('should send verification code successfully', async ({ request }) => {
    const testEmail = 'test@example.com';
    
    const response = await request.post('http://localhost:3001/send-verification', {
      data: {
        to: testEmail
      }
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.message).toContain('Verification code sent');
    expect(data.verificationCode).toBeDefined();
    expect(data.verificationCode.toString()).toMatch(/^\d{6}$/);
  });

  test('should handle missing email in verification request', async ({ request }) => {
    const response = await request.post('http://localhost:3001/send-verification', {
      data: {}
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.success).toBe(true);
  });

  test('should handle invalid email format', async ({ request }) => {
    const response = await request.post('http://localhost:3001/send-verification', {
      data: {
        to: 'invalid-email'
      }
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.success).toBe(true);
  });

  test('should send email successfully', async ({ request }) => {
    const emailData = {
      to: 'test@example.com',
      subject: 'Test Subject',
      message: 'Test message content'
    };
    
    const response = await request.post('http://localhost:3001/send-email', {
      data: emailData
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.message).toContain('Email sent successfully');
  });

  test('should handle missing email data', async ({ request }) => {
    const response = await request.post('http://localhost:3001/send-email', {
      data: {}
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.success).toBe(true);
  });

  test('should handle CORS headers', async ({ request }) => {
    const response = await request.get('http://localhost:3001/test');
    
    // Check for CORS headers
    expect(response.headers()['access-control-allow-origin']).toBeDefined();
  });

  test('should handle multiple verification requests', async ({ request }) => {
    const emails = ['test1@example.com', 'test2@example.com', 'test3@example.com'];
    
    for (const email of emails) {
      const response = await request.post('http://localhost:3001/send-verification', {
        data: { to: email }
      });
      
      expect(response.ok()).toBeTruthy();
      
      const data = await response.json();
      expect(data.success).toBe(true);
      expect(data.verificationCode).toBeDefined();
    }
  });

  test('should handle concurrent requests', async ({ request }) => {
    const promises = [];
    
    // Send 5 concurrent requests
    for (let i = 0; i < 5; i++) {
      promises.push(
        request.post('http://localhost:3001/send-verification', {
          data: { to: `test${i}@example.com` }
        })
      );
    }
    
    const responses = await Promise.all(promises);
    
    // All requests should succeed
    for (const response of responses) {
      expect(response.ok()).toBeTruthy();
      
      const data = await response.json();
      expect(data.success).toBe(true);
    }
  });

  test('should handle large email addresses', async ({ request }) => {
    const longEmail = 'a'.repeat(100) + '@example.com';
    
    const response = await request.post('http://localhost:3001/send-verification', {
      data: { to: longEmail }
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.success).toBe(true);
  });

  test('should handle special characters in email', async ({ request }) => {
    const specialEmail = 'test+special@example.com';
    
    const response = await request.post('http://localhost:3001/send-verification', {
      data: { to: specialEmail }
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.success).toBe(true);
  });

  test('should handle different HTTP methods', async ({ request }) => {
    // Test GET method
    const getResponse = await request.get('http://localhost:3001/test');
    expect(getResponse.ok()).toBeTruthy();
    
    // Test POST method
    const postResponse = await request.post('http://localhost:3001/send-verification', {
      data: { to: 'test@example.com' }
    });
    expect(postResponse.ok()).toBeTruthy();
  });

  test('should handle malformed JSON', async ({ request }) => {
    const response = await request.post('http://localhost:3001/send-verification', {
      data: 'invalid json',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    // Should handle gracefully
    expect(response.status()).toBe(400);
  });

  test('should handle server errors gracefully', async ({ request }) => {
    // Test with a non-existent endpoint
    const response = await request.get('http://localhost:3001/non-existent');
    expect(response.status()).toBe(404);
  });
}); 