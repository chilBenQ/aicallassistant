import { NativeModules, NativeEventEmitter, Platform } from 'react-native';

const LINKING_ERROR =
  `The package 'react-native-call-detection' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not trying to use hot reloading while the app is in background\n';

const CallDetectionNativeModule = NativeModules.CallDetectionModule
  ? NativeModules.CallDetectionModule
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

export const callDetectionEmitter = new NativeEventEmitter(CallDetectionNativeModule);

export default CallDetectionNativeModule;