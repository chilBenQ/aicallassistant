# AICallAssistant/build-with-docker.ps1
# 使用 Docker 构建 Android APK 的完整脚本

Write-Host "🚀 开始使用 Docker 构建 Android APK..." -ForegroundColor Green

# 1. 构建 Docker 镜像
Write-Host "📦 构建 Android 构建环境镜像..." -ForegroundColor Yellow
docker build -t aicallassistant-builder .

# 2. 运行容器并执行构建
Write-Host "🔨 执行 APK 构建..." -ForegroundColor Yellow
docker run --rm -v ${PWD}:/workspace aicallassistant-builder bash -c "
cd /workspace &&
chmod +x ./gradlew &&
./gradlew assembleRelease
"

# 3. 检查构建结果
if (Test-Path "android/app/build/outputs/apk/release/app-release.apk") {
    Write-Host "✅ APK 构建成功！" -ForegroundColor Green
    Write-Host "📁 APK 位置: android/app/build/outputs/apk/release/app-release.apk" -ForegroundColor Cyan
    $apkSize = (Get-Item "android/app/build/outputs/apk/release/app-release.apk").Length
    Write-Host "📊 APK 大小: $($apkSize / 1MB) MB" -ForegroundColor Cyan
} else {
    Write-Host "❌ APK 构建失败！" -ForegroundColor Red
}

Write-Host "🎉 构建过程完成！" -ForegroundColor Green