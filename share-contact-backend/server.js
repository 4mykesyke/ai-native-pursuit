import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sgMail from '@sendgrid/mail';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Limit request body size

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Rate limiting configuration
const createRateLimiter = (windowMs, max, message) => {
  return rateLimit({
    windowMs: windowMs,
    max: max,
    message: {
      success: false,
      error: 'Rate limit exceeded',
      message: message,
      retryAfter: Math.ceil(windowMs / 1000)
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      res.status(429).json({
        success: false,
        error: 'Rate limit exceeded',
        message: message,
        retryAfter: Math.ceil(windowMs / 1000)
      });
    }
  });
};

// Apply rate limits
const generalLimiter = createRateLimiter(15 * 60 * 1000, 100, 'Too many requests from this IP, please try again later');
const emailLimiter = createRateLimiter(60 * 1000, 5, 'Too many email requests, please wait before sending more');
const smsLimiter = createRateLimiter(60 * 1000, 3, 'Too many SMS requests, please wait before sending more');
const verificationLimiter = createRateLimiter(5 * 60 * 1000, 3, 'Too many verification requests, please wait before requesting more codes');

app.use(generalLimiter);

// Initialize SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  console.log('✅ SendGrid initialized with API key');
} else {
  console.log('⚠️  No SendGrid API key found, using mock email service');
}

