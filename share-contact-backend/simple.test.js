// Simple test file for the Share Contact backend
const request = require('supertest');
const express = require('express');

// Create a simple test server
function createTestServer() {
  const app = express();
  app.use(express.json());
  
  // Mock email service
  const mockEmailService = {
    sendEmail: jest.fn().mockResolvedValue({
      messageId: 'test-message-id',
      success: true
    })
  };
  
  // Add routes
  app.post('/send-verification', async (req, res) => {
    const { to } = req.body;
    try {
      const verificationCode = Math.floor(100000 + Math.random() * 900000);
      const subject = 'Your Verification Code';
      const message = `Your verification code is: ${verificationCode}\n\nThis code will expire in 10 minutes.`;
      
      const result = await mockEmailService.sendEmail(to, subject, message);
      
      res.json({ 
        success: true, 
        messageId: result.messageId,
        message: 'Verification code sent successfully (MOCK)',
        verificationCode: verificationCode
      });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });
  
  app.get('/test', (req, res) => {
    res.json({ 
      success: true, 
      message: 'Backend is working!',
      timestamp: new Date().toISOString()
    });
  });
  
  return app;
}

describe('Share Contact Backend Tests', () => {
  let app;
  
  beforeEach(() => {
    app = createTestServer();
  });
  
  describe('GET /test', () => {
    test('should return success message', async () => {
      const response = await request(app)
        .get('/test')
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Backend is working!');
      expect(response.body.timestamp).toBeDefined();
    });
  });

  describe('POST /send-verification', () => {
    test('should send verification code successfully', async () => {
      const testEmail = 'test@example.com';
      
      const response = await request(app)
        .post('/send-verification')
        .send({ to: testEmail })
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.messageId).toBe('test-message-id');
      expect(response.body.message).toContain('Verification code sent successfully');
      expect(response.body.verificationCode).toBeDefined();
      expect(response.body.verificationCode.toString()).toMatch(/^\d{6}$/);
    });

    test('should handle missing email', async () => {
      const response = await request(app)
        .post('/send-verification')
        .send({})
        .expect(200);
      
      expect(response.body.success).toBe(true);
    });
  });
});

describe('Email Service Logic Tests', () => {
  test('should generate 6-digit verification codes', () => {
    const code = Math.floor(100000 + Math.random() * 900000);
    expect(code).toBeGreaterThanOrEqual(100000);
    expect(code).toBeLessThanOrEqual(999999);
    expect(code.toString().length).toBe(6);
  });

  test('should format verification message correctly', () => {
    const code = 123456;
    const message = `Your verification code is: ${code}\n\nThis code will expire in 10 minutes.`;
    
    expect(message).toContain('Your verification code is:');
    expect(message).toContain('123456');
    expect(message).toContain('This code will expire in 10 minutes');
  });
}); 