/**
 * Error Logger Utility
 * 
 * Handles error logging, tracking, and notifications
 */

import { ErrorInfo } from 'react'
import type { FeatureDependencies } from '../../services/dependencies'

export interface ErrorLogContext {
  featureName: string
  errorId: string | null
  retryCount: number
  error: Error
  errorInfo: ErrorInfo
}

export class ErrorLogger {
  /**
   * Log error to performance monitoring
   */
  static logToPerformance(
    dependencies: FeatureDependencies | undefined,
    context: ErrorLogContext
  ): void {
    if (!dependencies?.performance) return

    dependencies.performance.recordError(context.error, {
      feature: context.featureName,
      errorInfo: context.errorInfo,
      errorId: context.errorId,
      retryCount: context.retryCount,
      timestamp: Date.now(),
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
      url: typeof window !== 'undefined' ? window.location.href : 'unknown',
      componentStack: context.errorInfo.componentStack,
    })
  }

  /**
   * Log error to analytics
   */
  static logToAnalytics(
    dependencies: FeatureDependencies | undefined,
    context: ErrorLogContext
  ): void {
    if (!dependencies?.analytics) return

    dependencies.analytics.track('feature_error', {
      feature: context.featureName,
      error: context.error.message,
      stack: context.error.stack,
      errorId: context.errorId,
      retryCount: context.retryCount,
      componentStack: context.errorInfo.componentStack,
    })
  }

  /**
   * Log to security audit if security-related error
   */
  static logToSecurity(
    dependencies: FeatureDependencies | undefined,
    context: ErrorLogContext
  ): void {
    if (!dependencies?.security || !this.isSecurityRelatedError(context.error)) return

    dependencies.security.auditAction('security_error', {
      feature: context.featureName,
      error: context.error.message,
      errorId: context.errorId,
      timestamp: Date.now(),
      stack: context.error.stack,
    })
  }

  /**
   * Show error notification
   */
  static showNotification(
    dependencies: FeatureDependencies | undefined,
    featureName: string,
    isFirstError: boolean
  ): void {
    if (!dependencies?.notifications || !isFirstError) return

    dependencies.notifications.error(
      `An error occurred in ${featureName}. Our team has been notified.`,
      {
        duration: 5000,
        title: 'Feature Error',
      }
    )
  }

  /**
   * Show max retries notification
   */
  static showMaxRetriesNotification(
    dependencies: FeatureDependencies | undefined
  ): void {
    if (!dependencies?.notifications) return

    dependencies.notifications.error(
      'Maximum retry attempts exceeded. Please refresh the page.',
      {
        duration: 10000,
        title: 'Error Recovery Failed',
      }
    )
  }

  /**
   * Log retry attempt
   */
  static logRetryAttempt(
    dependencies: FeatureDependencies | undefined,
    featureName: string,
    errorId: string | null,
    retryCount: number
  ): void {
    if (!dependencies?.analytics) return

    dependencies.analytics.track('feature_error_retry', {
      feature: featureName,
      errorId,
      retryCount,
    })
  }

  /**
   * Log to console in development
   */
  static logToConsole(context: ErrorLogContext): void {
    if (process.env.NODE_ENV !== 'development') return

    console.group(`🚨 Feature Error: ${context.featureName}`)
    console.error('Error:', context.error)
    console.error('Error Info:', context.errorInfo)
    console.error('Error ID:', context.errorId)
    console.error('Retry Count:', context.retryCount)
    console.groupEnd()
  }

  /**
   * Check if error is security-related
   */
  private static isSecurityRelatedError(error: Error): boolean {
    const securityKeywords = [
      'unauthorized',
      'forbidden',
      'csrf',
      'xss',
      'injection',
      'permission',
      'authentication',
      'authorization',
      'access denied',
      'security',
    ]

    const errorMessage = error.message.toLowerCase()
    const errorStack = (error.stack || '').toLowerCase()

    return securityKeywords.some(
      (keyword) =>
        errorMessage.includes(keyword) || errorStack.includes(keyword)
    )
  }
}

