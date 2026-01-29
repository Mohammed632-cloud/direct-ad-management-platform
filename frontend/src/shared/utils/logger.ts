/**
 * Logger Utility
 * Provides conditional logging based on environment
 * 
 * Usage:
 * - logger.log() - Only logs in development
 * - logger.warn() - Only logs in development
 * - logger.error() - Always logs (production errors should be tracked)
 * - logger.debug() - Only logs in development
 * 
 * Benefits:
 * - No console pollution in production
 * - Better performance (console.log is expensive)
 * - Consistent logging interface
 * - Easy to extend (add remote logging, analytics, etc.)
 */

type LogLevel = 'log' | 'warn' | 'error' | 'debug' | 'info';

interface LoggerOptions {
  prefix?: string;
  timestamp?: boolean;
}

class Logger {
  private isDev: boolean;
  private prefix: string;
  private timestamp: boolean;

  constructor(options: LoggerOptions = {}) {
    this.isDev = import.meta.env.DEV || import.meta.env.MODE === 'development';
    this.prefix = options.prefix || '';
    this.timestamp = options.timestamp !== undefined ? options.timestamp : this.isDev;
  }

  private formatMessage(level: LogLevel, ...args: any[]): any[] {
    const parts: any[] = [];

    if (this.timestamp) {
      parts.push(`[${new Date().toLocaleTimeString()}]`);
    }

    if (this.prefix) {
      parts.push(`[${this.prefix}]`);
    }

    return [...parts, ...args];
  }

  /**
   * Log general information (development only)
   */
  log(...args: any[]): void {
    if (this.isDev) {
      console.log(...this.formatMessage('log', ...args));
    }
  }

  /**
   * Log informational messages (development only)
   */
  info(...args: any[]): void {
    if (this.isDev) {
      console.info(...this.formatMessage('info', ...args));
    }
  }

  /**
   * Log warnings (development only)
   */
  warn(...args: any[]): void {
    if (this.isDev) {
      console.warn(...this.formatMessage('warn', ...args));
    }
  }

  /**
   * Log errors (always logged, even in production)
   * Errors should always be visible for debugging
   */
  error(...args: any[]): void {
    console.error(...this.formatMessage('error', ...args));
    
    // In production, you might want to send errors to a tracking service
    if (!this.isDev) {
      // TODO: Send to error tracking service (Sentry, LogRocket, etc.)
      // trackError(args);
    }
  }

  /**
   * Log debug information (development only)
   * More verbose than log()
   */
  debug(...args: any[]): void {
    if (this.isDev) {
      console.debug(...this.formatMessage('debug', ...args));
    }
  }

  /**
   * Create a child logger with a specific prefix
   * Useful for module-specific logging
   */
  createChild(prefix: string): Logger {
    return new Logger({
      prefix: this.prefix ? `${this.prefix}:${prefix}` : prefix,
      timestamp: this.timestamp,
    });
  }

  /**
   * Log a group of messages (development only)
   */
  group(label: string, fn: () => void): void {
    if (this.isDev) {
      console.group(label);
      try {
        fn();
      } finally {
        console.groupEnd();
      }
    }
  }

  /**
   * Log a table (development only)
   */
  table(data: any): void {
    if (this.isDev) {
      console.table(data);
    }
  }

  /**
   * Start a timer (development only)
   */
  time(label: string): void {
    if (this.isDev) {
      console.time(label);
    }
  }

  /**
   * End a timer (development only)
   */
  timeEnd(label: string): void {
    if (this.isDev) {
      console.timeEnd(label);
    }
  }
}

// Export default logger instance
export const logger = new Logger();

// Export Logger class for creating custom instances
export { Logger };

// Export convenience functions for quick imports
export const log = logger.log.bind(logger);
export const warn = logger.warn.bind(logger);
export const error = logger.error.bind(logger);
export const debug = logger.debug.bind(logger);
export const info = logger.info.bind(logger);
