/**
 * Shared Types Index
 * 
 * Central export point for all shared types used in the modular architecture system.
 */

// Feature types
export type {
  FeatureManifest,
  FeatureDependencies,
  SecurityConfig,
  PerformanceConfig,
  RouteConfig,
  PermissionConfig,
  FeatureMetadata,
  ValidationResult,
  ValidationError,
  ValidationWarning,
  HealthStatus,
  FeatureHealth
} from './feature'

// Adapter types
export type {
  DesignSystemAdapter,
  RoutingAdapter,
  AuthAdapter,
  StorageAdapter,
  AnalyticsAdapter,
  NotificationAdapter,
  ConfigAdapter,
  PerformanceAdapter,
  SecurityAdapter,
  ThemeConfig,
  NavigationOptions,
  LocationInfo,
  User,
  Credentials,
  AuthResult,
  Notification,
  NotificationOptions,
  NotificationAction,
  PerformanceMetrics,
  SanitizeOptions
} from './adapters'

// Validation types
export type {
  ValidationRule,
  ValidationCategory,
  ValidationSeverity,
  ValidationContext,
  ValidationRuleResult,
  ValidationReport,
  ValidationConfig,
  ValidationDetail,
  Recommendation,
  ImportInfo,
  ExportInfo,
  ChunkInfo,
  ValidationRuleId
} from './validation'

// Events and Sponsorships shared types
export type {
  // Payment types
  Payment,
  PaymentStatus,
  PaymentMethod,
  Currency,
  Address,
  PaymentIntent,
  RefundRequest,
  
  // Notification types
  Notification as EventNotification,
  NotificationType,
  NotificationPriority,
  NotificationStatus,
  NotificationTemplate,
  NotificationRequest,
  EmailTemplate,
  
  // Analytics types
  AnalyticsMetric,
  MetricType,
  TimeGranularity,
  AnalyticsQuery,
  AnalyticsDashboard,
  AnalyticsChart,
  ChartDataPoint,
  DateRange,
  
  // QR Code types
  QRCodeData,
  QRCodeValidation,
  
  // Common utility types
  PaginationParams,
  PaginatedResponse,
  ApiResponse,
  ApiError,
  ValidationError as SharedValidationError,
  BulkOperationResult,
  
  // Audit types
  AuditLog,
  ActivityLog,
} from './events-sponsorships-shared'

// Branding types
export type {
  PublisherBranding,
  BrandingTheme,
  BrandingOverride,
  BrandingConfig,
  BrandingPreset,
  DEFAULT_BRANDING,
  BRANDING_PRESETS
} from './branding'

// Export constants
// export { ... } from './event-handlers' // Temporarily commented