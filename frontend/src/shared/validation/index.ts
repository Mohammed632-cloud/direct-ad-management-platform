/**
 * Shared Validation Index
 * 
 * Central export point for all validation functions and schemas.
 */

export {
  // Validation utilities
  ValidationResult,
  isValidEmail,
  isValidPhone,
  isValidUrl,
  isValidCurrency,
  isPositiveNumber,
  isNonNegativeNumber,
  isValidDate,
  isFutureDate,
  isPastDate,
  
  // Address validation
  validateAddress,
  
  // Payment validation
  validatePaymentIntent,
  validateRefundRequest,
  validatePayment,
  
  // Notification validation
  validateNotificationRequest,
  validateNotification,
  
  // Analytics validation
  validateAnalyticsQuery,
  
  // QR Code validation
  validateQRCodeData,
  
  // Batch validation
  validateBatch,
} from './events-sponsorships-validation';
