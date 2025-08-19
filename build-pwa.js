#!/usr/bin/env node

/**
 * PWA Build Script for Share Contact App
 * This script helps prepare the app for distribution
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Building Share Contact PWA for distribution...\n');

// Create dist directory if it doesn't exist
const distDir = './dist';
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
    console.log('✅ Created dist directory');
}

// Copy necessary files
const filesToCopy = [
    'index.html',
    'manifest.json',
    'service-worker.js',
    'icons/icon-192x192.png',
    'icons/icon-512x512.png'
];

console.log('📁 Copying files to dist directory...');
filesToCopy.forEach(file => {
    const sourcePath = path.join(__dirname, file);
    const destPath = path.join(__dirname, distDir, file);
    
    // Create directory structure if needed
    const destDir = path.dirname(destPath);
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
    }
    
    if (fs.existsSync(sourcePath)) {
        fs.copyFileSync(sourcePath, destPath);
        console.log(`✅ Copied ${file}`);
    } else {
        console.log(`⚠️  Warning: ${file} not found`);
    }
});

// Create a simple README for the PWA
const readmeContent = `# Share Contact PWA

## Installation Instructions

### For Mobile Users:
1. Open this URL in your mobile browser: \`https://your-domain.com\`
2. Look for the "Install App" button or banner
3. Tap "Install" when prompted
4. The app will be added to your home screen

### For Desktop Users:
1. Open this URL in Chrome/Edge: \`https://your-domain.com\`
2. Click the install icon in the address bar
3. Click "Install" when prompted
4. The app will be added to your desktop

### Manual Installation:
- **Android**: Add to home screen from browser menu
- **iOS**: Use "Add to Home Screen" from Safari share menu
- **Desktop**: Use browser's "Install" option

## Features:
- 📱 Video recording and sharing
- 📞 SMS and email functionality
- 🔐 Email verification
- 📱 Offline capability
- 🎨 Modern UI with dark theme

## Requirements:
- HTTPS connection (required for PWA)
- Modern browser with PWA support
- Camera and microphone permissions (for video recording)

## Support:
For issues or questions, contact your system administrator.
`;

fs.writeFileSync(path.join(distDir, 'README.md'), readmeContent);
console.log('✅ Created README.md');

// Create a simple deployment script
const deployScript = `#!/bin/bash
# Simple deployment script for Share Contact PWA

echo "🚀 Deploying Share Contact PWA..."

# Check if you have a web server (like nginx, apache, or a static hosting service)
# This is a basic example - modify for your hosting setup

# For local testing with Python:
# python3 -m http.server 8000

# For nginx (uncomment and modify as needed):
# sudo cp -r dist/* /var/www/html/
# sudo systemctl restart nginx

# For GitHub Pages:
# git add dist/
# git commit -m "Deploy PWA"
# git push origin main

echo "✅ Deployment script created!"
echo "📝 Please modify this script for your hosting setup"
`;

fs.writeFileSync(path.join(distDir, 'deploy.sh'), deployScript);
fs.chmodSync(path.join(distDir, 'deploy.sh'), '755');
console.log('✅ Created deploy.sh script');

// Create package.json for the PWA
const packageJson = {
    "name": "share-contact-pwa",
    "version": "1.0.0",
    "description": "Share Contact Progressive Web App",
    "main": "index.html",
    "scripts": {
        "start": "python3 -m http.server 8000",
        "serve": "npx serve dist",
        "build": "node build-pwa.js"
    },
    "keywords": ["pwa", "contact", "sharing", "video"],
    "author": "Your Name",
    "license": "MIT",
    "devDependencies": {
        "serve": "^14.0.0"
    }
};

fs.writeFileSync(path.join(distDir, 'package.json'), JSON.stringify(packageJson, null, 2));
console.log('✅ Created package.json');

console.log('\n🎉 PWA build completed successfully!');
console.log('\n📁 Files created in ./dist directory:');
console.log('   - index.html (main app)');
console.log('   - manifest.json (PWA manifest)');
console.log('   - service-worker.js (offline support)');
console.log('   - icons/ (app icons)');
console.log('   - README.md (installation instructions)');
console.log('   - deploy.sh (deployment script)');
console.log('   - package.json (for serving)');

console.log('\n🚀 Next steps:');
console.log('1. Upload the dist/ folder to your web server');
console.log('2. Ensure HTTPS is enabled (required for PWA)');
console.log('3. Test the installation on mobile devices');
console.log('4. Share the URL with users');

console.log('\n💡 For local testing:');
console.log('   cd dist && npm install && npm run serve');
console.log('   or');
console.log('   cd dist && python3 -m http.server 8000'); 