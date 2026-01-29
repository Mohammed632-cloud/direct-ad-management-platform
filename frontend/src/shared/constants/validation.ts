/**
 * Validation constants and rules
 * Field length limits, patterns, and validation thresholds
 */

// Field Length Limits
export const FIELD_LENGTHS = {
  // Product Fields
  PRODUCT_NAME_MIN: 2,
  PRODUCT_NAME_MAX: 100,
  PRODUCT_CODE_MIN: 3,
  PRODUCT_CODE_MAX: 50,
  PRODUCT_DESCRIPTION_MAX: 1000,
  PRODUCT_CATEGORY_MAX: 50,
  
  // User Fields
  USER_NAME_MIN: 2,
  USER_NAME_MAX: 50,
  USER_EMAIL_MAX: 255,
  
  // Service Fields
  SERVICE_TYPE_MAX: 50,
  CONTENT_TYPE_MAX: 50,
  
  // General
  GENERAL_TEXT_MIN: 1,
  GENERAL_TEXT_MAX: 255,
} as const

// Numeric Validation
export const NUMERIC_LIMITS = {
  MIN_PRICE: 0,
  MAX_PRICE: 999999.99,
  MIN_QUANTITY: 0,
  MAX_QUANTITY: 999999,
  MIN_PERCENTAGE: 0,
  MAX_PERCENTAGE: 100,
} as const

// Pattern Validation
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PRODUCT_CODE: /^[A-Z0-9-_]+$/i,
  PHONE: /^\+?[\d\s\-\(\)]+$/,
  URL: /^https?:\/\/.+/,
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
  NO_SPACES: /^\S+$/,
} as const

// Validation Timing
export const VALIDATION_TIMING = {
  DEBOUNCE_MS: 300,
  REAL_TIME_DEBOUNCE_MS: 150,
  FORM_SUBMIT_TIMEOUT_MS: 5000,
} as const

// Error Messages
export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  TOO_SHORT: (min: number) => `Must be at least ${min} characters`,
  TOO_LONG: (max: number) => `Must be no more than ${max} characters`,
  INVALID_FORMAT: 'Invalid format',
  PRICE_NEGATIVE: 'Price cannot be negative',
  QUANTITY_NEGATIVE: 'Quantity cannot be negative',
} as const