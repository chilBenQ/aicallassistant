#!/bin/bash
# AI Call Assistant APK Build Script

echo "🚀 Starting APK build process..."

# Navigate to project directory
cd "$(dirname "$0")"

# Clean previous builds
echo "🧹 Cleaning previous builds..."
./gradlew clean

# Build release APK
echo "🏗️ Building release APK..."
./gradlew assembleRelease

# Check if build was successful
if [ -f "android/app/build/outputs/apk/release/app-release.apk" ]; then
    echo "✅ APK build successful!"
    echo "📁 APK location: android/app/build/outputs/apk/release/app-release.apk"
    echo "📱 Size: $(du -h android/app/build/outputs/apk/release/app-release.apk | cut -f1)"
else
    echo "❌ APK build failed!"
    exit 1
fi

echo "🎉 AI Call Assistant APK ready for installation!"