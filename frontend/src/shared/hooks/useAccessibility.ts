/**
 * useAccessibility Hook
 * 
 * React hook for managing accessibility features in components
 */
import { useEffect, useRef, useCallback, useState } from 'react'
import { a11y } from '@/shared/utils/accessibility'

interface UseAccessibilityOptions {
  /**
   * Announce messages to screen readers
   */
  announceOnMount?: string
  /**
   * Focus element on mount
   */
  focusOnMount?: string
  /**
   * Trap focus within container (for modals)
   */
  trapFocus?: boolean
  /**
   * Validate accessibility on mount
   */
  validateOnMount?: boolean
}

interface UseAccessibilityReturn {
  /**
   * Announce message to screen readers
   */
  announce: (message: string, priority?: 'polite' | 'assertive') => void
  /**
   * Focus an element by ID
   */
  focus: (elementId: string, delay?: number) => void
  /**
   * Generate unique ID for accessibility
   */
  generateId: (prefix?: string) => string
  /**
   * Get ARIA label for common patterns
   */
  getAriaLabel: typeof a11y.ariaLabels
  /**
   * Format values for screen readers
   */
  format: {
    number: typeof a11y.screenReader.formatNumber
    date: typeof a11y.screenReader.formatDate
    currency: typeof a11y.screenReader.formatCurrency
    percentage: typeof a11y.screenReader.formatPercentage
  }
  /**
   * Keyboard navigation helpers
   */
  keyboard: {
    isActionKey: typeof a11y.keyboardNav.isActionKey
    isArrowKey: typeof a11y.keyboardNav.isArrowKey
    handleListNavigation: typeof a11y.keyboardNav.handleListNavigation
    handleGridNavigation: typeof a11y.keyboardNav.handleGridNavigation
  }
  /**
   * Validation results (if validateOnMount is true)
   */
  validationResults: ReturnType<typeof a11y.validation.validateAll> | null
}

/**
 * Hook for managing accessibility features
 */
export const useAccessibility = (
  options: UseAccessibilityOptions = {}
): UseAccessibilityReturn => {
  const containerRef = useRef<HTMLElement | null>(null)
  const focusManagerRef = useRef(a11y.focusManagement.createFocusManager())
  const [validationResults, setValidationResults] = useState<ReturnType<typeof a11y.validation.validateAll> | null>(null)

  // Announce on mount
  useEffect(() => {
    if (options.announceOnMount) {
      a11y.screenReader.announce(options.announceOnMount)
    }
  }, [options.announceOnMount])

  // Focus on mount
  useEffect(() => {
    if (options.focusOnMount) {
      a11y.focusManagement.focusElement(options.focusOnMount, 100)
    }
  }, [options.focusOnMount])

  // Trap focus
  useEffect(() => {
    if (!options.trapFocus) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (containerRef.current) {
        a11y.keyboardNav.trapFocus(containerRef.current, event)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    focusManagerRef.current.save()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      focusManagerRef.current.restore()
    }
  }, [options.trapFocus])

  // Validate on mount
  useEffect(() => {
    if (options.validateOnMount && containerRef.current) {
      const results = a11y.validation.validateAll(containerRef.current)
      setValidationResults(results)
      
      if (results.hasErrors) {
        console.warn('Accessibility validation errors:', results)
      }
    }
  }, [options.validateOnMount])

  // Announce function
  const announce = useCallback((message: string, priority: 'polite' | 'assertive' = 'polite') => {
    a11y.screenReader.announce(message, priority)
  }, [])

  // Focus function
  const focus = useCallback((elementId: string, delay: number = 0) => {
    a11y.focusManagement.focusElement(elementId, delay)
  }, [])

  // Generate ID function
  const generateId = useCallback((prefix: string = 'a11y') => {
    return a11y.generateId(prefix)
  }, [])

  return {
    announce,
    focus,
    generateId,
    getAriaLabel: a11y.ariaLabels,
    format: {
      number: a11y.screenReader.formatNumber,
      date: a11y.screenReader.formatDate,
      currency: a11y.screenReader.formatCurrency,
      percentage: a11y.screenReader.formatPercentage,
    },
    keyboard: {
      isActionKey: a11y.keyboardNav.isActionKey,
      isArrowKey: a11y.keyboardNav.isArrowKey,
      handleListNavigation: a11y.keyboardNav.handleListNavigation,
      handleGridNavigation: a11y.keyboardNav.handleGridNavigation,
    },
    validationResults,
  }
}

