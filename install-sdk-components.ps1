# Install necessary Android SDK components
$ANDROID_HOME = "$pwd\android-sdk"
$CMDLINE_TOOLS = "$ANDROID_HOME\cmdline-tools\latest"

# Accept licenses
$licenseDir = "$ANDROID_HOME\licenses"
if (!(Test-Path $licenseDir)) {
    New-Item -ItemType Directory -Path $licenseDir
}
Set-Content -Path "$licenseDir\android-sdk-license" -Value "24333f8a63b6825ea9c5514f83c2829b004d1fee"

# Install required packages
& "$CMDLINE_TOOLS\bin\sdkmanager.bat" "platform-tools" "platforms;android-34" "build-tools;34.0.0" "ndk;25.1.8335627"