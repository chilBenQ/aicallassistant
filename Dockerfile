FROM openjdk:17-jdk

# 安装 Android SDK
RUN apt-get update && apt-get install -y \
    wget \
    unzip \
    git \
    && rm -rf /var/lib/apt/lists/*

# 下载 Android SDK
RUN mkdir -p /opt/android-sdk
WORKDIR /opt/android-sdk

# 下载命令行工具
RUN wget -O cmdline-tools.zip https://dl.google.com/android/repository/commandlinetools-linux-9477386_latest.zip
RUN unzip cmdline-tools.zip
RUN mv cmdline-tools latest

# 设置环境变量
ENV ANDROID_HOME=/opt/android-sdk
ENV PATH=$PATH:$ANDROID_HOME/latest/bin:$ANDROID_HOME/platform-tools

# 接受许可证
RUN yes | sdkmanager --licenses

# 安装必要的 SDK 组件
RUN sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"

# 复制项目文件
WORKDIR /app
COPY . .

# 构建 APK
RUN chmod +x ./gradlew
RUN ./gradlew assembleRelease

# 输出 APK
CMD cp /app/android/app/build/outputs/apk/release/app-release.apk /app/ && echo "APK generated successfully!"