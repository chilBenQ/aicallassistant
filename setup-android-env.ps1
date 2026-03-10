# Android Development Environment Setup
$ANDROID_HOME = "$pwd\android-sdk"
$PATH = "$ANDROID_HOME\cmdline-tools\latest\bin;$ANDROID_HOME\platform-tools;$PATH"

# Set environment variables
[Environment]::SetEnvironmentVariable("ANDROID_HOME", $ANDROID_HOME, "User")
[Environment]::SetEnvironmentVariable("PATH", $PATH, "User")

Write-Host "Android environment configured:"
Write-Host "ANDROID_HOME: $ANDROID_HOME"
Write-Host "PATH updated with Android tools"