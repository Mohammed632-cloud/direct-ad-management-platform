import { logger } from '../../utils/logger'

import type { ErrorContext, ErrorDetails, RecoveryAction } from '../types'
import { DiagnosticError } from '../types'

/**
 * Diagnostic Error Handler
 * Handles errors gracefully and provides recovery strategies
 */
export class ErrorHandler {
  private static errorLog: ErrorDetails[] = []
  private static maxLogSize = 100
  
  /**
   * Handle diagnostic errors with recovery strategies
   */
  static handleError(
    error: DiagnosticError, 
    context: ErrorContext, 
    originalError?: Error
  ): RecoveryAction {
    const errorDetails: ErrorDetails = {
      message: this.getErrorMessage(error),
      stack: originalError?.stack,
      context
    }
    
    // Log the error
    this.logError(errorDetails)
    
    // Determine recovery action
    const recovery = this.getRecoveryAction(error, context)
    
    // Report to console in development
    if (import.meta.env.DEV) {
      console.error('CSS Diagnostic Error:', errorDetails)
      logger.info('Recovery Action:', recovery)
    }
    
    return recovery
  }
  
  /**
   * Get human-readable error message
   */
  private static getErrorMessage(error: DiagnosticError): string {
    switch (error) {
      case DiagnosticError.ELEMENT_NOT_FOUND:
        return 'Target element not found in DOM'
        
      case DiagnosticError.INVALID_SELECTOR:
        return 'CSS selector is invalid or malformed'
        
      case DiagnosticError.COMPUTATION_FAILED:
        return 'CSS computation or analysis failed'
        
      case DiagnosticError.BROWSER_NOT_SUPPORTED:
        return 'Browser does not support required CSS features'
        
      case DiagnosticError.PERMISSION_DENIED:
        return 'Permission denied accessing CSS resources'
        
      default:
        return 'Unknown diagnostic error occurred'
    }
  }
  
  /**
   * Determine appropriate recovery action
   */
  private static getRecoveryAction(
    error: DiagnosticError, 
    context: ErrorContext
  ): RecoveryAction {
    switch (error) {
      case DiagnosticError.ELEMENT_NOT_FOUND:
        return {
          type: 'retry',
          description: 'Wait for element to be available in DOM',
          action: () => this.waitForElement(context.selector)
        }
        
      case DiagnosticError.INVALID_SELECTOR:
        return {
          type: 'fallback',
          description: 'Use simplified selector matching',
          action: () => this.fallbackSelectorMatching(context.selector)
        }
        
      case DiagnosticError.COMPUTATION_FAILED:
        return {
          type: 'fallback',
          description: 'Use basic style inspection instead of advanced analysis',
          action: () => this.basicStyleInspection(context.element)
        }
        
      case DiagnosticError.BROWSER_NOT_SUPPORTED:
        return {
          type: 'fallback',
          description: 'Provide manual troubleshooting steps',
          action: () => this.manualTroubleshootingFallback()
        }
        
      case DiagnosticError.PERMISSION_DENIED:
        return {
          type: 'ignore',
          description: 'Skip cross-origin stylesheet analysis',
          action: () => {}
        }
        
      default:
        return {
          type: 'fallback',
          description: 'Unknown error - use fallback approach',
          action: () => {}
        }
    }
  }
  
  /**
   * Wait for element to become available
   */
  private static async waitForElement(selector?: string): Promise<HTMLElement | null> {
    if (!selector) return null
    
    return new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        const element = document.querySelector(selector) as HTMLElement
        if (element) {
          observer.disconnect()
          resolve(element)
        }
      })
      
      observer.observe(document.body, {
        childList: true,
        subtree: true
      })
      
      // Timeout after 5 seconds
      setTimeout(() => {
        observer.disconnect()
        resolve(null)
      }, 5000)
    })
  }
  
  /**
   * Fallback selector matching
   */
  private static fallbackSelectorMatching(selector?: string): HTMLElement[] {
    if (!selector) return []
    
    try {
      // Try simplified selector
      const simplified = selector.replace(/[^\w\s.#-]/g, '')
      return Array.from(document.querySelectorAll(simplified))
    } catch {
      // If that fails, return empty array
      return []
    }
  }
  
  /**
   * Basic style inspection fallback
   */
  private static basicStyleInspection(element?: HTMLElement): any {
    if (!element) return null
    
    try {
      return {
        computedStyle: window.getComputedStyle(element),
        inlineStyle: element.style,
        className: element.className,
        tagName: element.tagName
      }
    } catch {
      return null
    }
  }
  
  /**
   * Manual troubleshooting fallback
   */
  private static manualTroubleshootingFallback(): string[] {
    return [
      'Check browser developer tools for CSS conflicts',
      'Inspect element styles manually',
      'Verify CSS selector specificity',
      'Check for !important declarations',
      'Review CSS cascade order'
    ]
  }
  
  /**
   * Log error details
   */
  private static logError(errorDetails: ErrorDetails): void {
    this.errorLog.push(errorDetails)
    
    // Keep log size manageable
    if (this.errorLog.length > this.maxLogSize) {
      this.errorLog.shift()
    }
  }
  
  /**
   * Get error log for debugging
   */
  static getErrorLog(): ErrorDetails[] {
    return [...this.errorLog]
  }
  
  /**
   * Clear error log
   */
  static clearErrorLog(): void {
    this.errorLog = []
  }
  
  /**
   * Check if browser supports required features
   */
  static checkBrowserSupport(): {
    supported: boolean
    missingFeatures: string[]
  } {
    const missingFeatures: string[] = []
    
    // Check for required APIs
    if (!window.getComputedStyle) {
      missingFeatures.push('getComputedStyle')
    }
    
    if (!document.querySelector) {
      missingFeatures.push('querySelector')
    }
    
    if (!MutationObserver) {
      missingFeatures.push('MutationObserver')
    }
    
    if (!CSSStyleSheet.prototype.insertRule) {
      missingFeatures.push('CSSStyleSheet.insertRule')
    }
    
    return {
      supported: missingFeatures.length === 0,
      missingFeatures
    }
  }
  
  /**
   * Safe execution wrapper
   */
  static safeExecute<T>(
    operation: () => T,
    context: ErrorContext,
    fallback?: T
  ): T | null {
    try {
      return operation()
    } catch (error) {
      const recovery = this.handleError(
        DiagnosticError.COMPUTATION_FAILED,
        context,
        error as Error
      )
      
      if (recovery.type === 'fallback' && fallback !== undefined) {
        return fallback
      }
      
      return null
    }
  }
}