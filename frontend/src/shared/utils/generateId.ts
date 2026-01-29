/**
 * Generate Unique IDs
 * Utility functions for generating unique identifiers
 */

/**
 * Generate a unique ID with optional prefix
 * 
 * @param prefix - Optional prefix for the ID
 * @returns Unique ID string
 * 
 * @example
 * generateId() // 'id_1234567890_abc123def'
 * generateId('user') // 'user_1234567890_abc123def'
 */
export function generateId(prefix?: string): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 11)
  
  if (prefix) {
    return `${prefix}_${timestamp}_${random}`
  }
  
  return `id_${timestamp}_${random}`
}

/**
 * Generate a UUID v4 (simplified version)
 * 
 * @returns UUID string
 * 
 * @example
 * generateUUID() // '550e8400-e29b-41d4-a716-446655440000'
 */
export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

/**
 * Generate a short ID (alphanumeric, 8 characters)
 * 
 * @returns Short ID string
 * 
 * @example
 * generateShortId() // 'a1b2c3d4'
 */
export function generateShortId(): string {
  return Math.random().toString(36).substring(2, 10)
}

/**
 * Generate a numeric ID
 * 
 * @returns Numeric ID
 * 
 * @example
 * generateNumericId() // 1234567890123
 */
export function generateNumericId(): number {
  return Date.now() * 1000 + Math.floor(Math.random() * 1000)
}

/**
 * Generate an invoice number
 * 
 * @param year - Optional year (defaults to current year)
 * @param sequence - Optional sequence number
 * @returns Invoice number string
 * 
 * @example
 * generateInvoiceNumber() // 'INV-2025-000001'
 * generateInvoiceNumber(2024, 42) // 'INV-2024-000042'
 */
export function generateInvoiceNumber(year?: number, sequence?: number): string {
  const invoiceYear = year || new Date().getFullYear()
  const invoiceSequence = sequence || Math.floor(Math.random() * 999999) + 1
  const paddedSequence = invoiceSequence.toString().padStart(6, '0')
  
  return `INV-${invoiceYear}-${paddedSequence}`
}

/**
 * Generate a customer ID
 * 
 * @returns Customer ID string
 * 
 * @example
 * generateCustomerId() // 'cust_1234567890_abc123def'
 */
export function generateCustomerId(): string {
  return generateId('cust')
}

/**
 * Generate a subscription ID
 * 
 * @returns Subscription ID string
 * 
 * @example
 * generateSubscriptionId() // 'sub_1234567890_abc123def'
 */
export function generateSubscriptionId(): string {
  return generateId('sub')
}

/**
 * Generate a plan ID
 * 
 * @returns Plan ID string
 * 
 * @example
 * generatePlanId() // 'plan_1234567890_abc123def'
 */
export function generatePlanId(): string {
  return generateId('plan')
}

/**
 * Generate a transaction ID
 * 
 * @returns Transaction ID string
 * 
 * @example
 * generateTransactionId() // 'txn_1234567890_abc123def'
 */
export function generateTransactionId(): string {
  return generateId('txn')
}

// Default export for convenience
export default generateId

