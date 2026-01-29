/**
 * Feature Error Boundary - Shared Component
 * 
 * Isolates errors within features to prevent crashes from propagating to the entire application.
 * 
 * Based on Enhanced Modular Architecture pattern.
 * 
 * Features:
 * - Error isolation at feature level
 * - Retry mechanism with exponential backoff
 * - Analytics integration for error tracking (optional)
 * - Security-aware error handling (optional)
 * - Performance monitoring (optional)
 * - Graceful fallback UI with design tokens
 */

import React, { Component, ErrorInfo, ReactNode } from 'react'
import { safeErrorMessage, safeErrorContext } from '@/shared/utils'

// ============================================================================
// Types
// ============================================================================

/**
 * Optional feature dependencies for advanced error handling
 * Features can provide these adapters for enhanced error tracking
 */
export interface FeatureDependencies {
  analytics?: {
    trackError: (error: Error, context?: Record<string, any>) => Promise<void> | void
    trackEvent: (event: any) => Promise<void> | void
  }
  notifications?: {
    showToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void
  }
  performance?: {
    trackRenderTime: (componentName: string, duration: number) => void
  }
  security?: {
    sanitizeInput: (input: string) => string
  }
}

interface Props {
  /** Name of the feature for error context */
  featureName: string
  
  /** Child components to wrap */
  children: ReactNode
  
  /** Custom fallback component */
  fallback?: React.ComponentType<FallbackProps>
  
  /** Error callback */
  onError?: (error: Error, errorInfo: ErrorInfo) => void
  
  /** Feature dependencies for logging (optional) */
  dependencies?: FeatureDependencies
  
  /** Show detailed error info (development only) */
  showDetails?: boolean
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
  errorId: string | null
  retryCount: number
}

