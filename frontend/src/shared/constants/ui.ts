/**
 * UI Constants - Shared across components
 * Zero-risk extraction of magic numbers and strings
 */

// Table Configuration
export const TABLE_CONSTANTS = {
  ROW_HEIGHT: 48,
  ACTION_BUTTON_SIZE: 36, // h-9 w-9
  LARGE_DATASET_THRESHOLD: 1000,
  DEFAULT_PAGE_SIZE: 25,
  SORT_COMPLEXITY_THRESHOLD: 2, // When to use memoized sorting
} as const

// Form Configuration  
export const FORM_CONSTANTS = {
  FIELD_HEIGHT_REGULAR: 40,
  FIELD_HEIGHT_MODAL: 36,
  DEBOUNCE_DELAY: 300,
  MAX_FILE_SIZE_MB: 10,
  VALIDATION_DEBOUNCE: 300,
} as const

// Animation Durations (milliseconds)
export const ANIMATION_CONSTANTS = {
  INSTANT: 0,
  FAST: 150,
  NORMAL: 200,
  SLOW: 300,
  BUFFER_DELAY: 50, // Small buffer for stability
} as const

// Performance Thresholds
export const PERFORMANCE_CONSTANTS = {
  SLOW_OPERATION_THRESHOLD: 100, // ms
  SLOW_RENDER_THRESHOLD: 16, // ms (60fps)
  MEMORY_WARNING_THRESHOLD: 100, // MB
  BUNDLE_SIZE_WARNING: 500, // KB
} as const

// Validation Rules
export const VALIDATION_CONSTANTS = {
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 100,
  MIN_PRICE: 0,
  MAX_DESCRIPTION_LENGTH: 1000,
  MAX_PRODUCT_CODE_LENGTH: 50,
  MAX_CATEGORY_LENGTH: 50,
  MAX_SERVICE_TYPE_LENGTH: 50,
  MAX_CONTENT_TYPE_LENGTH: 50,
  CENTER_TOLERANCE_PX: 2, // Visual regression testing
} as const

// Time Constants (milliseconds)
export const TIME_CONSTANTS = {
  THIRTY_DAYS_MS: 30 * 24 * 60 * 60 * 1000,
  ONE_DAY_MS: 24 * 60 * 60 * 1000,
  ONE_HOUR_MS: 60 * 60 * 1000,
  ONE_MINUTE_MS: 60 * 1000,
  MONTHS_PER_YEAR: 12,
  DEFAULT_SCHEDULE_ITEMS: 12,
} as const

// File Operations
export const FILE_CONSTANTS = {
  ZIP_CREATION_DELAY: 1000, // ms
  DOWNLOAD_DELAY_BETWEEN_FILES: 500, // ms
  SMALL_DOWNLOAD_DELAY: 300, // ms
} as const

// Tooltip Configuration
export const TOOLTIP_CONSTANTS = {
  DEFAULT_DELAY: 500, // ms
  HIDE_DELAY: 100, // ms
  POSITION_OFFSET_Y: -10, // px
} as const

// Service Rates (for time tracking)
export const SERVICE_RATE_CONSTANTS = {
  DEVELOPMENT_RATE: 100,
  DESIGN_RATE: 80,
  CONSULTING_RATE: 120,
  TRAINING_RATE: 90,
} as const

// Screen Size Thresholds
export const SCREEN_CONSTANTS = {
  MAX_WIDTH_PERCENTAGE: 95,
  MAX_HEIGHT_PERCENTAGE: 95,
} as const

// Undo/Redo Configuration
export const HISTORY_CONSTANTS = {
  MAX_HISTORY_SIZE: 50,
} as const