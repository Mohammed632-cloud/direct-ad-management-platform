/**
 * Timeout and delay constants
 * Standardized timing values for consistent user experience
 */

// User Interface Delays
export const UI_DELAYS = {
  // Tooltip Timing
  TOOLTIP_SHOW_DELAY: 500,
  TOOLTIP_HIDE_DELAY: 100,
  
  // Animation Durations
  FAST_ANIMATION: 150,
  NORMAL_ANIMATION: 200,
  SLOW_ANIMATION: 300,
  
  // Transition Timing
  HOVER_TRANSITION: 150,
  FOCUS_TRANSITION: 150,
  COLOR_TRANSITION: 200,
  
  // Loading States
  LOADING_SPINNER_DELAY: 200, // Don't show spinner immediately
  SKELETON_DELAY: 300,
  
  // User Feedback
  SUCCESS_MESSAGE_DURATION: 3000,
  ERROR_MESSAGE_DURATION: 5000,
  WARNING_MESSAGE_DURATION: 4000,
} as const

// Network Operation Timeouts
export const NETWORK_TIMEOUTS = {
  // API Calls
  FAST_API_TIMEOUT: 5000,
  NORMAL_API_TIMEOUT: 10000,
  SLOW_API_TIMEOUT: 30000,
  
  // File Operations
  FILE_UPLOAD_TIMEOUT: 60000,
  FILE_DOWNLOAD_TIMEOUT: 30000,
  
  // Real-time Updates
  WEBSOCKET_TIMEOUT: 5000,
  POLLING_INTERVAL: 30000,
} as const

// File Operation Delays
export const FILE_DELAYS = {
  ZIP_CREATION_SIMULATION: 1000,
  DOWNLOAD_BETWEEN_FILES: 500,
  SMALL_DOWNLOAD_GAP: 300,
  PRINT_CLEANUP_DELAY: 1000,
} as const

// Performance Monitoring
export const MONITORING_DELAYS = {
  PERFORMANCE_CHECK_INTERVAL: 2000,
  DIAGNOSTICS_STARTUP_DELAY: 500,
  MEMORY_CHECK_INTERVAL: 10000,
} as const

// Development & Testing
export const DEV_DELAYS = {
  VISUAL_REGRESSION_BUFFER: 50,
  TEST_STABILITY_WAIT: 100,
  MOCK_API_DELAY: 200,
  SIMULATION_DELAY: 300,
} as const

// Debounce & Throttle Standards
export const INTERACTION_DELAYS = {
  // Search & Input
  SEARCH_DEBOUNCE: 300,
  INPUT_VALIDATION_DEBOUNCE: 300,
  FORM_AUTOSAVE_DEBOUNCE: 1000,
  
  // Navigation
  NAVIGATION_DEBOUNCE: 300,
  ROUTE_CHANGE_DELAY: 50,
  
  // Scroll & Resize
  SCROLL_THROTTLE: 16, // ~60fps
  RESIZE_THROTTLE: 100,
  
  // User Actions
  BUTTON_CLICK_DEBOUNCE: 300,
  DOUBLE_CLICK_THRESHOLD: 300,
} as const