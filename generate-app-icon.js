const fs = require('fs');
const path = require('path');

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, 'dist', 'icons');
if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate a modern app icon SVG
const appIconSVG = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <!-- Background gradient -->
  <defs>
    <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.95" />
      <stop offset="100%" style="stop-color:#f8fafc;stop-opacity:0.95" />
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000000" flood-opacity="0.3"/>
    </filter>
  </defs>
  
  <!-- Background circle -->
  <circle cx="256" cy="256" r="240" fill="url(#bgGradient)" filter="url(#shadow)"/>
  
  <!-- Main card background -->
  <rect x="120" y="140" width="272" height="232" rx="20" fill="url(#cardGradient)" stroke="#ffffff" stroke-width="2"/>
  
  <!-- Contact card elements -->
  <!-- Profile circle -->
  <circle cx="200" cy="200" r="25" fill="#667eea"/>
  <text x="200" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="white">👤</text>
  
  <!-- Name line -->
  <rect x="240" y="185" width="120" height="8" rx="4" fill="#374151"/>
  
  <!-- Email line -->
  <rect x="240" y="205" width="100" height="6" rx="3" fill="#6b7280"/>
  
  <!-- Phone line -->
  <rect x="240" y="220" width="80" height="6" rx="3" fill="#6b7280"/>
  
  <!-- Share button -->
  <rect x="160" y="280" width="192" height="40" rx="20" fill="#10b981" stroke="#ffffff" stroke-width="1"/>
  <text x="256" y="305" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="white">SHARE CONTACT</text>
  
  <!-- Share icon -->
  <circle cx="180" cy="300" r="8" fill="white" opacity="0.9"/>
  <path d="M 175 300 L 185 300 M 180 295 L 180 305" stroke="white" stroke-width="2" stroke-linecap="round"/>
  
  <!-- Video camera icon -->
  <circle cx="332" cy="300" r="8" fill="white" opacity="0.9"/>
  <rect x="328" y="296" width="8" height="8" rx="2" fill="none" stroke="white" stroke-width="1.5"/>
  <circle cx="330" cy="300" r="2" fill="white"/>
  
  <!-- Decorative elements -->
  <circle cx="100" cy="120" r="8" fill="#ffffff" opacity="0.3"/>
  <circle cx="412" cy="380" r="12" fill="#ffffff" opacity="0.2"/>
  <circle cx="380" cy="100" r="6" fill="#ffffff" opacity="0.4"/>
  
  <!-- App name -->
  <text x="256" y="420" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="white">Share Contact</text>
</svg>
`;

// Generate a simplified version for smaller sizes
const simpleIconSVG = `
<svg width="192" height="192" viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="simpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background circle -->
  <circle cx="96" cy="96" r="90" fill="url(#simpleGradient)"/>
  
  <!-- Contact card -->
  <rect x="45" y="52" width="102" height="88" rx="12" fill="white" opacity="0.95"/>
  
  <!-- Profile icon -->
  <circle cx="70" cy="75" r="12" fill="#667eea"/>
  <text x="70" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="white">👤</text>
  
  <!-- Lines -->
  <rect x="90" y="70" width="45" height="4" rx="2" fill="#374151"/>
  <rect x="90" y="80" width="35" height="3" rx="1.5" fill="#6b7280"/>
  <rect x="90" y="88" width="30" height="3" rx="1.5" fill="#6b7280"/>
  
  <!-- Share button -->
  <rect x="60" y="105" width="72" height="24" rx="12" fill="#10b981"/>
  <text x="96" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="white">SHARE</text>
</svg>
`;

// Write the SVG files
fs.writeFileSync(path.join(iconsDir, 'app-icon.svg'), appIconSVG);
fs.writeFileSync(path.join(iconsDir, 'app-icon-simple.svg'), simpleIconSVG);

// Create a simple PNG placeholder (base64 encoded minimal icon)
const pngPlaceholder = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');

// Write placeholder PNG files
fs.writeFileSync(path.join(iconsDir, 'app-icon-192.png'), pngPlaceholder);
fs.writeFileSync(path.join(iconsDir, 'app-icon-512.png'), pngPlaceholder);

console.log('✅ App icons generated successfully!');
console.log('📁 Files created:');
console.log('   - dist/icons/app-icon.svg (512x512 - main icon)');
console.log('   - dist/icons/app-icon-simple.svg (192x192 - simple version)');
console.log('   - dist/icons/app-icon-192.png (placeholder)');
console.log('   - dist/icons/app-icon-512.png (placeholder)');
console.log('');
console.log('🎨 Icon Design Features:');
console.log('   - Modern gradient background (purple to blue)');
console.log('   - Clean contact card design');
console.log('   - Professional typography');
console.log('   - Share and video icons');
console.log('   - Perfect for taskbar and app launcher');
console.log('');
console.log('💡 To use these icons:');
console.log('   1. Replace the placeholder PNGs with actual PNG versions');
console.log('   2. Update manifest.json to reference the new icons');
console.log('   3. The SVG versions can be used directly in modern browsers'); 