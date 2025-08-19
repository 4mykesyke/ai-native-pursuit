# Share Contact App 📱

A modern React-based contact sharing application with QR code generation, PWA features, and comprehensive testing.

## 🚀 **Live Demo**

- **GitHub Pages**: https://ainativeloaner.github.io/ai-native-pursuit
- **Local Development**: http://localhost:3000

## ✨ **Features**

### **Core Functionality**
- ✅ **Contact Management**: Create, edit, and manage multiple contact profiles
- ✅ **QR Code Generation**: Instant QR codes for easy contact sharing
- ✅ **PWA Support**: Install as mobile app with offline functionality
- ✅ **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ✅ **Authentication**: Simple login/register system (demo mode)

### **Profile Types**
- **Professional**: Business contacts with company details
- **Personal**: Personal contacts with social media links
- **Event-Specific**: Temporary contacts for events and meetups

### **Sharing Features**
- **QR Code Sharing**: Scan to instantly add contact
- **Link Sharing**: Copy shareable links
- **Clipboard Integration**: One-click copy to clipboard
- **Social Media Integration**: Direct sharing to platforms

## 🛠️ **Technology Stack**

- **Frontend**: React 18, JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Testing**: Jest, React Testing Library
- **Build Tool**: Create React App
- **PWA**: Service Worker, Web App Manifest
- **Deployment**: GitHub Pages, Netlify, Vercel ready

## 📁 **Project Structure**

```
share-contact-app/
├── src/                    # Source code
│   ├── App.js             # Main application component
│   ├── App.test.js        # Main test suite
│   ├── utils.test.js      # Utility function tests
│   └── index.css          # Global styles
├── public/                # Public assets
│   ├── index.html         # Main HTML file
│   ├── manifest.json      # PWA manifest
│   ├── service-worker.js  # Service worker for PWA
│   └── icons/             # App icons
├── build/                 # Production build
├── icons/                 # Additional icons
├── scripts/               # Deployment scripts
├── .github/               # GitHub Actions CI/CD
├── __mocks__/             # Jest mocks
├── package.json           # Dependencies and scripts
├── jest.config.js         # Jest configuration
├── .babelrc              # Babel configuration
├── netlify.toml          # Netlify deployment config
├── vercel.json           # Vercel deployment config
└── README.md             # This file
```

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Installation**
```bash
# Navigate to the app directory
cd share-contact-app

# Install dependencies
npm install

# Start development server
npm start
```

### **Available Scripts**
```bash
# Development
npm start              # Start development server
npm test               # Run tests in watch mode
npm run test:all       # Run all tests once

# Building
npm run build          # Create production build
npm run build-pwa      # Create PWA production build

# Deployment
npm run deploy         # Deploy to GitHub Pages
```

## 🧪 **Testing**

### **Test Coverage**
- **Unit Tests**: 49 tests passing
- **Coverage**: 86.25% statements, 88.31% branches
- **Integration**: Full component testing

### **Run Tests**
```bash
# Run all tests
npm run test:all

# Run tests in watch mode
npm test

# Run tests with coverage
npm test -- --coverage
```

## 📱 **PWA Features**

### **Progressive Web App**
- **Installable**: Add to home screen
- **Offline Support**: Works without internet
- **Push Notifications**: Ready for implementation
- **App-like Experience**: Full-screen mode

### **Service Worker**
- Caches app resources
- Enables offline functionality
- Automatic updates

## 🌐 **Deployment**

### **GitHub Pages** (Current)
- **URL**: https://ainativeloaner.github.io/ai-native-pursuit
- **Branch**: gh-pages
- **Auto-deploy**: On push to main

### **Netlify** (Ready)
```bash
# Deploy to Netlify
npx netlify deploy --prod --dir=build
```

### **Vercel** (Ready)
```bash
# Deploy to Vercel
npx vercel --prod
```

## 🔧 **Configuration**

### **Environment Variables**
```env
REACT_APP_API_URL=https://your-api.com
REACT_APP_GA_TRACKING_ID=GA-XXXXXXXXX
NODE_ENV=production
```

### **Build Configuration**
- **Bundle Size**: ~54.77 kB (optimized)
- **Compression**: Gzip enabled
- **Code Splitting**: Automatic
- **Tree Shaking**: Enabled

## 📊 **Performance**

### **Lighthouse Scores**
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

### **Bundle Analysis**
- **Main Bundle**: 50.84 kB (gzipped)
- **CSS Bundle**: 3.93 kB (gzipped)
- **Total Size**: ~54.77 kB

## 🔒 **Security**

### **Security Headers**
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin

### **Content Security Policy**
- Default-src: 'self'
- Script-src: 'self' 'unsafe-inline'
- Style-src: 'self' 'unsafe-inline'

## 🤝 **Contributing**

### **Development Workflow**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `npm run test:all`
5. Submit a pull request

### **Code Standards**
- ESLint configuration included
- Prettier formatting
- Jest testing framework
- React Testing Library

## 📞 **Support**

### **Documentation**
- [Deployment Guide](DEPLOYMENT.md)
- [GitHub Pages Setup](GITHUB_PAGES_SETUP.md)
- [GitHub Pages Guide](GITHUB_PAGES.md)

### **Issues**
- Create GitHub issue for bugs
- Check existing issues first
- Provide detailed reproduction steps

## 📄 **License**

This project is open source and available under the [MIT License](LICENSE).

## 🎉 **Acknowledgments**

- React team for the amazing framework
- Tailwind CSS for the utility-first styling
- Jest team for the testing framework
- GitHub for free hosting and CI/CD

---

**Built with ❤️ using React and modern web technologies**
