/**
 * Validation Schemas for Events and Sponsorships Shared Models
 * 
 * This file contains validation functions and schemas for shared data structures.
 * Uses a simple validation approach that can be easily integrated with form libraries.
 */

import type {
  Payment,
  PaymentIntent,
  RefundRequest,
  Notification,
  NotificationRequest,
  AnalyticsQuery,
  QRCodeData,
  Address,
  ValidationError,
  Currency,
} from '../types/events-sponsorships-shared';

// ============================================================================
// Validation Utilities
// ============================================================================

export class ValidationResult {
  private errors: ValidationError[] = [];

  addError(field: string, message: string, code: string): void {
    this.errors.push({ field, message, code });
  }

  isValid(): boolean {
    return this.errors.length === 0;
  }

  getErrors(): ValidationError[] {
    return this.errors;
  }

  getFieldErrors(field: string): ValidationError[] {
    return this.errors.filter(e => e.field === field);
  }
}

// ============================================================================
// Common Validators
// ============================================================================

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[\d\s\-()]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const isValidCurrency = (currency: string): currency is Currency => {
  return ['USD', 'EUR', 'GBP', 'CAD', 'AUD'].includes(currency);
};

export const isPositiveNumber = (value: number): boolean => {
  return typeof value === 'number' && value > 0 && !isNaN(value);
};

export const isNonNegativeNumber = (value: number): boolean => {
  return typeof value === 'number' && value >= 0 && !isNaN(value);
};

export const isValidDate = (date: any): boolean => {
  return date instanceof Date && !isNaN(date.getTime());
};

export const isFutureDate = (date: Date): boolean => {
  return isValidDate(date) && date.getTime() > Date.now();
};

export const isPastDate = (date: Date): boolean => {
  return isValidDate(date) && date.getTime() < Date.now();
};

// ============================================================================
// Address Validation
// ============================================================================

export const validateAddress = (address: Partial<Address>): ValidationResult => {
  const result = new ValidationResult();

  if (!address.street || address.street.trim().length === 0) {
    result.addError('street', 'Street address is required', 'REQUIRED');
  }

  if (!address.city || address.city.trim().length === 0) {
    result.addError('city', 'City is required', 'REQUIRED');
  }

  if (!address.state || address.state.trim().length === 0) {
    result.addError('state', 'State is required', 'REQUIRED');
  }

  if (!address.zipCode || address.zipCode.trim().length === 0) {
    result.addError('zipCode', 'ZIP code is required', 'REQUIRED');
  } else if (!/^\d{5}(-\d{4})?$/.test(address.zipCode)) {
    result.addError('zipCode', 'Invalid ZIP code format', 'INVALID_FORMAT');
  }

  if (!address.country || address.country.trim().length === 0) {
    result.addError('country', 'Country is required', 'REQUIRED');
  }

  return result;
};

// ============================================================================
// Payment Validation
// ============================================================================

export const validatePaymentIntent = (intent: Partial<PaymentIntent>): ValidationResult => {
  const result = new ValidationResult();

  if (!intent.total || !isPositiveNumber(intent.total)) {
    result.addError('amount', 'Amount must be a positive number', 'INVALID_AMOUNT');
  }

  if (!intent.currency || !isValidCurrency(intent.currency)) {
    result.addError('currency', 'Invalid currency code', 'INVALID_CURRENCY');
  }

  if (!intent.paymentMethod) {
    result.addError('paymentMethod', 'Payment method is required', 'REQUIRED');
  }

  if (!intent.customerEmail || !isValidEmail(intent.customerEmail)) {
    result.addError('customerEmail', 'Valid email address is required', 'INVALID_EMAIL');
  }

  return result;
};

