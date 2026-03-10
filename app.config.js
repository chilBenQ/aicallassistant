module.exports = {
  expo: {
    name: "AI电话助理",
    slug: "aicallassistant",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      },
      package: "com.aicallassistant"
    },
    web: {
      favicon: "./assets/favicon.png"
    },
    plugins: [
      [
        "@config-plugins/react-native-call-detection",
        {
          "androidPermission": "READ_PHONE_STATE"
        }
      ]
    ]
  }
};