export interface FallbackProps {
  error: Error
  featureName: string
  errorId: string | null
  retry: () => void
  canRetry: boolean
  retryCount: number
  maxRetries: number
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Safely converts featureName to a string
 * Prevents "Cannot convert object to primitive value" errors
 */
function safeFeatureName(featureName: any): string {
  try {
    if (typeof featureName === 'string') {
      return featureName
    }
    if (featureName == null) {
      return 'Unknown Feature'
    }
    if (typeof featureName === 'number' || typeof featureName === 'boolean') {
      return featureName.toString()
    }
    // Use safeErrorMessage to safely convert any other value
    return safeErrorMessage(featureName)
  } catch (error) {
    console.warn('Error converting feature name to string:', error)
    return 'Unknown Feature'
  }
}

// ============================================================================
// Feature Error Boundary Component
// ============================================================================

export class FeatureErrorBoundary extends Component<Props, State> {
  private maxRetries = 3
  private retryTimeouts: number[] = []

  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null,
      retryCount: 0
    }
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    // Generate unique error ID
    const errorId = `error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    
    return {
      hasError: true,
      error,
      errorId
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const { featureName, onError, dependencies } = this.props
    const { errorId, retryCount } = this.state
    
    // Safely convert featureName to string
    const safeName = safeFeatureName(featureName)

    // Update state with error info
    this.setState({ errorInfo })

    // Log error context - extract only serializable parts from errorInfo
    // to prevent "Cannot convert object to primitive value" errors
    const errorContext = {
      feature: safeName,
      errorId,
      retryCount,
      timestamp: new Date().toISOString(),
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
      url: typeof window !== 'undefined' ? window.location.href : 'unknown',
      componentStack: errorInfo.componentStack || '',
      // Only include serializable parts of errorInfo
      errorInfo: {
        componentStack: errorInfo.componentStack || ''
      }
    }

    // Track error with performance adapter (optional)
    if (dependencies?.performance) {
      try {
        dependencies.performance.trackRenderTime(`${safeName}-error`, 0)
      } catch (perfError) {
        console.warn('Failed to track error in performance adapter:', perfError)
      }
    }

    // Track error with analytics (optional)
    if (dependencies?.analytics) {
      try {
        const safeContext = safeErrorContext(errorContext)
        dependencies.analytics.trackError(error, safeContext)
      } catch (analyticsError) {
        console.warn('Failed to track error in analytics:', safeErrorMessage(analyticsError))
      }
    }

    // Security audit for potential security-related errors (optional)
    if (dependencies?.security && this.isSecurityRelatedError(error)) {
      try {
        const safeMessage = safeErrorMessage(error)
        dependencies.security.sanitizeInput(safeMessage)
        console.warn('Security-related error detected:', {
          feature: safeName,
          errorId,
          message: safeMessage
        })
      } catch (securityError) {
        console.warn('Failed to process security error:', securityError)
      }
    }

    // Show error notification on first occurrence (optional)
    if (dependencies?.notifications && retryCount === 0) {
      try {
        dependencies.notifications.showToast(
          `An error occurred in ${safeName}. Our team has been notified.`,
          'error'
        )
      } catch (notifError) {
        console.warn('Failed to show error notification:', notifError)
      }
    }

    // Call custom error handler
    if (onError) {
      try {
        onError(error, errorInfo)
      } catch (handlerError) {
        console.warn('Error in custom error handler:', handlerError)
      }
    }

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      try {
        console.group(`🚨 Feature Error: ${safeName}`)
        console.error('Error:', safeErrorMessage(error))
        // Safely serialize errorInfo to prevent "Cannot convert object to primitive value" errors
        console.error('Error Info:', {
          componentStack: errorInfo?.componentStack || '',
          // Only include serializable parts of errorInfo
        })
        console.error('Error ID:', errorId)
        console.error('Context:', safeErrorContext(errorContext))
        console.groupEnd()
      } catch (logError) {
        // If logging fails, use minimal safe logging
        console.error('Feature Error in', safeName, ':', safeErrorMessage(error))
        console.error('Error ID:', errorId)
      }
    }
  }

  componentWillUnmount() {
    // Clear any pending retry timeouts
    this.retryTimeouts.forEach(timeout => clearTimeout(timeout))
  }

  private isSecurityRelatedError(error: Error): boolean {
    const securityKeywords = [
      'unauthorized',
      'forbidden',
      'csrf',
      'xss',
      'injection',
      'permission',
      'authentication',
      'authorization',
      'token',
      'session'
    ]
    
    const errorMessage = safeErrorMessage(error).toLowerCase()
    const errorStack = (error.stack || '').toLowerCase()
    
    return securityKeywords.some(keyword => 
      errorMessage.includes(keyword) || errorStack.includes(keyword)
    )
  }

  private handleRetry = () => {
    const { retryCount } = this.state
    
    if (retryCount < this.maxRetries) {
      const { dependencies, featureName } = this.props
      
      // Track retry attempt (optional)
      if (dependencies?.analytics) {
        try {
          const safeName = safeFeatureName(this.props.featureName)
          dependencies.analytics.trackEvent({
            type: 'FEATURE_ERROR_RETRY',
            category: 'error-handling',
            properties: {
              feature: safeName,
              errorId: this.state.errorId,
              retryCount: retryCount + 1,
              maxRetries: this.maxRetries
            }
          })
        } catch (analyticsError) {
          console.warn('Failed to track retry:', analyticsError)
        }
      }

      // Calculate exponential backoff delay
      const delay = Math.min(1000 * Math.pow(2, retryCount), 10000) // Max 10s delay

      // Show retry notification (optional)
      if (dependencies?.notifications) {
        try {
          dependencies.notifications.showToast(
            `Retrying... (attempt ${retryCount + 1}/${this.maxRetries})`,
            'info'
          )
        } catch (notifError) {
          console.warn('Failed to show retry notification:', notifError)
        }
      }

      // Reset error state after delay
      const timeoutId = window.setTimeout(() => {
        this.setState({
          hasError: false,
          error: null,
          errorInfo: null,
          errorId: null,
          retryCount: retryCount + 1
        })
      }, delay)

      this.retryTimeouts.push(timeoutId)
    }
  }

  render() {
    const { hasError, error, retryCount } = this.state
    const { children, fallback: CustomFallback, featureName, showDetails } = this.props

    if (hasError && error) {
      const canRetry = retryCount < this.maxRetries
      // Ensure featureName is always a string to prevent "Cannot convert object to primitive value" errors
      const safeFeatureNameValue = safeFeatureName(featureName)
      const fallbackProps: FallbackProps = {
        error,
        featureName: safeFeatureNameValue,
        errorId: this.state.errorId,
        retry: this.handleRetry,
        canRetry,
        retryCount,
        maxRetries: this.maxRetries
      }

      // Use custom fallback if provided
      if (CustomFallback) {
        return <CustomFallback {...fallbackProps} />
      }

      // Default fallback UI
      return (
        <DefaultErrorFallback 
          {...fallbackProps} 
          showDetails={showDetails ?? process.env.NODE_ENV === 'development'}
          errorInfo={this.state.errorInfo}
        />
      )
    }

    return children
  }
}

// ============================================================================
// Default Error Fallback UI (Using Design Tokens)
// ============================================================================

interface DefaultErrorFallbackProps extends FallbackProps {
  showDetails?: boolean
  errorInfo: ErrorInfo | null
}

const DefaultErrorFallback: React.FC<DefaultErrorFallbackProps> = ({
  error,
  featureName,
  errorId,
  retry,
  canRetry,
  retryCount,
  maxRetries,
  showDetails,
  errorInfo
}) => {
  // Safely convert featureName to string
  const safeName = safeFeatureName(featureName)
  
  return (
    <div 
      style={{
        padding: 'var(--space-6)',
        background: 'var(--color-error-50)',
        border: '1px solid var(--color-error-200)',
        borderRadius: 'var(--radius-lg)'
      }}
      role="alert"
      aria-live="assertive"
    >
      {/* Error Icon and Title */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
        <div style={{ flexShrink: 0 }}>
          <svg 
            style={{ width: 'var(--space-6)', height: 'var(--space-6)', color: 'var(--color-error-600)' }}
            viewBox="0 0 20 20" 
            fill="currentColor"
            aria-hidden="true"
          >
            <path 
              fillRule="evenodd" 
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
              clipRule="evenodd" 
            />
          </svg>
        </div>
        <div style={{ marginLeft: 'var(--space-3)' }}>
          <h3 style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--color-error-800)'
          }}          >
            Error in {safeName}
          </h3>
        </div>
      </div>
      
      {/* Error Message */}
      <div style={{
        fontSize: 'var(--text-sm)',
        color: 'var(--color-error-700)',
        marginBottom: 'var(--space-4)'
      }}>
        <p style={{ marginBottom: 'var(--space-2)' }}>Something went wrong while loading this feature.</p>
        
        {/* Show error details in development */}
        {showDetails && (
          <details style={{ marginTop: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
            <summary style={{
              cursor: 'pointer',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-error-800)'
            }}>
              Error Details (Development Only)
            </summary>
            <div style={{ marginTop: 'var(--space-2)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <div>
                <span style={{ fontWeight: 'var(--font-medium)' }}>Message:</span>
                <pre style={{
                  marginTop: 'var(--space-1)',
                  fontSize: 'var(--text-xs)',
                  background: 'var(--color-error-100)',
                  padding: 'var(--space-2)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'auto',
                  whiteSpace: 'pre-wrap'
                }}>
                  {safeErrorMessage(error)}
                </pre>
              </div>
              {error.stack && (
                <div>
                  <span style={{ fontWeight: 'var(--font-medium)' }}>Stack Trace:</span>
                  <pre style={{
                    marginTop: 'var(--space-1)',
                    fontSize: 'var(--text-xs)',
                    background: 'var(--color-error-100)',
                    padding: 'var(--space-2)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'auto',
                    maxHeight: '12rem'
                  }}>
                    {error.stack}
                  </pre>
                </div>
              )}
              {errorInfo?.componentStack && (
                <div>
                  <span style={{ fontWeight: 'var(--font-medium)' }}>Component Stack:</span>
                  <pre style={{
                    marginTop: 'var(--space-1)',
                    fontSize: 'var(--text-xs)',
                    background: 'var(--color-error-100)',
                    padding: 'var(--space-2)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'auto',
                    maxHeight: '12rem'
                  }}>
                    {errorInfo.componentStack}
                  </pre>
                </div>
              )}
            </div>
          </details>
        )}
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        {canRetry && (
          <button
            type="button"
            onClick={retry}
            style={{
              padding: 'var(--space-2) var(--space-4)',
              background: 'var(--color-error-600)',
              color: 'var(--color-white)',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-medium)',
              cursor: 'pointer',
              transition: 'background var(--duration-normal) var(--ease-out)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-error-700)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-error-600)'}
            aria-label={`Retry loading ${safeFeatureName(featureName)}. ${maxRetries - retryCount} attempts remaining`}
          >
            Try Again {retryCount > 0 && `(${maxRetries - retryCount} left)`}
          </button>
        )}
        
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-gray-600)',
            color: 'var(--color-white)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--font-medium)',
            cursor: 'pointer',
            transition: 'background var(--duration-normal) var(--ease-out)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-gray-700)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-gray-600)'}
          aria-label="Reload the entire page"
        >
          Reload Page
        </button>

        <button
          type="button"
          onClick={() => window.history.back()}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-gray-200)',
            color: 'var(--color-gray-800)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--font-medium)',
            cursor: 'pointer',
            transition: 'background var(--duration-normal) var(--ease-out)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-gray-300)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-gray-200)'}
          aria-label="Go back to previous page"
        >
          Go Back
        </button>
      </div>

      {/* Error ID for support */}
      {errorId && (
        <div style={{
          marginTop: 'var(--space-4)',
          paddingTop: 'var(--space-4)',
          borderTop: '1px solid var(--color-error-200)'
        }}>
          <p style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-error-600)'
          }}>
            Error ID: <code style={{
              background: 'var(--color-error-100)',
              padding: '0 var(--space-1)',
              borderRadius: 'var(--radius-sm)'
            }}>{errorId}</code>
          </p>
          <p style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-error-500)',
            marginTop: 'var(--space-1)'
          }}>
            Please include this ID when reporting the issue.
          </p>
        </div>
      )}
    </div>
  )
}

// ============================================================================
// Minimal Error Fallback (For compact display)
// ============================================================================

export const MinimalErrorFallback: React.FC<FallbackProps> = ({
  error,
  featureName,
  retry,
  canRetry
}) => {
  const safeName = safeFeatureName(featureName)
  return (
  <div 
    style={{
      padding: 'var(--space-4)',
      background: 'var(--color-warning-50)',
      border: '1px solid var(--color-warning-200)',
      borderRadius: 'var(--radius-md)'
    }}
    role="alert"
  >
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <svg 
        style={{
          width: 'var(--space-5)',
          height: 'var(--space-5)',
          color: 'var(--color-warning-600)',
          marginRight: 'var(--space-2)'
        }}
        viewBox="0 0 20 20" 
        fill="currentColor"
      >
        <path 
          fillRule="evenodd" 
          d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" 
          clipRule="evenodd" 
        />
      </svg>
      <p style={{
        fontSize: 'var(--text-sm)',
        fontWeight: 'var(--font-medium)',
        color: 'var(--color-warning-800)'
      }}>
        {safeName} is temporarily unavailable
      </p>
    </div>
    {canRetry && (
      <button 
        type="button"
        onClick={retry}
        style={{
          marginTop: 'var(--space-2)',
          fontSize: 'var(--text-sm)',
          color: 'var(--color-warning-700)',
          background: 'transparent',
          border: 'none',
          textDecoration: 'underline',
          fontWeight: 'var(--font-medium)',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-warning-900)'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-warning-700)'}
      >
        Try again
      </button>
    )}
  </div>
  )
}

// ============================================================================
// Detailed Error Fallback (For full-page errors)
// ============================================================================

export const DetailedErrorFallback: React.FC<FallbackProps> = ({
  error,
  featureName,
  errorId,
  retry,
  canRetry
}) => {
  const safeName = safeFeatureName(featureName)
  return (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--color-gray-50)',
    padding: 'var(--space-4)'
  }}>
    <div style={{
      maxWidth: '32rem',
      width: '100%',
      background: 'var(--color-white)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      padding: 'var(--space-8)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'var(--space-16)',
          height: 'var(--space-16)',
          background: 'var(--color-error-100)',
          borderRadius: 'var(--radius-full)',
          marginBottom: 'var(--space-4)'
        }}>
          <svg 
            style={{
              width: 'var(--space-8)',
              height: 'var(--space-8)',
              color: 'var(--color-error-600)'
            }}
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path 
              fillRule="evenodd" 
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
              clipRule="evenodd" 
            />
          </svg>
        </div>
        <h2 style={{
          fontSize: 'var(--text-2xl)',
          fontWeight: 'var(--font-bold)',
          color: 'var(--color-gray-800)',
          marginBottom: 'var(--space-2)'
        }}>
          {safeName} Error
        </h2>
        <p style={{
          color: 'var(--color-gray-600)',
          marginBottom: 'var(--space-4)'
        }}>
          We encountered an issue while loading this feature.
        </p>
        <p style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--color-gray-800)'
        }}>
          {safeErrorMessage(error)}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {canRetry && (
          <button
            type="button"
            onClick={retry}
            style={{
              width: '100%',
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--color-error-600)',
              color: 'var(--color-white)',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              fontWeight: 'var(--font-medium)',
              cursor: 'pointer',
              transition: 'background var(--duration-normal) var(--ease-out)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-error-700)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-error-600)'}
          >
            Try Again
          </button>
        )}
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            width: '100%',
            padding: 'var(--space-3) var(--space-4)',
            background: 'var(--color-gray-600)',
            color: 'var(--color-white)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontWeight: 'var(--font-medium)',
            cursor: 'pointer',
            transition: 'background var(--duration-normal) var(--ease-out)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-gray-700)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-gray-600)'}
        >
          Reload Page
        </button>
        <button
          type="button"
          onClick={() => window.history.back()}
          style={{
            width: '100%',
            padding: 'var(--space-3) var(--space-4)',
            background: 'var(--color-white)',
            color: 'var(--color-gray-700)',
            border: '1px solid var(--color-gray-300)',
            borderRadius: 'var(--radius-md)',
            fontWeight: 'var(--font-medium)',
            cursor: 'pointer',
            transition: 'background var(--duration-normal) var(--ease-out)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-gray-50)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-white)'}
        >
          Go Back
        </button>
      </div>

      {errorId && (
        <div style={{
          marginTop: 'var(--space-6)',
          paddingTop: 'var(--space-6)',
          borderTop: '1px solid var(--color-gray-200)',
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-gray-800)'
          }}>
            Error ID: <code style={{
              background: 'var(--color-gray-100)',
              padding: 'var(--space-1) var(--space-2)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--color-gray-700)'
            }}>{errorId}</code>
          </p>
        </div>
      )}
    </div>
  </div>
  )
}

export default FeatureErrorBoundary

