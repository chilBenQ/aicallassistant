import CallDetectionService from '../src/services/CallDetectionService';
import { AIAssistantService } from '../src/services/AIAssistantService';

// 模拟来电测试
describe('Call Detection Integration Tests', () => {
  let callDetectionService: CallDetectionService;
  let aiAssistantService: AIAssistantService;

  beforeAll(() => {
    callDetectionService = CallDetectionService.getInstance();
    aiAssistantService = AIAssistantService.getInstance();
  });

  test('should detect incoming call and trigger AI assistant', async () => {
    // 模拟来电号码
    const phoneNumber = '+86-13800138000';
    
    // 触发来电事件
    await callDetectionService.handleIncomingCall(phoneNumber);
    
    // 验证是否正确处理
    const records = await aiAssistantService.getCallRecords();
    expect(records.length).toBeGreaterThan(0);
    expect(records[0].phoneNumber).toBe(phoneNumber);
  });

  test('should detect spam call and auto-reject', async () => {
    // 添加已知垃圾号码到数据库
    const spamNumber = '95588';
    await aiAssistantService.markAsSpam(spamNumber);
    
    // 触发垃圾号码来电
    await callDetectionService.handleIncomingCall(spamNumber);
    
    // 验证是否标记为垃圾电话
    const records = await aiAssistantService.getCallRecords();
    const lastRecord = records[records.length - 1];
    expect(lastRecord.isSpam).toBe(true);
  });
});