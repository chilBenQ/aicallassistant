# AI电话助理 - EAS 构建脚本
Write-Host "🚀 开始 Expo EAS 云端构建..." -ForegroundColor Green

# 检查 EAS CLI 是否已安装
$easInstalled = Get-Command eas -ErrorAction SilentlyContinue
if (-not $easInstalled) {
    Write-Host "📦 安装 EAS CLI..." -ForegroundColor Yellow
    npm install -g eas-cli
}

# 进入项目目录
Set-Location AICallAssistant

# 检查是否已登录
Write-Host "🔍 检查 Expo 登录状态..." -ForegroundColor Cyan
eas whoami

# 如果未登录，提示用户登录
if ($LASTEXITCODE -ne 0) {
    Write-Host "🔑 请先登录 Expo 账户:" -ForegroundColor Red
    Write-Host "运行命令: eas login" -ForegroundColor Yellow
    exit 1
}

# 启动构建
Write-Host "🏗️  启动云端构建..." -ForegroundColor Green
eas build --platform android

Write-Host "✅ 构建命令已启动！" -ForegroundColor Green
Write-Host "⏳ 请等待 10-15 分钟，构建完成后会提供下载链接" -ForegroundColor Yellow