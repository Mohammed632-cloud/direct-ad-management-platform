/**
 * Adapter Interfaces
 * 
 * Defines the contracts for all adapters used in the modular architecture.
 * Features interact with external systems only through these adapters.
 */

import * as React from 'react';

/**
 * Design System Adapter
 * Provides access to design system components and tokens
 */
export interface DesignSystemAdapter {
  /** Get a component from the design system */
  getComponent: (name: string) => React.ComponentType<any>;
  
  /** Get a design token value */
  getToken: (path: string) => string;
  
  /** Get the current theme configuration */
  getTheme: () => ThemeConfig;
  
  /** Check if a component exists in the design system */
  hasComponent: (name: string) => boolean;
  
  /** Get available component names */
  getAvailableComponents: () => string[];
  
  /** Get component props interface */
  getComponentProps: (name: string) => Record<string, unknown>;
}

export interface ThemeConfig {
  name: string;
  colors: Record<string, string>;
  spacing: Record<string, string>;
  typography: Record<string, unknown>;
  breakpoints: Record<string, string>;
}

/**
 * Routing Adapter
 * Provides navigation and routing functionality
 */
export interface RoutingAdapter {
  /** Navigate to a specific path */
  navigate: (path: string, options?: NavigationOptions) => void;
  
  /** Get current location information */
  getLocation: () => LocationInfo;
  
  /** Get route parameters */
  getParams: () => Record<string, string>;
  
  /** Get query parameters */
  getQuery: () => Record<string, string>;
  
  /** Create a link URL */
  createLink: (to: string, params?: Record<string, unknown>) => string;
  
  /** Go back in history */
  goBack: () => void;
  
  /** Go forward in history */
  goForward: () => void;
  
  /** Replace current route */
  replace: (path: string, options?: NavigationOptions) => void;
  
  /** Listen to route changes */
  listen: (callback: (location: LocationInfo) => void) => () => void;
}

export interface NavigationOptions {
  replace?: boolean;
  state?: any;
  preserveQuery?: boolean;
}

export interface LocationInfo {
  pathname: string;
  search: string;
  hash: string;
  state?: any;
  key?: string;
}

/**
 * Authentication Adapter
 * Provides authentication and authorization functionality
 */
export interface AuthAdapter {
  /** Get the currently authenticated user */
  getCurrentUser: () => User | null;
  
  /** Check if user has a specific permission */
  hasPermission: (permission: string) => boolean;
  
  /** Check if user has any of the specified roles */
  hasRole: (roles: string | string[]) => boolean;
  
  /** Authenticate user with credentials */
  login: (credentials: Credentials) => Promise<AuthResult>;
  
  /** Sign out the current user */
  logout: () => Promise<void>;
  
  /** Refresh authentication token */
  refreshToken: () => Promise<string>;
  
  /** Check if user is authenticated */
  isAuthenticated: () => boolean;
  
  /** Listen to authentication state changes */
  onAuthStateChange: (callback: (user: User | null) => void) => () => void;
}

export interface User {
  id: string;
  email: string;
  name: string;
  roles: string[];
  permissions: string[];
  avatar?: string;
  metadata?: Record<string, unknown>;
}

export interface Credentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthResult {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

/**
 * Storage Adapter
 * Provides data storage and retrieval functionality
 */
export interface StorageAdapter {
  /** Get a value from storage */
  get: (key: string) => any;
  
  /** Set a value in storage */
  set: (key: string, value: any) => void;
  
  /** Remove a value from storage */
  remove: (key: string) => void;
  
  /** Clear all storage */
  clear: () => void;
  
  /** Check if a key exists */
  has: (key: string) => boolean;
  
  /** Get all keys */
  keys: () => string[];
  
  /** Get storage size */
  size: () => number;
  
  /** Listen to storage changes */
  listen: (callback: (key: string, value: any) => void) => () => void;
}

/**
 * Analytics Adapter
 * Provides analytics and tracking functionality
 */
export interface AnalyticsAdapter {
  /** Track an event */
  track: (event: string, properties?: Record<string, unknown>) => void;
  
