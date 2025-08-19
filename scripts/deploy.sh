#!/bin/bash

# Share Contact App Deployment Script
echo "🚀 Starting Share Contact App Deployment..."

# Build the app
echo "📦 Building the app..."
npm run build-pwa

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed!"
    exit 1
fi

# Run tests
echo "🧪 Running tests..."
npm run test:all

if [ $? -eq 0 ]; then
    echo "✅ Tests passed!"
else
    echo "❌ Tests failed!"
    exit 1
fi

echo "🎉 Deployment ready!"
echo ""
echo "📋 Next steps:"
echo "1. For Netlify: Drag and drop the 'build' folder to Netlify"
echo "2. For Vercel: Run 'vercel --prod'"
echo "3. For GitHub Pages: Push to main branch (GitHub Actions will deploy)"
echo "4. For AWS S3: Upload build folder contents to S3 bucket"
echo ""
echo "📁 Build folder: ./build"
echo "🌐 Local test: npx serve -s build" 