/**
 * Safe Lazy Loading Utility
 * 
 * Wraps React.lazy() to prevent "Cannot convert object to primitive value" errors
 * by ensuring components have proper display names and handling edge cases.
 * 
 * This fixes the issue where React's internal warning system tries to convert
 * objects to strings when logging warnings about lazy-loaded components.
 */

import { lazy, ComponentType, LazyExoticComponent } from 'react'

/**
 * Safely create a lazy-loaded component with proper display name
 * 
 * @param importFn - Function that returns a promise resolving to a module with default export
 * @param displayName - Optional display name for the component (defaults to inferred name)
 * @returns Lazy-loaded component with proper display name
 */
export function safeLazy<T extends ComponentType<any>>(
  importFn: () => Promise<{ default: _T }>,
  displayName?: string
): LazyExoticComponent<T> {
  // Wrap the import function to catch and handle primitive conversion errors
  const safeImportFn = async (): Promise<{ default: _T }> => {
    try {
      const module = await importFn()
      
      // Ensure we have a default export
      if (!module || !module.default) {
        throw new Error('Module does not have a default export')
      }
      
      const Component = module.default
      
      // Ensure component has a displayName for React's warning system
      // This prevents "Cannot convert object to primitive value" errors
      if (Component && typeof Component === 'function') {
        // Set displayName if not already set
        if (!Component.displayName && displayName) {
          Component.displayName = displayName
        } else if (!Component.displayName && Component.name) {
          Component.displayName = Component.name
        } else if (!Component.displayName) {
          Component.displayName = 'LazyComponent'
        }
        
        // Ensure component can be converted to string (for React's warning system)
        // Override toString to prevent primitive conversion errors
        try {
          const originalToString = Component.toString
          Component.toString = function() {
            try {
              // Try to return displayName or name
              if (this.displayName) return this.displayName
              if (this.name) return this.name
              // Fallback to original toString if it's not Object.prototype.toString
              if (originalToString && originalToString !== Object.prototype.toString) {
                const result = originalToString.call(this)
                if (result && result !== '[object Object]') return result
              }
              return 'LazyComponent'
            } catch {
              return 'LazyComponent'
            }
          }
        } catch {
          // If we can't set toString, that's okay - continue anyway
        }
      }
      
      return module
    } catch (error) {
      // Wrap error to provide better context
      let wrappedError: Error
      
      if (error instanceof Error) {
        wrappedError = error
      } else {
        // Safely convert error to string without using String()
        let errorMsg = 'Unknown error'
        try {
          if (typeof error === 'string') {
            errorMsg = error
          } else if (typeof error === 'number' || typeof error === 'boolean') {
            errorMsg = error.toString()
          } else if (error && typeof error === 'object') {
            try {
              errorMsg = JSON.stringify(error)
            } catch {
              errorMsg = '[Object]'
            }
          }
        } catch {
          errorMsg = 'Unknown error'
        }
        wrappedError = new Error(errorMsg)
      }
      
      wrappedError.message = `Failed to load lazy component${displayName ? ` "${displayName}"` : ''}: ${wrappedError.message}`
      throw wrappedError
    }
  }
  
  const LazyComponent = lazy(safeImportFn)
  
  // Set displayName on the lazy component itself
  if (displayName) {
    try {
      LazyComponent.displayName = displayName
    } catch {
      // Ignore if we can't set displayName
    }
  }
  
  return LazyComponent
}

/**
 * Create a lazy component with automatic display name inference
 * 
 * @param importFn - Function that returns a promise resolving to a module with default export
 * @param componentName - Name of the component (used for displayName)
 * @returns Lazy-loaded component
 */
export function safeLazyNamed<T extends ComponentType<any>>(
  importFn: () => Promise<{ default: _T }>,
  componentName: string
): LazyExoticComponent<T> {
  return safeLazy(importFn, componentName)
}

