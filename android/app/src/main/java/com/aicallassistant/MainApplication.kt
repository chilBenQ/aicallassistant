package com.aicallassistant

import android.app.Application
import android.Manifest
import android.content.pm.PackageManager
import androidx.core.content.ContextCompat
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import com.aicallassistant.CallDetectionPackage

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // add(MyReactNativePackage())
        },
    )
  }

  override fun onCreate() {
    super.onCreate()
    loadReactNative(this)
    
    // Request necessary permissions on app startup
    requestPhonePermissions()
  }
  
  private fun requestPhonePermissions() {
    // Check and request phone permissions
    if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) 
        != PackageManager.PERMISSION_GRANTED) {
      // Permission will be requested at runtime when needed
    }
    
    if (ContextCompat.checkSelfPermission(this, Manifest.permission.CALL_PHONE) 
        != PackageManager.PERMISSION_GRANTED) {
      // Permission will be requested at runtime when needed
    }
    
    if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_CALL_LOG) 
        != PackageManager.PERMISSION_GRANTED) {
      // Permission will be requested at runtime when needed
    }
  }
}