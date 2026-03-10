import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface CallInfo {
  phoneNumber: string;
  callTime: Date;
  duration: number;
  isSpam: boolean;
}

export class AIAssistantService {
  private static instance: AIAssistantService;
  
  private constructor() {}
  
  public static getInstance(): AIAssistantService {
    if (!AIAssistantService.instance) {
      AIAssistantService.instance = new AIAssistantService();
    }
    return AIAssistantService.instance;
  }
  
  // 检测是否为垃圾号码
  async detectSpamCall(phoneNumber: string): Promise<boolean> {
    // 简单的垃圾号码检测逻辑
    // 实际应用中可以集成第三方API或本地数据库
    const spamPatterns = [
      /^\d{10,}$/, // 纯数字长号码
      /^1\d{10}$/, // 1开头的11位号码（中国手机号）
      /spam|marketing|advertising|promo/i, // 包含垃圾电话关键词
      /^00\d+$/, // 国际号码前缀
      /^400\d{7}$/, // 400开头的客服号码（可能为营销）
    ];
    
    return spamPatterns.some(pattern => pattern.test(phoneNumber));
  }
  
  // 处理来电
  async handleIncomingCall(phoneNumber: string, callDuration: number): Promise<void> {
    try {
      const isSpam = await this.detectSpamCall(phoneNumber);
      
      const callInfo: CallInfo = {
        phoneNumber,
        callTime: new Date(),
        duration: callDuration,
        isSpam
      };
      
      // 保存通话记录
      await this.saveCallRecord(callInfo);
      
      // 根据类型处理
      if (isSpam) {
        // 标记为垃圾电话
        await this.markAsSpam(phoneNumber);
        console.log(`标记垃圾号码: ${phoneNumber}`);
      }
      
    } catch (error) {
      console.error('处理来电失败:', error);
    }
  }
  
  // 保存通话记录
  private async saveCallRecord(callInfo: CallInfo): Promise<void> {
    try {
      const existingRecords = await AsyncStorage.getItem('call_records');
      const records = existingRecords ? JSON.parse(existingRecords) : [];
      records.push(callInfo);
      await AsyncStorage.setItem('call_records', JSON.stringify(records));
    } catch (error) {
      console.error('保存通话记录失败:', error);
    }
  }
  
  // 标记垃圾号码
  private async markAsSpam(phoneNumber: string): Promise<void> {
    try {
      const existingSpam = await AsyncStorage.getItem('spam_numbers');
      const spamNumbers = existingSpam ? JSON.parse(existingSpam) : [];
      if (!spamNumbers.includes(phoneNumber)) {
        spamNumbers.push(phoneNumber);
        await AsyncStorage.setItem('spam_numbers', JSON.stringify(spamNumbers));
      }
    } catch (error) {
      console.error('标记垃圾号码失败:', error);
    }
  }
  
  // 获取通话记录
  async getCallRecords(): Promise<CallInfo[]> {
    try {
      const records = await AsyncStorage.getItem('call_records');
      return records ? JSON.parse(records) : [];
    } catch (error) {
      console.error('获取通话记录失败:', error);
      return [];
    }
  }
  
  // 获取垃圾号码列表
  async getSpamNumbers(): Promise<string[]> {
    try {
      const spamNumbers = await AsyncStorage.getItem('spam_numbers');
      return spamNumbers ? JSON.parse(spamNumbers) : [];
    } catch (error) {
      console.error('获取垃圾号码列表失败:', error);
      return [];
    }
  }
}