// Email service (SendGrid or Mock)
const emailService = {
  sendEmail: async (to, subject, message) => {
    // Input validation
    if (!to || !subject || !message) {
      throw new Error('Missing required email parameters');
    }
    
    if (typeof to !== 'string' || typeof subject !== 'string' || typeof message !== 'string') {
      throw new Error('Invalid email parameter types');
    }
    
    if (message.length > 10000) {
      throw new Error('Message too long (max 10,000 characters)');
    }
    
    if (process.env.SENDGRID_API_KEY) {
      // Use SendGrid
      try {
        const msg = {
          to: to,
          from: process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com',
          subject: subject,
          text: message,
          html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <p>${message.replace(/\n/g, '<br>')}</p>
          </div>`
        };
        
        const response = await sgMail.send(msg);
        console.log('📧 REAL EMAIL SENT via SendGrid:');
        console.log('To:', to);
        console.log('Subject:', subject);
        console.log('Message ID:', response[0].headers['x-message-id']);
        console.log('📧 END REAL EMAIL\n');
        
        return {
          messageId: response[0].headers['x-message-id'],
          success: true
        };
      } catch (error) {
        console.error('SendGrid Error:', error);
        
        // Handle specific SendGrid errors
        if (error.response && error.response.body && error.response.body.errors) {
          const sgError = error.response.body.errors[0];
          if (sgError.message.includes('Invalid email')) {
            throw new Error('Invalid email address format');
          } else if (sgError.message.includes('rate limit')) {
            throw new Error('Email service rate limit exceeded');
          } else if (sgError.message.includes('authentication')) {
            throw new Error('Email service authentication failed');
          }
        }
        
        throw new Error('Failed to send email: ' + (error.message || 'Unknown error'));
      }
    } else {
      // Fallback to mock service
      console.log('\n📧 MOCK EMAIL SENT:');
      console.log('To:', to);
      console.log('Subject:', subject);
      console.log('Message:', message);
      console.log('📧 END MOCK EMAIL\n');
      
      return Promise.resolve({
        messageId: 'mock-' + Date.now(),
        success: true
      });
    }
  }
};

// SMS service (Mock for now, can be integrated with Twilio, AWS SNS, etc.)
const smsService = {
  sendSMS: async (to, message) => {
    // Input validation
    if (!to || !message) {
      throw new Error('Missing required SMS parameters');
    }
    
    if (typeof to !== 'string' || typeof message !== 'string') {
      throw new Error('Invalid SMS parameter types');
    }
    
    if (message.length > 1600) {
      throw new Error('SMS message too long (max 1,600 characters)');
    }
    
    // Phone number validation
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(to.replace(/\s/g, ''))) {
      throw new Error('Invalid phone number format');
    }
    
    // Mock SMS service - in production, integrate with Twilio, AWS SNS, etc.
    try {
      console.log('\n📱 MOCK SMS SENT:');
      console.log('To:', to);
      console.log('Message:', message);
      console.log('📱 END MOCK SMS\n');
      
      // Simulate potential SMS service errors
      if (Math.random() < 0.05) { // 5% chance of error for testing
        throw new Error('SMS service temporarily unavailable');
      }
      
      return Promise.resolve({
        messageId: 'sms-mock-' + Date.now(),
        success: true
      });
    } catch (error) {
      console.error('SMS Error:', error);
      throw new Error('Failed to send SMS: ' + (error.message || 'Unknown error'));
    }
  }
};

// Validation middleware
const validateEmail = [
  body('to').isEmail().withMessage('Valid email address is required'),
  body('subject').optional().isLength({ max: 200 }).withMessage('Subject too long (max 200 characters)'),
  body('message').isLength({ min: 1, max: 10000 }).withMessage('Message must be between 1 and 10,000 characters')
];

const validateSMS = [
  body('to').matches(/^[\+]?[1-9][\d]{0,15}$/).withMessage('Valid phone number is required (international format)'),
  body('message').isLength({ min: 1, max: 1600 }).withMessage('Message must be between 1 and 1,600 characters')
];

const validateVerification = [
  body('to').isEmail().withMessage('Valid email address is required for verification')
];

// Helper function to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      message: errors.array()[0].msg,
      details: errors.array()
    });
  }
  next();
};

app.post('/send-email', emailLimiter, validateEmail, handleValidationErrors, async (req, res) => {
  const { to, subject, message } = req.body;
  try {
    const result = await emailService.sendEmail(
      to, 
      subject || 'Message from Share Contact App', 
      message
    );
    
    res.json({ 
      success: true, 
      messageId: result.messageId,
      message: process.env.SENDGRID_API_KEY ? 'Email sent successfully!' : 'Email sent successfully (MOCK)'
    });
  } catch (err) {
    console.error('Email sending error:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Email sending failed',
      message: err.message 
    });
  }
});



app.post('/send-verification', verificationLimiter, validateVerification, handleValidationErrors, async (req, res) => {
  const { to } = req.body;
  try {
    // Generate a 6-digit verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000);
    const subject = 'Your Verification Code';
    const message = `Your verification code is: ${verificationCode}\n\nThis code will expire in 10 minutes.`;
    
    const result = await emailService.sendEmail(to, subject, message);
    
    // In a real app, you'd store this code in a database with an expiration
    res.json({ 
      success: true, 
      messageId: result.messageId,
      message: process.env.SENDGRID_API_KEY ? 'Verification code sent successfully!' : 'Verification code sent successfully (MOCK)',
      verificationCode: verificationCode // For testing purposes only
    });
  } catch (err) {
    console.error('Verification sending error:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Verification code sending failed',
      message: err.message 
    });
  }
});

app.post('/send-sms', smsLimiter, validateSMS, handleValidationErrors, async (req, res) => {
  const { to, message } = req.body;
  try {
    const result = await smsService.sendSMS(to, message);
    
    res.json({ 
      success: true, 
      messageId: result.messageId,
      message: 'SMS sent successfully! (MOCK)'
    });
  } catch (err) {
    console.error('SMS sending error:', err);
    res.status(500).json({ 
      success: false, 
      error: 'SMS sending failed',
      message: err.message 
    });
  }
});

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Share Contact Backend is running!',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      email: '/send-email',
      sms: '/send-sms',
      verification: '/send-verification',
      health: '/health'
    }
  });
});

app.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Backend is working!',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  const health = {
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    environment: process.env.NODE_ENV || 'development'
  };
  
  res.json(health);
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    message: `The route ${req.originalUrl} does not exist`,
    availableEndpoints: ['/send-email', '/send-sms', '/send-verification', '/health', '/test']
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`)); 