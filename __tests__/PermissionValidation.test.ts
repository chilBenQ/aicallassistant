// AICallAssistant/__tests__/PermissionValidation.test.ts
import { PermissionsAndroid } from 'react-native';
import { requestPermissions } from '../src/permissions';

describe('Permission Validation Test', () => {
  test('should request all necessary permissions', async () => {
    console.log('🔐 测试权限请求...');
    
    // Mock the permission request
    jest.spyOn(PermissionsAndroid, 'requestMultiple').mockResolvedValue({
      'android.permission.READ_PHONE_STATE': 'granted',
      'android.permission.ANSWER_PHONE_CALLS': 'granted',
      'android.permission.CALL_PHONE': 'granted',
      'android.permission.POST_NOTIFICATIONS': 'granted',
    });
    
    const result = await requestPermissions();
    
    expect(result).toBeTruthy();
    console.log('✅ 所有权限请求成功！');
  });

  test('should handle permission denial gracefully', async () => {
    console.log('🛡️ 测试权限拒绝处理...');
    
    jest.spyOn(PermissionsAndroid, 'requestMultiple').mockResolvedValue({
      'android.permission.READ_PHONE_STATE': 'denied',
      'android.permission.ANSWER_PHONE_CALLS': 'denied',
      'android.permission.CALL_PHONE': 'granted',
      'android.permission.POST_NOTIFICATIONS': 'granted',
    });
    
    const result = await requestPermissions();
    
    // Should still return true as some permissions are granted
    expect(result).toBeTruthy();
    console.log('✅ 权限拒绝处理正常！');
  });
});