/**
 * Diagnostic Logger
 * Centralized logging system for CSS diagnostic operations
 */
export class DiagnosticLogger {
  private static logs: LogEntry[] = []
  private static maxLogSize = 500
  private static logLevel: LogLevel = 'info'
  
  /**
   * Log levels in order of severity
   */
  static readonly LOG_LEVELS = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3
  } as const
  
  /**
   * Set logging level
   */
  static setLogLevel(level: LogLevel): void {
    this.logLevel = level
  }
  
  /**
   * Debug logging
   */
  static debug(message: string, data?: any): void {
    this.log('debug', message, data)
  }
  
  /**
   * Info logging
   */
  static info(message: string, data?: any): void {
    this.log('info', message, data)
  }
  
  /**
   * Warning logging
   */
  static warn(message: string, data?: any): void {
    this.log('warn', message, data)
  }
  
  /**
   * Error logging
   */
  static error(message: string, error?: Error, data?: any): void {
    this.log('error', message, {
      error: error ? {
        message: error.message,
        stack: error.stack,
        name: error.customerName
      } : undefined,
      ...data
    })
  }
  
  /**
   * Log diagnostic operation start
   */
  static startOperation(operation: string, element?: HTMLElement): string {
    const operationId = this.generateOperationId()
    
    this.info(`Starting ${operation}`, {
      operationId,
      element: element ? this.serializeElement(element) : undefined,
      timestamp: new Date().toISOString()
    })
    
    return operationId
  }
  
  /**
   * Log diagnostic operation end
   */
  static endOperation(
    operationId: string, 
    operation: string, 
    success: boolean, 
    results?: any
  ): void {
    const _level = success ? 'info' : 'warn'
    const message = `${success ? 'Completed' : 'Failed'} ${operation}`
    
    this.log(level, message, {
      operationId,
      success,
      results: results ? this.sanitizeResults(results) : undefined,
      timestamp: new Date().toISOString()
    })
  }
  
  /**
   * Log CSS conflict detection
   */
  static logConflictDetection(
    element: HTMLElement, 
    conflicts: Record<string, unknown>[], 
    duration: number
  ): void {
    this.info('CSS conflict detection completed', {
      element: this.serializeElement(element),
      conflictCount: conflicts.length,
      conflicts: conflicts.map(c => ({
        type: c.type,
        severity: c.severity,
        impact: c.impact
      })),
      duration: `${duration}ms`
    })
  }
  
  /**
   * Log specificity analysis
   */
  static logSpecificityAnalysis(
    selector: string, 
    score: any, 
    issues: string[]
  ): void {
    this.debug('Specificity analysis', {
      selector,
      score,
      issues,
      hasIssues: issues.length > 0
    })
  }
  
  /**
   * Log cascade analysis
   */
  static logCascadeAnalysis(
    element: HTMLElement, 
    property: string, 
    cascadeChain: Record<string, unknown>[]
  ): void {
    this.debug('Cascade analysis', {
      element: this.serializeElement(element),
      property,
      cascadeLength: cascadeChain.length,
      winningRule: cascadeChain.find(r => r.wins)?.rule?.selectorText
    })
  }
  
  /**
   * Log performance metrics
   */
  static logPerformance(
    operation: string, 
    metrics: {
      duration: number
      memoryUsage?: number
      elementsProcessed?: number
    }
  ): void {
    this.info(`Performance: ${operation}`, {
      ...metrics,
      timestamp: new Date().toISOString()
    })
  }
  
  /**
   * Core logging method
   */
  private static log(level: LogLevel, message: string, data?: any): void {
    // Check if we should log this level
    if (this.LOG_LEVELS[level] < this.LOG_LEVELS[this.logLevel]) {
      return
    }
    
    const entry: LogEntry = {
      level,
      message,
      data,
      timestamp: new Date(),
      id: this.generateLogId()
    }
    
    // Add to log array
    this.logs.push(entry)
    
    // Maintain log size
    if (this.logs.length > this.maxLogSize) {
      this.logs.shift()
    }
    
    // Console output in development
    if (import.meta.env.DEV) {
      this.outputToConsole(entry)
    }
  }
  
  /**
   * Output log entry to console
   */
  private static outputToConsole(entry: LogEntry): void {
    const prefix = `[CSS Diagnostics ${entry.level.toUpperCase()}]`
    const message = `${prefix} ${entry.message}`
    
    switch (entry.level) {
      case 'debug':
        // no-op placeholder to avoid missing logger reference in diagnostics utils
        // console.debug(message, entry.data)
        break
      case 'info':
        // console.info(message, entry.data)
        break
      case 'warn':
        // console.warn(message, entry.data)
        break
      case 'error':
        console.error(message, entry.data)
        break
    }
  }
  
  /**
   * Serialize element for logging
   */
  private static serializeElement(element: HTMLElement): any {
    return {
      tagName: element.tagName,
      id: element.id || undefined,
      className: element.className || undefined,
      selector: this.generateSelector(element)
    }
  }
  
  /**
   * Generate CSS selector for element
   */
  private static generateSelector(element: HTMLElement): string {
    if (element.id) {
      return `#${element.id}`
    }
    
    if (element.className) {
      const classes = element.className.split(' ').filter(c => c.trim())
      if (classes.length > 0) {
        return `${element.tagName.toLowerCase()}.${classes.join('.')}`
      }
    }
    
    return element.tagName.toLowerCase()
  }
  
  /**
   * Sanitize results for logging (remove circular references, etc.)
   */
  private static sanitizeResults(results: any): any {
    try {
      return JSON.parse(JSON.stringify(results, (key, value) => {
        // Handle HTMLElement references
        if (value instanceof HTMLElement) {
          return this.serializeElement(value)
        }
        
        // Handle functions
        if (typeof value === 'function') {
          return '[Function]'
        }
        
        return value
      }))
    } catch {
      return '[Complex Object - Cannot Serialize]'
    }
  }
  
  /**
   * Generate unique operation ID
   */
  private static generateOperationId(): string {
    return `op_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
  
  /**
   * Generate unique log ID
   */
  private static generateLogId(): string {
    return `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
  
  /**
   * Get all logs
   */
  static getLogs(level?: LogLevel): LogEntry[] {
    if (!level) return [...this.logs]
    
    return this.logs.filter(log => 
      this.LOG_LEVELS[log.level] >= this.LOG_LEVELS[level]
    )
  }
  
  /**
   * Get logs for specific operation
   */
  static getOperationLogs(operationId: string): LogEntry[] {
    return this.logs.filter(log => 
      log.data?.operationId === operationId
    )
  }
  
  /**
   * Clear logs
   */
  static clearLogs(): void {
    this.logs = []
  }
  
  /**
   * Export logs as JSON
   */
  static exportLogs(): string {
    return JSON.stringify(this.logs, null, 2)
  }
  
  /**
   * Get log statistics
   */
  static getLogStats(): LogStats {
    const stats: LogStats = {
      total: this.logs.length,
      byLevel: {
        debug: 0,
        info: 0,
        warn: 0,
        error: 0
      },
      timeRange: {
        start: this.logs[0]?.timestamp,
        end: this.logs[this.logs.length - 1]?.timestamp
      }
    }
    
    for (const log of this.logs) {
      stats.byLevel[log.level]++
    }
    
    return stats
  }
}

// Types
type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogEntry {
  id: string
  level: LogLevel
  message: string
  data?: any
  timestamp: Date
}

interface LogStats {
  total: number
  byLevel: Record<LogLevel, number>
  timeRange: {
    start?: Date
    end?: Date
  }
}