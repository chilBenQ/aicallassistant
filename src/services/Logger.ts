import { Platform } from 'react-native';

class Logger {
  private static instance: Logger;
  private enabled: boolean = true;

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public enable() {
    this.enabled = true;
  }

  public disable() {
    this.enabled = false;
  }

  public debug(message: string, data?: any) {
    if (!this.enabled) return;
    const timestamp = new Date().toISOString();
    const logMessage = `[DEBUG] ${timestamp} - ${message}`;
    console.log(logMessage, data ? data : '');
    
    // 在开发环境中也可以发送到远程日志服务
    if (__DEV__) {
      // 可以集成远程日志服务
    }
  }

  public info(message: string, data?: any) {
    if (!this.enabled) return;
    const timestamp = new Date().toISOString();
    const logMessage = `[INFO] ${timestamp} - ${message}`;
    console.log(logMessage, data ? data : '');
  }

  public warn(message: string, data?: any) {
    if (!this.enabled) return;
    const timestamp = new Date().toISOString();
    const logMessage = `[WARN] ${timestamp} - ${message}`;
    console.warn(logMessage, data ? data : '');
  }

  public error(message: string, error?: Error | any) {
    if (!this.enabled) return;
    const timestamp = new Date().toISOString();
    const logMessage = `[ERROR] ${timestamp} - ${message}`;
    console.error(logMessage, error ? error : '');
    
    // 错误日志可以发送到错误追踪服务
    if (error && !__DEV__) {
      // 集成 Sentry 或其他错误追踪服务
    }
  }
}

export default Logger;