/**
 * Events and Sponsorships Shared Services
 * Central export point for all shared services used by both modules
 */

// Payment Service
export {
  paymentService,
  MockPaymentService,
  type PaymentServiceInterface,
  type PaymentMethod,
  type PaymentIntent,
  type RefundRequest,
  type Refund,
} from '../paymentService';

// Notification Service
export {
  notificationService,
  MockNotificationService,
  type NotificationServiceInterface,
  type EmailTemplate,
  type EmailNotification,
  type EmailAttachment,
  type SMSNotification,
  type NotificationResult,
} from '../notificationService';

// QR Code Service
export {
  qrCodeService,
  MockQRCodeService,
  type QRCodeServiceInterface,
  type QRCodeData,
  type QRCodeValidationResult,
} from '../qrCodeService';

// Analytics Service
export {
  analyticsService,
  MockAnalyticsService,
  type AnalyticsServiceInterface,
  type AnalyticsEvent,
  type MetricData,
  type TimeSeriesData,
  type AnalyticsQuery,
  type AnalyticsReport,
  type ConversionFunnel,
} from '../analyticsService';
