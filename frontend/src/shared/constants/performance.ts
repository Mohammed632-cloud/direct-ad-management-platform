/**
 * Performance-related constants
 * Thresholds and limits for performance monitoring and optimization
 */

// Performance Monitoring Thresholds
export const PERFORMANCE_THRESHOLDS = {
  // Render Performance
  RENDER_TIME_WARNING: 16, // ms (60fps target)
  RENDER_TIME_CRITICAL: 50, // ms
  
  // Memory Usage
  MEMORY_WARNING_MB: 100,
  MEMORY_CRITICAL_MB: 200,
  
  // Bundle Size
  BUNDLE_SIZE_WARNING_KB: 150,
  BUNDLE_SIZE_CRITICAL_KB: 500,
  
  // Network Operations
  SLOW_OPERATION_MS: 100,
  VERY_SLOW_OPERATION_MS: 1000,
  
  // DOM Operations
  DOM_QUERY_WARNING_MS: 5,
  DOM_MANIPULATION_WARNING_MS: 10,
} as const

// Optimization Settings
export const OPTIMIZATION_SETTINGS = {
  // Memoization Thresholds
  LARGE_DATASET_THRESHOLD: 1000,
  COMPLEX_SORT_THRESHOLD: 2,
  
  // Debounce/Throttle Defaults
  DEFAULT_DEBOUNCE_MS: 300,
  SEARCH_DEBOUNCE_MS: 300,
  RESIZE_THROTTLE_MS: 100,
  SCROLL_THROTTLE_MS: 16, // ~60fps
  
  // Animation Performance
  ANIMATION_FRAME_BUDGET_MS: 16,
  TRANSITION_DURATION_MS: 150,
} as const

// Browser Performance Limits
export const BROWSER_LIMITS = {
  MAX_SAFE_TIMEOUT_MS: 2147483647, // 32-bit signed integer max
  MAX_RECOMMENDED_TIMEOUT_MS: 300000, // 5 minutes
  MAX_STACK_DEPTH: 1000,
  MAX_DOM_NODES_WARNING: 1500,
} as const