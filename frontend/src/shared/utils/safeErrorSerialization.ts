/**
 * Safe Error Serialization Utilities
 * 
 * Prevents "Cannot convert object to primitive value" errors
 * by ensuring all errors are properly converted to strings
 */

/**
 * Safely convert any error value to a string message
 * Handles Error objects, plain objects, strings, and primitives
 * Prevents "Cannot convert object to primitive value" errors
 */
export function safeErrorMessage(error: any): string {
  // Already a string
  if (typeof error === 'string') {
    return error
  }
  
  // Handle null/undefined first
  if (error === null || error === undefined) {
    return 'Unknown error'
  }
  
  // Handle primitives (number, boolean)
  if (typeof error === 'number' || typeof error === 'boolean') {
    return error.toString()
  }
  
  // Handle symbols - NEVER use String(symbol)
  if (typeof error === 'symbol') {
    try {
      return error.description ? `Symbol(${error.description})` : 'Symbol()'
    } catch {
      return '[Symbol]'
    }
  }
  
  // Handle functions
  if (typeof error === 'function') {
    return error.name ? `[Function: ${error.name}]` : '[Function]'
  }
  
  // Error instance with message
  if (error instanceof Error) {
    try {
      // Handle case where error.message might be an object
      if (error.message && typeof error.message === 'object') {
        try {
          return JSON.stringify(error.message)
        } catch {
          return '[Error message is an object]'
        }
      }
      return error.message || 'Unknown error'
    } catch {
      return '[Error]'
    }
  }
  
  // Object with message property
  if (error && typeof error === 'object' && 'message' in error) {
    try {
      const message = error.message
      // Handle case where message itself is an object
      if (message && typeof message === 'object') {
        try {
          return JSON.stringify(message)
        } catch {
          return '[Error message is an object]'
        }
      }
      // Safely convert message - avoid String() on objects
      if (typeof message === 'string') {
        return message || 'Unknown error'
      }
      if (typeof message === 'number' || typeof message === 'boolean') {
        return message.toString()
      }
      return 'Unknown error'
    } catch {
      return '[Error with message property]'
    }
  }
  
  // Try to stringify object
  if (error && typeof error === 'object') {
    try {
      // Check for React components/lazy components
      if (error.$$typeof || error._payload || error._result) {
        return '[ReactComponent]'
      }
      
      return JSON.stringify(error)
    } catch {
      // Circular reference or other serialization issue
      try {
        // Try to get constructor name
        if (error.constructor && error.constructor.name) {
          return `[${error.constructor.name}]`
        }
      } catch {
        // Ignore
      }
      return '[Object]'
    }
  }
  
  // This should never be reached
  return '[Unknown]'
}

/**
 * Safely convert error to detailed string with stack trace
 */
export function safeErrorDetails(error: any): string {
  const message = safeErrorMessage(error)
  
  // Add stack trace if available
  if (error instanceof Error && error.stack) {
    return `${message}\n${error.stack}`
  }
  
  return message
}

/**
 * Safely serialize error context for logging
 * Ensures nested objects don't cause serialization errors
 */
export function safeErrorContext(context: any): Record<string, any> {
  if (!context) {
    return { context: 'null' }
  }
  
  if (typeof context !== 'object') {
    // Use safeErrorMessage to safely convert any value
    return { context: safeErrorMessage(context) }
  }
  
  const safe: Record<string, any> = {}
  
  try {
    for (const [key, value] of Object.entries(context)) {
      try {
        // Handle nested errors
        if (value instanceof Error) {
          safe[key] = safeErrorMessage(value)
        }
        // Handle symbols
        else if (typeof value === 'symbol') {
          safe[key] = value.description ? `Symbol(${value.description})` : 'Symbol()'
        }
        // Handle functions
        else if (typeof value === 'function') {
          safe[key] = value.name ? `[Function: ${value.name}]` : '[Function]'
        }
        // Handle nested objects
        else if (value && typeof value === 'object') {
          try {
            // Check for React components
            if (value.$$typeof || value._payload || value._result) {
              safe[key] = '[ReactComponent]'
            } else {
              safe[key] = JSON.parse(JSON.stringify(value))
            }
          } catch {
            // Try to get constructor name
            try {
              if (value.constructor && value.constructor.name) {
                safe[key] = `[${value.constructor.name}]`
              } else {
                safe[key] = '[Object]'
              }
            } catch {
              safe[key] = '[Object]'
            }
          }
        }
        // Primitives are safe
        else {
          safe[key] = value
        }
      } catch {
        safe[key] = '[Failed to serialize]'
      }
    }
  } catch {
    return { context: '[Context serialization failed]' }
  }
  
  return safe
}

/**
 * Create a safe error for throwing
 * Ensures the error is always an Error instance
 */
export function ensureError(error: any): Error {
  if (error instanceof Error) {
    return error
  }
  
  return new Error(safeErrorMessage(error))
}

/**
 * Safe console.error wrapper
 * Prevents object serialization issues in console
 */
export function safeConsoleError(message: string, error?: any, context?: any): void {
  if (error) {
    const errorMsg = safeErrorMessage(error)
    if (context) {
      const safeCtx = safeErrorContext(context)
      console.error(message, errorMsg, safeCtx)
    } else {
      console.error(message, errorMsg)
    }
  } else {
    console.error(message)
  }
}

/**
 * Safe console.log wrapper for errors
 */
export function safeConsoleLog(message: string, error?: any, context?: any): void {
  if (error) {
    const errorMsg = safeErrorMessage(error)
    if (context) {
      const safeCtx = safeErrorContext(context)
      console.log(message, errorMsg, safeCtx)
    } else {
      console.log(message, errorMsg)
    }
  } else {
    console.log(message)
  }
}

