#!/usr/bin/env node

/**
 * Generate PWA Icons for Share Contact App
 */

const fs = require('fs');
const path = require('path');

console.log('🎨 Generating PWA icons...');

// Create a simple SVG icon that can be converted to PNG
function createSVGIcon(size) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ef4444;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#dc2626;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#grad)" rx="20"/>
  <text x="${size/2}" y="${size/2}" font-family="Arial, sans-serif" font-size="${size/3}" font-weight="bold" text-anchor="middle" dominant-baseline="middle" fill="white">📱</text>
</svg>`;
}

// Create icons directory if it doesn't exist
const iconsDir = './icons';
if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir);
}

// Generate 192x192 icon
const icon192 = createSVGIcon(192);
fs.writeFileSync(path.join(iconsDir, 'icon-192x192.svg'), icon192);
console.log('✅ Generated icon-192x192.svg');

// Generate 512x512 icon
const icon512 = createSVGIcon(512);
fs.writeFileSync(path.join(iconsDir, 'icon-512x512.svg'), icon512);
console.log('✅ Generated icon-512x512.svg');

// Create a simple PNG placeholder (base64 encoded minimal PNG)
const minimalPNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');

fs.writeFileSync(path.join(iconsDir, 'icon-192x192.png'), minimalPNG);
fs.writeFileSync(path.join(iconsDir, 'icon-512x512.png'), minimalPNG);
console.log('✅ Generated PNG placeholders');

console.log('\n📝 Note: The PNG files are placeholders.');
console.log('💡 For production, convert the SVG files to PNG using:');
console.log('   - Online converters (like convertio.co)');
console.log('   - Image editing software (like GIMP, Photoshop)');
console.log('   - Command line tools (like ImageMagick)');

console.log('\n🎉 Icon generation completed!'); 