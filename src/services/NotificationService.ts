import { Notifications } from 'react-native-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

export class NotificationService {
  static async initialize() {
    // 请求通知权限
    await Notifications.registerRemoteNotifications();
    
    // 设置通知类别
    await Notifications.setCategories([
      {
        id: 'call-assistant',
        actions: [
          {
            id: 'accept-ai',
            title: 'AI接听',
            behavior: 'default'
          },
          {
            id: 'decline',
            title: '拒接',
            behavior: 'destructive'
          }
        ]
      }
    ]);
  }

  static async showCallNotification(
    phoneNumber: string,
    contactName?: string,
    isSpam?: boolean
  ) {
    const title = isSpam ? '垃圾电话' : '来电';
    const body = contactName || phoneNumber;
    
    if (isSpam) {
      // 自动标记为垃圾电话
      await this.markAsSpam(phoneNumber);
      return;
    }

    // 显示智能通知
    Notifications.postLocalNotification({
      title,
      body,
      sound: 'default',
      category: 'call-assistant',
      userInfo: {
        phoneNumber,
        contactName
      }
    });
  }

  static async showDeliveryNotification(
    deliveryInfo: {
      courier: string;
      trackingNumber: string;
      estimatedTime: string;
    }
  ) {
    const { courier, trackingNumber, estimatedTime } = deliveryInfo;
    
    Notifications.postLocalNotification({
      title: '快递到达',
      body: `${courier} 快递 ${trackingNumber}\n预计: ${estimatedTime}`,
      sound: 'default',
      category: 'delivery',
      userInfo: {
        courier,
        trackingNumber,
        estimatedTime
      }
    });

    // 创建提醒事项
    await this.createDeliveryReminder(deliveryInfo);
  }

  private static async markAsSpam(phoneNumber: string) {
    const spamNumbers = await AsyncStorage.getItem('spam_numbers');
    const numbers = spamNumbers ? JSON.parse(spamNumbers) : [];
    
    if (!numbers.includes(phoneNumber)) {
      numbers.push(phoneNumber);
      await AsyncStorage.setItem('spam_numbers', JSON.stringify(numbers));
    }
  }

  private static async createDeliveryReminder(
    deliveryInfo: {
      courier: string;
      trackingNumber: string;
      estimatedTime: string;
    }
  ) {
    // 这里可以集成到系统提醒或日历
    const reminder = {
      title: `取快递 - ${deliveryInfo.courier}`,
      description: `快递单号: ${deliveryInfo.trackingNumber}`,
      time: new Date(deliveryInfo.estimatedTime).getTime(),
      type: 'delivery'
    };

    const reminders = await AsyncStorage.getItem('delivery_reminders');
    const allReminders = reminders ? JSON.parse(reminders) : [];
    allReminders.push(reminder);
    await AsyncStorage.setItem('delivery_reminders', JSON.stringify(allReminders));
  }
}