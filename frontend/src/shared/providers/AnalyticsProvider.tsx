/**
 * Analytics Provider
 * 
 * Provides analytics tracking capabilities throughout the application
 * Initializes Segment and provides hooks for tracking events
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { SegmentAnalyticsService } from '@/features/subscription-management/services/adapters/SegmentAnalyticsService'
import { AnalyticsEvent } from '@/features/subscription-management/types/adapters'

interface AnalyticsContextValue {
  analytics: SegmentAnalyticsService | null
  isInitialized: boolean
  isEnabled: boolean
  trackEvent: (event: AnalyticsEvent) => Promise<void>
  trackPageView: (page: string, properties?: Record<string, unknown>) => Promise<void>
  trackUserAction: (action: string, properties?: Record<string, unknown>) => Promise<void>
  identifyUser: (userId: string, traits?: Record<string, unknown>) => Promise<void>
  trackError: (error: Error, context?: Record<string, unknown>) => Promise<void>
}

const AnalyticsContext = createContext<AnalyticsContextValue | null>(null)

interface AnalyticsProviderProps {
  children: React.ReactNode
  writeKey?: string
  enabled?: boolean
}

export const AnalyticsProvider: React.FC<AnalyticsProviderProps> = ({
  children,
  writeKey,
  enabled = true
}) => {
  const [analytics, setAnalytics] = useState<SegmentAnalyticsService | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const [isEnabled, setIsEnabled] = useState(enabled)

  // Initialize analytics on mount
  useEffect(() => {
    const initAnalytics = async () => {
      try {
        // Get write key from props or environment
        const segmentWriteKey = writeKey || import.meta.env.VITE_SEGMENT_WRITE_KEY || import.meta.env.SEGMENT_WRITE_KEY
        const segmentEnabled = enabled && (import.meta.env.VITE_SEGMENT_ENABLED !== 'false')

        if (!segmentWriteKey) {
          console.warn('[Analytics] No Segment write key found. Analytics disabled.')
          setIsEnabled(false)
          setIsInitialized(true)
          return
        }

        // Create analytics service
        const service = new SegmentAnalyticsService({
          writeKey: segmentWriteKey,
          enabled: segmentEnabled,
          flushInterval: 10000, // 10 seconds
          maxQueueSize: 100
        })

        setAnalytics(service)
        setIsEnabled(segmentEnabled)
        setIsInitialized(true)

        console.log('[Analytics] Initialized successfully')
      } catch (error) {
        console.error('[Analytics] Failed to initialize:', error)
        setIsEnabled(false)
        setIsInitialized(true)
      }
    }

    initAnalytics()

    // Cleanup on unmount
    return () => {
      if (analytics) {
        analytics.close().catch(console.error)
      }
    }
  }, [writeKey, enabled])

  // Track event wrapper
  const trackEvent = useCallback(async (event: AnalyticsEvent) => {
    if (!analytics || !isEnabled) return
    
    try {
      await analytics.trackEvent(event)
    } catch (error) {
      console.error('[Analytics] Failed to track event:', error)
    }
  }, [analytics, isEnabled])

  // Track page view wrapper
  const trackPageView = useCallback(async (page: string, properties?: Record<string, unknown>) => {
    if (!analytics || !isEnabled) return
    
    try {
      await analytics.trackPageView(page, properties)
    } catch (error) {
      console.error('[Analytics] Failed to track page view:', error)
    }
  }, [analytics, isEnabled])

  // Track user action wrapper
  const trackUserAction = useCallback(async (action: string, properties?: Record<string, unknown>) => {
    if (!analytics || !isEnabled) return
    
    try {
      await analytics.trackUserAction(action, properties)
    } catch (error) {
      console.error('[Analytics] Failed to track user action:', error)
    }
  }, [analytics, isEnabled])

  // Identify user wrapper
  const identifyUser = useCallback(async (userId: string, traits?: Record<string, unknown>) => {
    if (!analytics || !isEnabled) return
    
    try {
      await analytics.setUserProperties(userId, traits || {})
    } catch (error) {
      console.error('[Analytics] Failed to identify user:', error)
    }
  }, [analytics, isEnabled])

  // Track error wrapper
  const trackError = useCallback(async (error: Error, context?: Record<string, unknown>) => {
    if (!analytics || !isEnabled) return
    
    try {
      await analytics.trackError(error, context)
    } catch (err) {
      console.error('[Analytics] Failed to track error:', err)
    }
  }, [analytics, isEnabled])

  const value: AnalyticsContextValue = {
    analytics,
    isInitialized,
    isEnabled,
    trackEvent,
    trackPageView,
    trackUserAction,
    identifyUser,
    trackError
  }

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  )
}

/**
 * Hook to access analytics context
 * Throws error if used outside AnalyticsProvider
 */
export function useAnalyticsContext(): AnalyticsContextValue {
  const context = useContext(AnalyticsContext)
  
  if (!context) {
    throw new Error('useAnalyticsContext must be used within AnalyticsProvider')
  }
  
  return context
}

/**
 * Hook for general analytics tracking
 * Safe to use anywhere - returns no-op functions if analytics not available
 */
export function useAnalytics() {
  const context = useContext(AnalyticsContext)
  
  // Return no-op functions if context not available
  if (!context) {
    return {
      trackEvent: async () => {},
      trackPageView: async () => {},
      trackUserAction: async () => {},
      identifyUser: async () => {},
      trackError: async () => {},
      isEnabled: false,
      isInitialized: false
    }
  }
  
  return context
}

/**
 * Hook for automatic page view tracking
 * Tracks page view when component mounts
 */
export function usePageTracking(pageName: string, properties?: Record<string, unknown>) {
  const { trackPageView, isInitialized } = useAnalytics()
  
  useEffect(() => {
    if (isInitialized) {
      trackPageView(pageName, properties)
    }
  }, [pageName, isInitialized, trackPageView])
}

/**
 * Hook for automatic error tracking
 * Returns a function to track errors
 */
export function useErrorTracking() {
  const { trackError } = useAnalytics()
  
  const trackErrorWithContext = useCallback((error: Error, context?: Record<string, unknown>) => {
    trackError(error, {
      ...context,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    })
  }, [trackError])
  
  return { trackError: trackErrorWithContext }
}

/**
 * Hook for tracking user actions with automatic context
 */
export function useActionTracking() {
  const { trackUserAction } = useAnalytics()
  
  const trackAction = useCallback((action: string, properties?: Record<string, unknown>) => {
    trackUserAction(action, {
      ...properties,
      timestamp: new Date().toISOString(),
      page: window.location.pathname
    })
  }, [trackUserAction])
  
  return { trackAction }
}