export const validateRefundRequest = (request: Partial<RefundRequest>): ValidationResult => {
  const result = new ValidationResult();

  if (!request.paymentId || request.paymentId.trim().length === 0) {
    result.addError('paymentId', 'Payment ID is required', 'REQUIRED');
  }

  if (!request.total || !isPositiveNumber(request.total)) {
    result.addError('amount', 'Refund amount must be a positive number', 'INVALID_AMOUNT');
  }

  if (!request.reason || request.reason.trim().length === 0) {
    result.addError('reason', 'Refund reason is required', 'REQUIRED');
  } else if (request.reason.length < 10) {
    result.addError('reason', 'Refund reason must be at least 10 characters', 'TOO_SHORT');
  }

  return result;
};

export const validatePayment = (payment: Partial<Payment>): ValidationResult => {
  const result = new ValidationResult();

  if (!payment.total || !isPositiveNumber(payment.total)) {
    result.addError('amount', 'Amount must be a positive number', 'INVALID_AMOUNT');
  }

  if (!payment.currency || !isValidCurrency(payment.currency)) {
    result.addError('currency', 'Invalid currency code', 'INVALID_CURRENCY');
  }

  if (!payment.paymentMethod) {
    result.addError('paymentMethod', 'Payment method is required', 'REQUIRED');
  }

  if (!payment.entityType || !['ticket_order', 'sponsorship', 'invoice'].includes(payment.entityType)) {
    result.addError('entityType', 'Invalid entity type', 'INVALID_ENTITY_TYPE');
  }

  if (!payment.entityId || payment.entityId.trim().length === 0) {
    result.addError('entityId', 'Entity ID is required', 'REQUIRED');
  }

  if (!payment.customerEmail || !isValidEmail(payment.customerEmail)) {
    result.addError('customerEmail', 'Valid email address is required', 'INVALID_EMAIL');
  }

  if (!payment.customerName || payment.customerName.trim().length === 0) {
    result.addError('customerName', 'Customer name is required', 'REQUIRED');
  }

  // Validate amounts add up correctly
  if (payment.total && payment.subtotal && payment.tax !== undefined && 
      payment.processingFee !== undefined && payment.platformFee !== undefined && 
      payment.discount !== undefined) {
    const calculatedTotal = payment.subtotal + payment.tax + payment.processingFee + 
                           payment.platformFee - payment.discount;
    if (Math.abs(calculatedTotal - payment.total) > 0.01) {
      result.addError('amount', 'Total amount does not match breakdown', 'AMOUNT_MISMATCH');
    }
  }

  return result;
};

// ============================================================================
// Notification Validation
// ============================================================================

export const validateNotificationRequest = (request: Partial<NotificationRequest>): ValidationResult => {
  const result = new ValidationResult();

  if (!request.type) {
    result.addError('type', 'Notification type is required', 'REQUIRED');
  }

  if (!request.template) {
    result.addError('template', 'Notification template is required', 'REQUIRED');
  }

  if (!request.entityType || !['event', 'ticket', 'order', 'sponsorship', 'contract'].includes(request.entityType)) {
    result.addError('entityType', 'Invalid entity type', 'INVALID_ENTITY_TYPE');
  }

  if (!request.entityId || request.entityId.trim().length === 0) {
    result.addError('entityId', 'Entity ID is required', 'REQUIRED');
  }

  // Validate recipient based on notification type
  if (request.type === 'email') {
    if (!request.recipientEmail || !isValidEmail(request.recipientEmail)) {
      result.addError('recipientEmail', 'Valid email address is required for email notifications', 'INVALID_EMAIL');
    }
  }

  if (request.type === 'sms') {
    if (!request.recipientPhone || !isValidPhone(request.recipientPhone)) {
      result.addError('recipientPhone', 'Valid phone number is required for SMS notifications', 'INVALID_PHONE');
    }
  }

  if (request.type === 'push' || request.type === 'in_app') {
    if (!request.recipientUserId || request.recipientUserId.trim().length === 0) {
      result.addError('recipientUserId', 'User ID is required for push/in-app notifications', 'REQUIRED');
    }
  }

  if (request.scheduledFor && !isFutureDate(request.scheduledFor)) {
    result.addError('scheduledFor', 'Scheduled time must be in the future', 'INVALID_DATE');
  }

  return result;
};

