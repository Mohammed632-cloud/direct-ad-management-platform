/**
 * Centralized constants export
 * All application constants available from a single import
 */

// Re-export all constant modules
export * from './ui'
export * from './performance'
export * from './validation'
export * from './timeouts'

// Convenience re-exports for commonly used constants
export {
  TABLE_CONSTANTS,
  FORM_CONSTANTS,
  ANIMATION_CONSTANTS,
  PERFORMANCE_CONSTANTS,
  VALIDATION_CONSTANTS,
  TIME_CONSTANTS,
} from './ui'

export {
  PERFORMANCE_THRESHOLDS,
  OPTIMIZATION_SETTINGS,
} from './performance'

export {
  FIELD_LENGTHS,
  NUMERIC_LIMITS,
  VALIDATION_PATTERNS,
} from './validation'

export {
  UI_DELAYS,
  NETWORK_TIMEOUTS,
  INTERACTION_DELAYS,
} from './timeouts'