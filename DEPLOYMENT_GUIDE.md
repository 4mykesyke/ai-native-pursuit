# Share Contact App - Deployment Guide 🚀

**Complete deployment guide for the Share Contact App v2.0.0**

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- ✅ **All tests passing** - Run `npm run test:all`
- ✅ **Build successful** - Run `npm run build`
- ✅ **Security audit clean** - Run `npm audit`
- ✅ **Performance optimized** - Run `npm run analyze`
- ✅ **Environment variables configured**
- ✅ **Domain and SSL certificate ready**

## 🏗️ Build Process

### 1. Production Build

```bash
# Install dependencies
npm install

# Run all tests
npm run test:all

# Build for production
npm run build

# Build PWA version (includes service worker)
npm run build-pwa
```

### 2. Build Verification

```bash
# Check build output
ls -la build/

# Verify PWA files
ls -la build/manifest.json
ls -la build/service-worker.js
ls -la build/icons/
```

## 🌐 Deployment Options

### Option 1: Netlify (Recommended)

**Best for**: Static hosting with automatic deployments

#### Setup Steps:

1. **Connect Repository**
   ```bash
   # Push to GitHub
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Netlify Configuration**
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub repository
   - Set build command: `npm run build-pwa`
   - Set publish directory: `build`
   - Set environment variables if needed

3. **Custom Domain** (Optional)
   - Add custom domain in Netlify dashboard
   - Configure DNS records
   - Enable SSL certificate

#### Netlify Configuration File

Create `netlify.toml` in your project root:

```toml
[build]
  command = "npm run build-pwa"
  publish = "build"

[build.environment]
  NODE_VERSION = "18"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "/manifest.json"
  [headers.values]
    Content-Type = "application/manifest+json"

[[headers]]
  for = "/service-worker.js"
  [headers.values]
    Cache-Control = "no-cache"
    Content-Type = "application/javascript"
```

### Option 2: Vercel

**Best for**: React apps with serverless functions

#### Setup Steps:

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   # Login to Vercel
   vercel login

   # Deploy
   vercel --prod
   ```

3. **Configuration**
   - Build command: `npm run build-pwa`
   - Output directory: `build`
   - Install command: `npm install`

#### Vercel Configuration

Create `vercel.json`:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/manifest.json",
      "headers": {
        "Content-Type": "application/manifest+json"
      }
    },
    {
      "src": "/service-worker.js",
      "headers": {
        "Cache-Control": "no-cache",
        "Content-Type": "application/javascript"
      }
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Option 3: GitHub Pages

**Best for**: Free hosting with GitHub integration

#### Setup Steps:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/share-contact-app",
     "scripts": {
       "predeploy": "npm run build-pwa",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

### Option 4: AWS S3 + CloudFront

**Best for**: Enterprise-grade hosting

#### Setup Steps:

1. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://your-app-bucket
   aws s3 website s3://your-app-bucket --index-document index.html --error-document index.html
   ```

2. **Upload Files**
   ```bash
   aws s3 sync build/ s3://your-app-bucket --delete
   ```

3. **Configure CloudFront**
   - Create CloudFront distribution
   - Set S3 bucket as origin
   - Configure custom domain and SSL

#### S3 Configuration

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-app-bucket/*"
    }
  ]
}
```

## 🔧 Environment Configuration

### Environment Variables

Create `.env.production`:

```env
REACT_APP_API_URL=https://your-api-domain.com
REACT_APP_GA_TRACKING_ID=GA-XXXXXXXXX
REACT_APP_SENTRY_DSN=https://your-sentry-dsn
NODE_ENV=production
```

### Build-time Variables

```bash
# Set build-time variables
REACT_APP_VERSION=$npm_package_version npm run build
```

## 🔒 Security Configuration

### Security Headers

Add to your server configuration:

```http
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'
```

### HTTPS Configuration

- Enable HTTPS redirect
- Configure HSTS headers
- Use secure cookies
- Enable CSP (Content Security Policy)

## 📱 PWA Configuration

### Service Worker

Ensure `public/service-worker.js` is properly configured:

```javascript
const CACHE_NAME = 'share-contact-app-v2.0.0';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});
```

### Manifest Configuration

Update `public/manifest.json`:

```json
{
  "short_name": "Share Contact",
  "name": "Share Contact App",
  "description": "Modern contact sharing with QR codes",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#667eea",
  "background_color": "#ffffff",
  "icons": [
    {
      "src": "icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

## 📊 Performance Optimization

### Bundle Analysis

```bash
# Analyze bundle size
npm run analyze

# Optimize images
npm install --save-dev imagemin imagemin-webp

# Compress assets
npm install --save-dev compression-webpack-plugin
```

### Performance Monitoring

1. **Lighthouse CI**
   ```bash
   npm install --save-dev @lhci/cli
   lhci autorun
   ```

2. **Web Vitals**
   ```javascript
   import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';
   
   getCLS(console.log);
   getFID(console.log);
   getFCP(console.log);
   getLCP(console.log);
   getTTFB(console.log);
   ```

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:all
      - run: npm run build-pwa

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build-pwa
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=build
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 📈 Monitoring & Analytics

### Error Tracking

1. **Sentry Integration**
   ```bash
   npm install @sentry/react @sentry/tracing
   ```

2. **Error Boundary**
   ```javascript
   import * as Sentry from "@sentry/react";
   
   Sentry.init({
     dsn: process.env.REACT_APP_SENTRY_DSN,
     environment: process.env.NODE_ENV,
   });
   ```

### Analytics

1. **Google Analytics**
   ```bash
   npm install react-ga
   ```

2. **Custom Analytics**
   ```javascript
   // Track user interactions
   const trackEvent = (category, action, label) => {
     if (window.gtag) {
       window.gtag('event', action, {
         event_category: category,
         event_label: label,
       });
     }
   };
   ```

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures**
   ```bash
   # Clear cache
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

2. **PWA Not Working**
   - Check service worker registration
   - Verify manifest.json
   - Test HTTPS configuration

3. **Performance Issues**
   - Run bundle analysis
   - Optimize images
   - Enable compression

### Debug Commands

```bash
# Check build output
npm run build && ls -la build/

# Test PWA locally
npm run build && npx serve build

# Check service worker
chrome://serviceworker-internals/

# Validate manifest
https://manifest-validator.appspot.com/
```

## 📞 Support

For deployment issues:

- **Documentation**: Check this guide
- **Issues**: Create GitHub issue
- **Community**: Ask in discussions
- **Email**: support@sharecontactapp.com

---

**Happy Deploying! 🚀**

*Last updated: July 2025* 