package com.aicallassistant;

import android.content.Context;
import android.telephony.PhoneStateListener;
import android.telephony.TelephonyManager;
import android.util.Log;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Callback;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class CallDetectionModule extends ReactContextBaseJavaModule {
    private static final String TAG = "CallDetectionModule";
    private final ReactApplicationContext reactContext;
    private TelephonyManager telephonyManager;
    private CallStateListener callStateListener;

    public CallDetectionModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return "CallDetectionModule";
    }

    @ReactMethod
    public void startListening() {
        Log.d(TAG, "Starting call detection");
        telephonyManager = (TelephonyManager) reactContext.getSystemService(Context.TELEPHONY_SERVICE);
        callStateListener = new CallStateListener();
        
        if (telephonyManager != null && callStateListener != null) {
            telephonyManager.listen(callStateListener, PhoneStateListener.LISTEN_CALL_STATE);
            Log.d(TAG, "Call detection started successfully");
        }
    }

    @ReactMethod
    public void stopListening() {
        Log.d(TAG, "Stopping call detection");
        if (telephonyManager != null && callStateListener != null) {
            telephonyManager.listen(callStateListener, PhoneStateListener.LISTEN_NONE);
            Log.d(TAG, "Call detection stopped successfully");
        }
    }

    private class CallStateListener extends PhoneStateListener {
        @Override
        public void onCallStateChanged(int state, String phoneNumber) {
            switch (state) {
                case TelephonyManager.CALL_STATE_RINGING:
                    Log.d(TAG, "Incoming call from: " + phoneNumber);
                    sendEventToJS("onCallReceived", phoneNumber);
                    break;
                case TelephonyManager.CALL_STATE_OFFHOOK:
                    Log.d(TAG, "Call answered");
                    break;
                case TelephonyManager.CALL_STATE_IDLE:
                    Log.d(TAG, "Call ended");
                    sendEventToJS("onCallDisconnected", phoneNumber);
                    break;
            }
        }
    }

    private void sendEventToJS(String eventName, String params) {
        if (reactContext.hasActiveCatalystInstance()) {
            reactContext
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                .emit(eventName, params);
        }
    }
}