/**
 * 错误处理服务
 * 统一处理应用中的错误和异常
 */
export class ErrorHandler {
  private static instance: ErrorHandler;
  
  private constructor() {}
  
  public static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }
  
  /**
   * 处理原生模块错误
   */
  public handleNativeModuleError(error: any, context: string): void {
    console.error(`[NativeModule Error] ${context}:`, error);
    
    // 记录错误到日志
    this.logError('native_module', context, error.message || 'Unknown error');
    
    // 根据错误类型提供用户反馈
    if (error.code === 'PERMISSION_DENIED') {
      this.showPermissionError(context);
    } else if (error.code === 'MODULE_NOT_FOUND') {
      this.showModuleNotFoundError(context);
    }
  }
  
  /**
   * 处理网络错误
   */
  public handleNetworkError(error: any, context: string): void {
    console.error(`[Network Error] ${context}:`, error);
    this.logError('network', context, error.message || 'Network error');
  }
  
  /**
   * 记录错误日志
   */
  private logError(type: string, context: string, message: string): void {
    // 这里可以集成远程日志服务
    const errorLog = {
      timestamp: new Date().toISOString(),
      type,
      context,
      message,
    };
    console.log('Error logged:', errorLog);
  }
  
  /**
   * 显示权限错误提示
   */
  private showPermissionError(context: string): void {
    console.warn('Permission required for:', context);
    // 在实际应用中，这里会显示用户友好的权限请求对话框
  }
  
  /**
   * 显示模块未找到错误
   */
  private showModuleNotFoundError(context: string): void {
    console.error('Native module not found:', context);
    // 在实际应用中，这里会提示用户重新安装应用或检查配置
  }
}

export default ErrorHandler.getInstance();