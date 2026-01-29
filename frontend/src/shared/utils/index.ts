/**
 * Shared Utility Functions and Helpers
 */

export { ErrorLogger } from './ErrorLogger'
export type { ErrorLogContext } from './ErrorLogger'

export {
  safeErrorMessage,
  safeErrorDetails,
  safeErrorContext,
  ensureError,
  safeConsoleError,
  safeConsoleLog
} from './safeErrorSerialization'

export {
  generateId,
  generateUUID,
  generateShortId,
  generateNumericId,
  generateInvoiceNumber,
  generateCustomerId,
  generateSubscriptionId,
  generatePlanId,
  generateTransactionId
} from './generateId'

export {
  safeLazy,
  safeLazyNamed
} from './safeLazyLoad'

