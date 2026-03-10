import 'react-native';
import { NotificationService } from '../src/services/NotificationService';

// Mock notification service
jest.mock('react-native-notifications', () => ({
  Notifications: {
    events: () => ({
      registerNotificationReceivedForeground: jest.fn(),
      registerNotificationOpened: jest.fn(),
    }),
    postLocalNotification: jest.fn(),
  },
}));

describe('Notification Integration Tests', () => {
  let notificationService: NotificationService;

  beforeEach(() => {
    notificationService = NotificationService.getInstance();
  });

  test('should show spam notification correctly', async () => {
    const phoneNumber = '+86-138****1234';
    
    // Call the spam notification method
    notificationService.showSpamNotification(phoneNumber);
    
    // Verify that the notification was posted
    expect(require('react-native-notifications').Notifications.postLocalNotification)
      .toHaveBeenCalledWith(expect.objectContaining({
        title: '垃圾电话',
        body: expect.stringContaining(phoneNumber),
      }));
  });

  test('should show incoming call notification correctly', async () => {
    const phoneNumber = '+86-139****5678';
    const title = '来电提醒';
    const body = '点击接听或让AI助手处理';
    
    notificationService.showIncomingCallNotification(phoneNumber, title, body);
    
    expect(require('react-native-notifications').Notifications.postLocalNotification)
      .toHaveBeenCalledWith(expect.objectContaining({
        title,
        body,
        userInfo: expect.objectContaining({
          phoneNumber,
        }),
      }));
  });

  test('should show AI assistant notification correctly', async () => {
    const phoneNumber = '+86-139****5678';
    
    notificationService.showAIAssistantNotification(phoneNumber);
    
    expect(require('react-native-notifications').Notifications.postLocalNotification)
      .toHaveBeenCalledWith(expect.objectContaining({
        title: 'AI助手已介入',
        body: expect.stringContaining(phoneNumber),
      }));
  });

  test('should handle notification errors gracefully', async () => {
    // Simulate an error in notification posting
    const originalPost = require('react-native-notifications').Notifications.postLocalNotification;
    require('react-native-notifications').Notifications.postLocalNotification = jest.fn(() => {
      throw new Error('Notification failed');
    });
    
    console.error = jest.fn(); // Mock console.error
    
    try {
      notificationService.showSpamNotification('+86-138****1234');
    } catch (error) {
      // Should not throw, should handle gracefully
    }
    
    expect(console.error).toHaveBeenCalled();
    
    // Restore original function
    require('react-native-notifications').Notifications.postLocalNotification = originalPost;
  });
});