  /** Track a page view */
  page: (path: string, properties?: Record<string, unknown>) => void;
  
  /** Identify a user */
  identify: (userId: string, traits?: Record<string, unknown>) => void;
  
  /** Track user interaction */
  interaction: (element: string, action: string, properties?: Record<string, unknown>) => void;
  
  /** Track performance metrics */
  performance: (metric: string, value: number, properties?: Record<string, unknown>) => void;
  
  /** Track errors */
  trackError: (error: Error | string, properties?: Record<string, unknown>) => void;
  
  /** Track errors */
  error: (error: Error, context?: Record<string, unknown>) => void;
  
  /** Set user properties */
  setUserProperties: (properties: Record<string, unknown>) => void;
}

/**
 * Notification Adapter
 * Provides user notification functionality
 */
export interface NotificationAdapter {
  /** Show a success notification */
  success: (message: string, options?: NotificationOptions) => void;
  
  /** Show an error notification */
  error: (message: string, options?: NotificationOptions) => void;
  
  /** Show a warning notification */
  warning: (message: string, options?: NotificationOptions) => void;
  
  /** Show an info notification */
  info: (message: string, options?: NotificationOptions) => void;
  
  /** Show a custom notification */
  show: (notification: Notification) => void;
  
  /** Dismiss a notification */
  dismiss: (id: string) => void;
  
  /** Dismiss all notifications */
  dismissAll: () => void;
}

export interface NotificationOptions {
  duration?: number;
  persistent?: boolean;
  actions?: NotificationAction[];
  icon?: string;
}

export interface Notification {
  id?: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  title?: string;
  options?: NotificationOptions;
}

export interface NotificationAction {
  label: string;
  action: () => void;
}

/**
 * Configuration Adapter
 * Provides access to application configuration
 */
export interface ConfigAdapter {
  /** Get a configuration value */
  get: (key: string, defaultValue?: any) => any;
  
  /** Check if a feature flag is enabled */
  isFeatureEnabled: (feature: string) => boolean;
  
  /** Get environment name */
  getEnvironment: () => string;
  
  /** Get API base URL */
  getApiUrl: () => string;
  
  /** Get configuration for a specific feature */
  getFeatureConfig: (feature: string) => Record<string, unknown>;
}

/**
 * Performance Adapter
 * Provides performance monitoring and optimization
 */
export interface PerformanceAdapter {
  /** Start a performance measurement */
  startMeasurement: (name: string) => void;
  
  /** End a performance measurement */
  endMeasurement: (name: string) => number;
  
  /** Record a performance metric */
  recordMetric: (name: string, value: number, unit?: string) => void;
  
  /** Get performance metrics */
  getMetrics: () => PerformanceMetrics;
  
  /** Monitor component render time */
  monitorComponent: (componentName: string) => (WrappedComponent: React.ComponentType) => React.ComponentType;
  
  /** Report performance data */
  report: () => void;
}

export interface PerformanceMetrics {
  renderTime: number;
  bundleSize: number;
  memoryUsage: number;
  domNodes: number;
  customMetrics: Record<string, number>;
}

/**
 * Security Adapter
 * Provides security validation and protection
 */
export interface SecurityAdapter {
  /** Sanitize user input */
  sanitizeInput: (input: string, options?: SanitizeOptions) => string;
  
  /** Validate CSRF token */
  validateCsrfToken: (token: string) => boolean;
  
  /** Generate CSRF token */
  generateCsrfToken: () => string;
  
  /** Check rate limiting */
  checkRateLimit: (key: string) => boolean;
  
  /** Validate permissions */
  validatePermissions: (required: string[], user?: User) => boolean;
  
  /** Encrypt sensitive data */
  encrypt: (data: string) => string;
  
  /** Decrypt sensitive data */
  decrypt: (encryptedData: string) => string;
  
  /** Audit security actions */
  auditAction: (action: string, metadata?: Record<string, unknown>) => void;
  
  /** Hash data */
  hash: (data: string) => string;
}

export interface SanitizeOptions {
  allowedTags?: string[];
  allowedAttributes?: Record<string, string[]>;
  stripTags?: boolean;
}