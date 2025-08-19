#!/bin/bash

# Share Contact App - Quick Deploy Script
echo "🚀 Share Contact App - Quick Deploy"
echo "=================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Make sure you're in the share-contact-app directory."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run tests
echo "🧪 Running tests..."
npm run test:all

# Build for production
echo "🔨 Building for production..."
npm run build-pwa

# Show deployment options
echo ""
echo "✅ Build complete! Choose your deployment option:"
echo ""
echo "1. GitHub Pages:"
echo "   npm run deploy"
echo ""
echo "2. Netlify:"
echo "   npx netlify deploy --prod --dir=build"
echo ""
echo "3. Vercel:"
echo "   npx vercel --prod"
echo ""
echo "4. Local test:"
echo "   npx serve -s build"
echo ""
echo "📁 Build folder: ./build"
echo "🌐 Your app is ready to deploy!" 