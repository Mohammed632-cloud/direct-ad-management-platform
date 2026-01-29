/**
 * Shared Data Models and Types for Events and Sponsorships Management System
 * 
 * This file contains TypeScript interfaces, types, and enums that are shared
 * between the Events and Sponsorships modules.
 */

// ============================================================================
// Payment Models
// ============================================================================

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'partially_refunded';
export type PaymentMethod = 'credit_card' | 'debit_card' | 'digital_wallet' | 'bank_transfer' | 'check';
export type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD';

export interface Payment {
  id: string;
  organizationId: string;
  
  // Payment Details
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  paymentMethod: PaymentMethod;
  
  // Transaction Information
  transactionId?: string;
  paymentIntentId?: string;
  receiptUrl?: string;
  
  // Related Entity
  entityType: 'ticket_order' | 'sponsorship' | 'invoice';
  entityId: string;
  
  // Customer Information
  customerEmail: string;
  customerName: string;
  billingAddress?: Address;
  
  // Fees and Breakdown
  subtotal: number;
  tax: number;
  processingFee: number;
  platformFee: number;
  discount: number;
  
  // Refund Information
  refundedAmount?: number;
  refundReason?: string;
  refundedAt?: Date;
  
  // Metadata
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
  processedAt?: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: Currency;
  paymentMethod: PaymentMethod;
  customerEmail: string;
  metadata?: Record<string, unknown>;
}

export interface RefundRequest {
  paymentId: string;
  amount: number;
  reason: string;
  refundMethod?: 'original' | 'manual';
}

// ============================================================================
// Notification Models
// ============================================================================

export type NotificationType = 
  | 'email' 
  | 'sms' 
  | 'push' 
  | 'in_app';

export type NotificationPriority = 'low' | 'normal' | 'high' | 'urgent';

export type NotificationStatus = 
  | 'pending' 
  | 'queued' 
  | 'sent' 
  | 'delivered' 
  | 'failed' 
  | 'bounced';

export type NotificationTemplate = 
  // Event Notifications
  | 'ticket_purchase_confirmation'
  | 'ticket_transfer_sent'
  | 'ticket_transfer_received'
  | 'event_reminder'
  | 'event_update'
  | 'event_cancellation'
  | 'refund_processed'
  | 'waitlist_available'
  // Sponsorship Notifications
  | 'sponsorship_inquiry_received'
  | 'proposal_sent'
  | 'contract_sent'
  | 'contract_signed'
  | 'payment_reminder'
  | 'payment_received'
  | 'benefit_deadline_reminder'
  | 'benefit_delivered';

export interface Notification {
  id: string;
  organizationId: string;
  
  // Notification Details
  type: NotificationType;
  template: NotificationTemplate;
  priority: NotificationPriority;
  status: NotificationStatus;
  
  // Recipient Information
  recipientEmail?: string;
  recipientPhone?: string;
  recipientUserId?: string;
  
  // Content
  subject: string;
  body: string;
  htmlBody?: string;
  
  // Related Entity
  entityType: 'event' | 'ticket' | 'order' | 'sponsorship' | 'contract';
  entityId: string;
  
  // Delivery Information
  sentAt?: Date;
  deliveredAt?: Date;
  failedAt?: Date;
  errorMessage?: string;
  retryCount: number;
  maxRetries: number;
  
  // Tracking
  openedAt?: Date;
  clickedAt?: Date;
  
  // Metadata
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationRequest {
  type: NotificationType;
  template: NotificationTemplate;
  recipientEmail?: string;
  recipientPhone?: string;
  recipientUserId?: string;
  entityType: 'event' | 'ticket' | 'order' | 'sponsorship' | 'contract';
  entityId: string;
  templateData?: Record<string, unknown>;
  priority?: NotificationPriority;
  scheduledFor?: Date;
}

export interface EmailTemplate {
  id: string;
  name: NotificationTemplate;
  subject: string;
  bodyTemplate: string;
  htmlTemplate?: string;
  variables: string[];
}

// ============================================================================
// Analytics Models
// ============================================================================

export type MetricType = 
  | 'revenue'
  | 'tickets_sold'
  | 'attendance_rate'
  | 'conversion_rate'
  | 'average_order_value'
  | 'sponsorship_value'
  | 'benefit_fulfillment_rate';

export type TimeGranularity = 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year';

export interface AnalyticsMetric {
  id: string;
  organizationId: string;
  
  // Metric Details
  metricType: MetricType;
  value: number;
  previousValue?: number;
  changePercentage?: number;
  
  // Time Period
  startDate: Date;
  endDate: Date;
  granularity: TimeGranularity;
  
  // Related Entity
  entityType: 'event' | 'sponsorship' | 'organization';
  entityId?: string;
  
  // Breakdown
  breakdown?: Record<string, number>;
  
  // Metadata
  metadata?: Record<string, unknown>;
  calculatedAt: Date;
}

export interface AnalyticsQuery {
  organizationId: string;
  metricTypes: MetricType[];
  startDate: Date;
  endDate: Date;
  granularity: TimeGranularity;
  entityType?: 'event' | 'sponsorship' | 'organization';
  entityId?: string;
  includeComparison?: boolean;
}

export interface AnalyticsDashboard {
  id: string;
  organizationId: string;
  name: string;
  metrics: AnalyticsMetric[];
  charts: AnalyticsChart[];
  dateRange: DateRange;
  refreshedAt: Date;
}

export interface AnalyticsChart {
  id: string;
  type: 'line' | 'bar' | 'pie' | 'area' | 'funnel';
  title: string;
  metricType: MetricType;
  data: ChartDataPoint[];
}

export interface ChartDataPoint {
  label: string;
  value: number;
  date?: Date;
  metadata?: Record<string, unknown>;
}

export interface DateRange {
  startDate: Date;
  endDate: Date;
}

// ============================================================================
// QR Code Models
// ============================================================================

export interface QRCodeData {
  id: string;
  type: 'ticket' | 'check_in' | 'sponsor_asset';
  entityId: string;
  data: string;
  expiresAt?: Date;
  metadata?: Record<string, unknown>;
}

export interface QRCodeValidation {
  isValid: boolean;
  qrCodeData?: QRCodeData;
  errorMessage?: string;
  validatedAt: Date;
}

// ============================================================================
// Common Utility Types
// ============================================================================

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  field?: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface BulkOperationResult<T> {
  successful: T[];
  failed: Array<{
    item: T;
    error: ApiError;
  }>;
  totalProcessed: number;
  successCount: number;
  failureCount: number;
}

// ============================================================================
// Audit and Tracking
// ============================================================================

export interface AuditLog {
  id: string;
  organizationId: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  changes?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  description: string;
  entityType?: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  timestamp: Date;
}
