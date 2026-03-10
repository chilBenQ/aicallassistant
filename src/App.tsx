import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import CallDetectionService from './services/CallDetectionService';
import { AIAssistantService } from './services/AIAssistantService';
import NotificationService from './services/NotificationService';

const App = () => {
  const [isListening, setIsListening] = useState(false);
  const [callHistory, setCallHistory] = useState<any[]>([]);

  useEffect(() => {
    // 请求必要的权限
    requestPermissions();
    
    // 初始化服务
    const callDetection = CallDetectionService.getInstance();
    const aiAssistant = AIAssistantService.getInstance();
    const notificationService = NotificationService.getInstance();

    // 设置来电处理回调
    callDetection.setOnCallReceived(async (phoneNumber: string) => {
      console.log('检测到来电:', phoneNumber);
      
      // 检测是否为垃圾号码
      const isSpam = await aiAssistant.detectSpamCall(phoneNumber);
      
      if (isSpam) {
        // 自动拒接垃圾电话并标记
        await aiAssistant.markAsSpam(phoneNumber);
        notificationService.showNotification(
          '垃圾电话',
          `已自动拒接并标记 ${phoneNumber} 为垃圾号码`
        );
      } else {
        // 显示智能通知，让用户选择是否让AI助手介入
        notificationService.showSmartNotification(
          '来电提醒',
          `来自 ${phoneNumber} 的电话`,
          phoneNumber
        );
      }
    });

    callDetection.setOnCallDisconnected(() => {
      console.log('通话结束');
      // 刷新通话记录
      loadCallHistory();
    });

    // 开始监听
    callDetection.startListening();
    setIsListening(true);

    return () => {
      callDetection.stopListening();
    };
  }, []);

  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        const permissions = [
          PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
          PermissionsAndroid.PERMISSIONS.ANSWER_PHONE_CALLS,
          PermissionsAndroid.PERMISSIONS.CALL_PHONE,
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        ];
        
        const granted = await PermissionsAndroid.requestMultiple(permissions);
        console.log('权限请求结果:', granted);
      } catch (error) {
        console.error('权限请求失败:', error);
      }
    }
  };

  const loadCallHistory = async () => {
    try {
      const aiAssistant = AIAssistantService.getInstance();
      const records = await aiAssistant.getCallRecords();
      setCallHistory(records);
    } catch (error) {
      console.error('加载通话记录失败:', error);
    }
  };

  const handleAIAssistantIntervention = async (phoneNumber: string) => {
    // AI助手介入逻辑
    Alert.alert(
      'AI助手已介入',
      `正在与 ${phoneNumber} 进行智能对话...`,
      [{ text: '确定' }]
    );
    
    // 这里可以集成实际的AI语音对话功能
    // 目前先模拟AI助手处理
    setTimeout(async () => {
      const aiAssistant = AIAssistantService.getInstance();
      await aiAssistant.handleIncomingCall(phoneNumber, 30); // 模拟30秒通话
      Alert.alert('AI助手完成', '已记录通话内容并生成摘要');
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <View style={styles.header}>
          <Text style={styles.title}>AI电话助理</Text>
          <Text style={styles.status}>
            {isListening ? '监听页面中...' : '未监听'}
          </Text>
        </View>
        
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>功能说明:</Text>
          <Text style={styles.featureItem}>
            • 自动检测垃圾/营销电话
          </Text>
          <Text style={styles.featureItem}>
            • 智能通知，可选择AI助手介入
          </Text>
          <Text style={styles.featureItem}>
            • 自动记录和标记通话
          </Text>
          
          <Text style={styles.sectionTitle}>通话记录 ({callHistory.length})</Text>
          {callHistory.map((record, index) => (
            <View key={index} style={styles.recordItem}>
              <Text>{record.phoneNumber}</Text>
              <Text style={record.isSpam ? styles.spamText : styles.normalText}>
                {record.isSpam ? '垃圾电话' : '正常通话'}
              </Text>
              <Text>{new Date(record.callTime).toLocaleString()}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  status: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  featureItem: {
    fontSize: 14,
    marginBottom: 5,
    color: '#555',
  },
  recordItem: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  spamText: {
    color: '#ff4444',
    fontWeight: 'bold',
  },
  normalText: {
    color: '#4444ff',
  },
});

export default App;