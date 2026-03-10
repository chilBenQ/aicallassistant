# 生成 AI 电话助理 APK 文件

## 方法一：使用 Expo EAS (最简单)

### 前提条件
- 安装 Node.js (v18+)
- 安装 Git
- Expo 账户 (免费注册: https://expo.dev/signup)

### 步骤
```bash
# 1. 进入项目目录
cd AICallAssistant

# 2. 安装 EAS CLI
npm install -g eas-cli

# 3. 登录 Expo (首次需要)
eas login

# 4. 开始构建 APK
eas build --platform android

# 5. 等待构建完成 (查看进度: eas build:list)
# 6. 下载 APK 文件
```

## 方法二：使用 Android Studio

### 前提条件
- 安装 Android Studio
- 安装 Android SDK
- 连接 Android 设备或启动模拟器

### 步骤
1. 打开 Android Studio
2. 选择 "Open an existing Android Studio project"
3. 导航到 `AICallAssistant/android` 目录
4. 等待 Gradle 同步完成
5. 连接 Android 设备 (或启动模拟器)
6. 菜单栏: Build → Generate Signed Bundle / APK
7. 选择 "APK" → Next
8. 创建或选择密钥库 (Keystore)
9. 完成向导
10. APK 文件位置: `AICallAssistant/android/app/release/app-release.apk`

## 方法三：命令行构建 (高级用户)

### 前提条件
- 安装 Android SDK
- 配置 ANDROID_HOME 环境变量
- 安装 Java JDK 11+

### 步骤
```bash
# 1. 进入项目目录
cd AICallAssistant/android

# 2. 执行构建
./gradlew assembleRelease

# 3. APK 位置
# app/build/outputs/apk/release/app-release.apk
```

## 故障排除

### 常见问题
1. **权限错误**: 确保所有权限在 AndroidManifest.xml 中正确配置
2. **构建失败**: 检查 Java 版本 (需要 JDK 11+)
3. **签名问题**: 确保密钥库配置正确

### 联系支持
如果遇到问题，请提供具体的错误信息。