export const validateNotification = (notification: Partial<Notification>): ValidationResult => {
  const result = new ValidationResult();

  if (!notification.type) {
    result.addError('type', 'Notification type is required', 'REQUIRED');
  }

  if (!notification.template) {
    result.addError('template', 'Notification template is required', 'REQUIRED');
  }

  if (!notification.subject || notification.subject.trim().length === 0) {
    result.addError('subject', 'Subject is required', 'REQUIRED');
  }

  if (!notification.body || notification.body.trim().length === 0) {
    result.addError('body', 'Body is required', 'REQUIRED');
  }

  if (notification.retryCount !== undefined && notification.maxRetries !== undefined) {
    if (notification.retryCount > notification.maxRetries) {
      result.addError('retryCount', 'Retry count cannot exceed max retries', 'INVALID_RETRY_COUNT');
    }
  }

  return result;
};

// ============================================================================
// Analytics Validation
// ============================================================================

export const validateAnalyticsQuery = (query: Partial<AnalyticsQuery>): ValidationResult => {
  const result = new ValidationResult();

  if (!query.organizationId || query.organizationId.trim().length === 0) {
    result.addError('organizationId', 'Organization ID is required', 'REQUIRED');
  }

  if (!query.metricTypes || query.metricTypes.length === 0) {
    result.addError('metricTypes', 'At least one metric type is required', 'REQUIRED');
  }

  if (!query.startDate || !isValidDate(query.startDate)) {
    result.addError('startDate', 'Valid start date is required', 'INVALID_DATE');
  }

  if (!query.endDate || !isValidDate(query.endDate)) {
    result.addError('endDate', 'Valid end date is required', 'INVALID_DATE');
  }

  if (query.startDate && query.endDate && query.startDate >= query.endDate) {
    result.addError('endDate', 'End date must be after start date', 'INVALID_DATE_RANGE');
  }

  if (!query.granularity) {
    result.addError('granularity', 'Time granularity is required', 'REQUIRED');
  }

  if (query.entityType && !['event', 'sponsorship', 'organization'].includes(query.entityType)) {
    result.addError('entityType', 'Invalid entity type', 'INVALID_ENTITY_TYPE');
  }

  if (query.entityType && query.entityType !== 'organization' && !query.entityId) {
    result.addError('entityId', 'Entity ID is required when entity type is specified', 'REQUIRED');
  }

  return result;
};

// ============================================================================
// QR Code Validation
// ============================================================================

export const validateQRCodeData = (qrData: Partial<QRCodeData>): ValidationResult => {
  const result = new ValidationResult();

  if (!qrData.type || !['ticket', 'check_in', 'sponsor_asset'].includes(qrData.type)) {
    result.addError('type', 'Invalid QR code type', 'INVALID_TYPE');
  }

  if (!qrData.entityId || qrData.entityId.trim().length === 0) {
    result.addError('entityId', 'Entity ID is required', 'REQUIRED');
  }

  if (!qrData.data || qrData.data.trim().length === 0) {
    result.addError('data', 'QR code data is required', 'REQUIRED');
  }

  if (qrData.expiresAt && isPastDate(qrData.expiresAt)) {
    result.addError('expiresAt', 'Expiration date cannot be in the past', 'INVALID_DATE');
  }

  return result;
};

// ============================================================================
// Batch Validation
// ============================================================================

export const validateBatch = <T>(
  items: T[],
  validator: (item: T) => ValidationResult
): { valid: T[]; invalid: Array<{ item: T; errors: ValidationError[] }> } => {
  const valid: T[] = [];
  const invalid: Array<{ item: T; errors: ValidationError[] }> = [];

  items.forEach(item => {
    const result = validator(item);
    if (result.isValid()) {
      valid.push(item);
    } else {
      invalid.push({ item, errors: result.getErrors() });
    }
  });

  return { valid, invalid };
};
