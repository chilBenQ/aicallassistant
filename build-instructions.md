# AI 电话助理 - APK 构建指南

## 方法1: Android Studio (推荐)

### 步骤:
1. 打开 Android Studio
2. 选择 "Open an existing Android Studio project"
3. 导航到 `AICallAssistant/android` 目录
4. 等待 Gradle 同步完成
5. 连接 Android 设备或启动模拟器
6. 点击菜单: **Build → Generate Signed Bundle / APK**
7. 选择 **APK** → **Next**
8. 创建新的密钥库或使用现有密钥库
9. 完成向导，APK 将生成在 `android/app/release/` 目录

## 方法2: 命令行构建

### 先决条件:
- Java JDK 11+
- Android SDK
- Gradle

### 步骤:
```bash
cd AICallAssistant
./gradlew assembleRelease
```

生成的 APK 位置: `android/app/build/outputs/apk/release/app-release.apk`

## 方法3: 使用 EAS Build (Expo)

### 步骤:
1. 安装 EAS CLI: `npm install -g eas-cli`
2. 登录 Expo: `eas login`
3. 配置项目: `eas build:configure`
4. 启动构建: `eas build --platform android --profile release`

## 故障排除

### 常见问题:
- **Gradle sync failed**: 确保 Android SDK 路径正确
- **Permission denied**: 在 Windows 上以管理员身份运行
- **Java version error**: 确保使用 JDK 11+

### 依赖检查:
- Node.js 18+
- npm 8+
- Android SDK 30+