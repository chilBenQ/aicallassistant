import { PermissionsAndroid, Platform } from 'react-native';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

export async function requestCallPermissions(): Promise<boolean> {
  if (Platform.OS === 'android') {
    try {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
        PermissionsAndroid.PERMISSIONS.ANSWER_PHONE_CALLS,
        PermissionsAndroid.PERMISSIONS.READ_CALL_LOG,
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      ];
      
      const granted = await PermissionsAndroid.requestMultiple(permissions);
      
      return Object.values(granted).every(
        status => status === PermissionsAndroid.RESULTS.GRANTED
      );
    } catch (error) {
      console.error('Permission request failed:', error);
      return false;
    }
  }
  return true;
}

export async function checkCallPermissions(): Promise<boolean> {
  if (Platform.OS === 'android') {
    const permissionStatus = await check(PERMISSIONS.ANDROID.READ_PHONE_STATE);
    return permissionStatus === RESULTS.GRANTED;
  }
  return true;
}