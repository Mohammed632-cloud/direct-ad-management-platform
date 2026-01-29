/**
 * AccessibilityProvider Component
 * 
 * Provides accessibility context and features to child components
 */
import React, { createContext, useContext, useCallback, useEffect, useState } from 'react'
import { a11y } from '@/shared/utils/accessibility'

interface AccessibilityContextValue {
  /**
   * Announce message to screen readers
   */
  announce: (message: string, priority?: 'polite' | 'assertive') => void
  /**
   * Check if reduced motion is preferred
   */
  prefersReducedMotion: boolean
  /**
   * Check if high contrast is preferred
   */
  prefersHighContrast: boolean
  /**
   * Current keyboard navigation mode
   */
  keyboardNavigationActive: boolean
  /**
   * Enable/disable keyboard navigation indicators
   */
  setKeyboardNavigationActive: (active: boolean) => void
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined)

interface AccessibilityProviderProps {
  children: React.ReactNode
}

/**
 * Provider component for accessibility features
 */
export const AccessibilityProvider: React.FC<AccessibilityProviderProps> = ({ children }) => {
  const [keyboardNavigationActive, setKeyboardNavigationActive] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [prefersHighContrast, setPrefersHighContrast] = useState(false)

  // Detect user preferences
  useEffect(() => {
    // Check for reduced motion preference
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(reducedMotionQuery.matches)
    
    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }
    
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange)

    // Check for high contrast preference
    const highContrastQuery = window.matchMedia('(prefers-contrast: high)')
    setPrefersHighContrast(highContrastQuery.matches)
    
    const handleHighContrastChange = (e: MediaQueryListEvent) => {
      setPrefersHighContrast(e.matches)
    }
    
    highContrastQuery.addEventListener('change', handleHighContrastChange)

    return () => {
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange)
      highContrastQuery.removeEventListener('change', handleHighContrastChange)
    }
  }, [])

  // Detect keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        setKeyboardNavigationActive(true)
      }
    }

    const handleMouseDown = () => {
      setKeyboardNavigationActive(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleMouseDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleMouseDown)
    }
  }, [])

  // Apply keyboard navigation class to body
  useEffect(() => {
    if (keyboardNavigationActive) {
      document.body.classList.add('keyboard-navigation-active')
    } else {
      document.body.classList.remove('keyboard-navigation-active')
    }
  }, [keyboardNavigationActive])

  // Apply reduced motion class to body
  useEffect(() => {
    if (prefersReducedMotion) {
      document.body.classList.add('prefers-reduced-motion')
    } else {
      document.body.classList.remove('prefers-reduced-motion')
    }
  }, [prefersReducedMotion])

  // Apply high contrast class to body
  useEffect(() => {
    if (prefersHighContrast) {
      document.body.classList.add('prefers-high-contrast')
    } else {
      document.body.classList.remove('prefers-high-contrast')
    }
  }, [prefersHighContrast])

  const announce = useCallback((message: string, priority: 'polite' | 'assertive' = 'polite') => {
    a11y.screenReader.announce(message, priority)
  }, [])

  const value: AccessibilityContextValue = {
    announce,
    prefersReducedMotion,
    prefersHighContrast,
    keyboardNavigationActive,
    setKeyboardNavigationActive,
  }

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  )
}

/**
 * Hook to use accessibility context
 */
export const useAccessibilityContext = (): AccessibilityContextValue => {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibilityContext must be used within AccessibilityProvider')
  }
  return context
}

/**
 * Skip to content link component
 */
export const SkipToContent: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-ocean-600 focus:text-white focus:rounded-md focus:shadow-lg"
    >
      Skip to main content
    </a>
  )
}

/**
 * Live region component for announcements
 */
interface LiveRegionProps {
  message: string
  priority?: 'polite' | 'assertive'
  clearAfter?: number
}

export const LiveRegion: React.FC<LiveRegionProps> = ({
  message,
  priority = 'polite',
  clearAfter = 1000,
}) => {
  const [currentMessage, setCurrentMessage] = useState(message)

  useEffect(() => {
    setCurrentMessage(message)
    
    if (clearAfter > 0) {
      const timer = setTimeout(() => {
        setCurrentMessage('')
      }, clearAfter)
      
      return () => clearTimeout(timer)
    }
  }, [message, clearAfter])

  return (
    <div
      role="status"
      aria-live={priority}
      aria-atomic="true"
      className="sr-only"
    >
      {currentMessage}
    </div>
  )
}

export default AccessibilityProvider
