import { NativeEventEmitter, NativeModules } from 'react-native';
import { AIAssistantService } from './AIAssistantService';
import { NotificationService } from './NotificationService';
import CallDetectionNativeModule from '../modules/CallDetectionNativeModule';

class CallDetectionService {
  private static instance: CallDetectionService;
  private eventEmitter: NativeEventEmitter;
  private aiAssistant: AIAssistantService;
  private notificationService: NotificationService;
  private callStartTime: Date | null = null;
  private currentPhoneNumber: string = '';
  private userResponseTimeout: number = 15000; // 15秒未接听则AI介入

  private constructor() {
    this.eventEmitter = new NativeEventEmitter(NativeModules.CallDetectionModule);
    this.aiAssistant = AIAssistantService.getInstance();
    this.notificationService = NotificationService.getInstance();
    
    // 监听原生模块事件
    this.eventEmitter.addListener('onCallReceived', this.handleIncomingCall.bind(this));
    this.eventEmitter.addListener('onCallDisconnected', this.handleCallDisconnected.bind(this));
  }

  public static getInstance(): CallDetectionService {
    if (!CallDetectionService.instance) {
      CallDetectionService.instance = new CallDetectionService();
    }
    return CallDetectionService.instance;
  }

  public startListening() {
    // 启动原生来电检测
    CallDetectionNativeModule.startCallDetection()
      .then(() => console.log('Call detection started successfully'))
      .catch((error: any) => console.error('Failed to start call detection:', error));
  }

  public stopListening() {
    CallDetectionNativeModule.stopCallDetection()
      .then(() => console.log('Call detection stopped successfully'))
      .catch((error: any) => console.error('Failed to stop call detection:', error));
  }

  private async handleIncomingCall(phoneNumber: string) {
    console.log('Detected incoming call:', phoneNumber);
    this.currentPhoneNumber = phoneNumber;
    this.callStartTime = new Date();
    
    try {
      // 立即检测是否为垃圾号码
      const isSpam = await this.aiAssistant.detectSpamCall(phoneNumber);
      
      if (isSpam) {
        // 自动拒接垃圾号码
        await this.autoRejectSpamCall(phoneNumber);
        return;
      }
      
      // 显示智能通知，等待用户响应
      this.showSmartNotification(phoneNumber);
      
      // 设置超时定时器，如果用户未接听则AI介入
      setTimeout(() => {
        if (this.callStartTime) {
          const callDuration = Date.now() - this.callStartTime.getTime();
          if (callDuration >= this.userResponseTimeout) {
            this.triggerAIAssistant(phoneNumber);
          }
        }
      }, this.userResponseTimeout);
    } catch (error) {
      console.error('Error handling incoming call:', error);
      // 即使出错也显示基本通知
      this.showBasicNotification(phoneNumber);
    }
  }

  private async autoRejectSpamCall(phoneNumber: string) {
    try {
      console.log(`自动拒接垃圾号码: ${phoneNumber}`);
      await this.aiAssistant.markAsSpam(phoneNumber);
      this.notificationService.showSpamNotification(phoneNumber);
      
      // 调用原生模块拒接电话
      await CallDetectionNativeModule.rejectCall();
    } catch (error) {
      console.error('Failed to reject spam call:', error);
      this.notificationService.showErrorNotification('拒接失败，请手动处理');
    }
  }

  private showSmartNotification(phoneNumber: string) {
    this.notificationService.showIncomingCallNotification(
      phoneNumber,
      '来电提醒',
      '点击接听或让AI助手处理'
    );
  }
  
  private showBasicNotification(phoneNumber: string) {
    this.notificationService.showIncomingCallNotification(
      phoneNumber,
      '来电提醒',
      '检测到新来电'
    );
  }

  private async triggerAIAssistant(phoneNumber: string) {
    console.log(`触发AI助手处理来电: ${phoneNumber}`);
    this.notificationService.showAIAssistantNotification(phoneNumber);
    
    try {
      // 模拟AI助手接听电话（实际应用中需要集成语音API）
      await this.simulateAIAnswer(phoneNumber);
    } catch (error) {
      console.error('AI assistant failed:', error);
      this.notificationService.showErrorNotification('AI助手暂时不可用');
    }
  }

  private async simulateAIAnswer(phoneNumber: string) {
    // 这里可以集成实际的语音识别和合成API
    console.log(`AI助手正在与 ${phoneNumber} 对话...`);
    
    // 记录通话信息
    await this.aiAssistant.handleIncomingCall(phoneNumber, 30); // 假设通话30秒
    
    // 通知用户AI已处理完毕
    this.notificationService.showCallCompletedNotification(phoneNumber);
  }

  private handleCallDisconnected() {
    console.log('Call disconnected');
    this.callStartTime = null;
    this.currentPhoneNumber = '';
    
    // 刷新通话记录
    this.aiAssistant.getCallRecords().catch(console.error);
  }
}

export default CallDetectionService;