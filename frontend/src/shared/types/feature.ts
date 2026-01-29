/**
 * Feature Manifest Types
 * 
 * Defines the structure and configuration for modular features
 * in the Magazine Manager application.
 */

import { 
  AuthAdapter, 
  ConfigAdapter, 
  StorageAdapter, 
  AnalyticsAdapter, 
  NotificationAdapter, 
  DesignSystemAdapter, 
  PerformanceAdapter, 
  SecurityAdapter,
  RoutingAdapter 
} from './adapters';

export interface FeatureManifest {
  /** Unique feature identifier */
  name: string;
  
  /** Semantic version of the feature */
  version: string;
  
  /** Human-readable description of the feature */
  description: string;
  
  /** External dependencies required by the feature */
  dependencies: FeatureDependencies;
  
  /** Security configuration and requirements */
  security: SecurityConfig;
  
  /** Performance budgets and optimization settings */
  performance: PerformanceConfig;
  
  /** Route definitions for the feature */
  routes: RouteConfig[];
  
  /** Permission requirements for the feature */
  permissions: PermissionConfig;
  
  /** Feature metadata */
  metadata?: FeatureMetadata;
  
  /** Feature requirements (alias for permissions for backward compatibility) */
  requirements?: {
    permissions: string[];
  };
  
  /** Feature lifecycle hooks */
  lifecycle?: {
    onInitialize?: () => Promise<void>;
    onError?: (error: Error, context: { phase: string }) => void;
  };
}

export interface FeatureDependencies {
  auth: AuthAdapter;
  config: ConfigAdapter;
  storage: StorageAdapter;
  analytics: AnalyticsAdapter;
  notifications: NotificationAdapter;
  designSystem: DesignSystemAdapter;
  performance: PerformanceAdapter;
  security: SecurityAdapter;
  routing?: RoutingAdapter;
}

export interface SecurityConfig {
  permissions: {
    /** Permissions required for basic feature functionality */
    required: string[];
    /** Optional permissions that enhance feature functionality */
    optional: string[];
  };
  validation: {
    /** Enable input sanitization for all user inputs */
    inputSanitization: boolean;
    /** Enable CSRF protection for state-changing operations */
    csrfProtection: boolean;
    /** Rate limiting configuration */
    rateLimiting: {
      enabled: boolean;
      requestsPerMinute?: number;
      burstLimit?: number;
    };
  };
  /** Content Security Policy directives specific to this feature */
  csp?: {
    scriptSrc?: string[];
    styleSrc?: string[];
    imgSrc?: string[];
  };
}

export interface PerformanceConfig {
  budgets: {
    /** Maximum bundle size in bytes (default: 150KB) */
    bundleSize: number;
    /** Maximum render time in milliseconds (default: 16ms for 60fps) */
    renderTime: number;
    /** Maximum memory usage in bytes (default: 10MB) */
    memoryUsage: number;
    /** Maximum number of DOM nodes */
    domNodes?: number;
  };
  optimization: {
    /** Enable lazy loading for the feature */
    lazyLoading: boolean;
    /** Components that should be memoized for performance */
    memoization: string[];
    /** Enable code splitting for large components */
    codeSplitting?: boolean;
    /** Preload critical resources */
    preload?: string[];
  };
  /** Performance monitoring configuration */
  monitoring?: {
    enabled: boolean;
    sampleRate?: number;
    reportingEndpoint?: string;
  };
}

export interface RouteConfig {
  /** Route path pattern */
  path: string;
  /** Component to render for this route */
  component: string;
  /** Whether this route requires authentication */
  requiresAuth?: boolean;
  /** Required permissions for this route */
  permissions?: string[];
  /** Route metadata */
  meta?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  /** Child routes */
  children?: RouteConfig[];
}

export interface PermissionConfig {
  /** Default permissions granted to all users */
  default: string[];
  /** Role-based permission mappings */
  roles: Record<string, string[]>;
  /** Resource-based permissions */
  resources?: Record<string, string[]>;
}

export interface FeatureMetadata {
  /** Feature author information */
  author?: string;
  /** Repository URL */
  repository?: string;
  /** License information */
  license?: string;
  /** Feature tags for categorization */
  tags?: string[];
  /** Minimum host application version required */
  minHostVersion?: string;
  /** Feature dependencies on other features */
  featureDependencies?: string[];
}

/**
 * Feature validation result
 */
export interface ValidationResult {
  /** Whether the feature passes validation */
  isValid: boolean;
  /** Validation errors */
  errors: ValidationError[];
  /** Validation warnings */
  warnings: ValidationWarning[];
  /** Overall score (0-100) */
  score: number;
  /** Individual metric scores */
  metrics: {
    portability: number;
    security: number;
    performance: number;
    compliance: number;
  };
}

export interface ValidationError {
  code: string;
  message: string;
  severity: 'error' | 'warning' | 'info';
  file?: string;
  line?: number;
  column?: number;
}

export interface ValidationWarning {
  code: string;
  message: string;
  suggestion?: string;
  file?: string;
  line?: number;
}

/**
 * Feature health status
 */
export interface HealthStatus {
  /** Overall health status */
  status: 'healthy' | 'degraded' | 'unhealthy';
  /** Individual feature health */
  features: Record<string, FeatureHealth>;
  /** System-wide metrics */
  metrics: {
    totalFeatures: number;
    healthyFeatures: number;
    degradedFeatures: number;
    unhealthyFeatures: number;
  };
  /** Last health check timestamp */
  lastCheck: Date;
}

export interface FeatureHealth {
  status: 'healthy' | 'degraded' | 'unhealthy';
  metrics: {
    bundleSize: number;
    renderTime: number;
    memoryUsage: number;
    errorRate: number;
  };
  issues: string[];
  lastCheck: Date;
}