/**
 * Hook for managing keyboard navigation in lists
 */
export const useKeyboardList = <T = unknown>(
  items: T[],
  onSelect: (index: number) => void,
  initialIndex: number = 0
) => {
  const [focusedIndex, setFocusedIndex] = useState(initialIndex)

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    a11y.keyboardNav.handleListNavigation(
      event,
      focusedIndex,
      items.length,
      (newIndex) => {
        setFocusedIndex(newIndex)
        onSelect(newIndex)
      }
    )
  }, [focusedIndex, items.length, onSelect])

  return {
    focusedIndex,
    setFocusedIndex,
    handleKeyDown,
    getItemProps: (index: number) => ({
      tabIndex: index === focusedIndex ? 0 : -1,
      'aria-selected': index === focusedIndex,
      onKeyDown: handleKeyDown,
    }),
  }
}

/**
 * Hook for managing focus trap in modals
 */
export const useFocusTrap = (isActive: boolean = true) => {
  const containerRef = useRef<HTMLElement>(null)
  const focusManagerRef = useRef(a11y.focusManagement.createFocusManager())

  useEffect(() => {
    if (!isActive || !containerRef.current) return

    // Save current focus
    focusManagerRef.current.save()

    // Focus first focusable element
    const focusableElements = a11y.focusManagement.getFocusableElements(containerRef.current)
    if (focusableElements.length > 0) {
      focusableElements[0].focus()
    }

    // Setup focus trap
    const handleKeyDown = (event: KeyboardEvent) => {
      if (containerRef.current) {
        a11y.keyboardNav.trapFocus(containerRef.current, event)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      focusManagerRef.current.restore()
    }
  }, [isActive])

  return containerRef
}

/**
 * Hook for announcing live region updates
 */
export const useLiveRegion = (priority: 'polite' | 'assertive' = 'polite') => {
  const announce = useCallback((message: string) => {
    a11y.screenReader.announce(message, priority)
  }, [priority])

  return { announce }
}

/**
 * Hook for managing form accessibility
 */
export const useFormAccessibility = (formRef: React.RefObject<HTMLFormElement>) => {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = useCallback(() => {
    if (!formRef.current) return []
    return a11y.validation.validateFormLabels(formRef.current)
  }, [formRef])

  const focusFirstError = useCallback(() => {
    if (formRef.current) {
      a11y.focusManagement.focusFirstError(formRef.current)
    }
  }, [formRef])

  const announceError = useCallback((fieldName: string, errorMessage: string) => {
    a11y.screenReader.announce(`Error in ${fieldName}: ${errorMessage}`, 'assertive')
  }, [])

  const setFieldError = useCallback((fieldName: string, errorMessage: string) => {
    setErrors(prev => ({ ...prev, [fieldName]: errorMessage }))
    announceError(fieldName, errorMessage)
  }, [announceError])

  const clearFieldError = useCallback((fieldName: string) => {
    setErrors(prev => {
      const newErrors = { ...prev }
      delete newErrors[fieldName]
      return newErrors
    })
  }, [])

  const clearAllErrors = useCallback(() => {
    setErrors({})
  }, [])

  return {
    errors,
    setFieldError,
    clearFieldError,
    clearAllErrors,
    validateForm,
    focusFirstError,
    announceError,
  }
}

export default useAccessibility
