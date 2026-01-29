/**
 * Utility Functions for Events and Sponsorships Data Transformation
 * 
 * This file contains utility functions for transforming, formatting, and
 * manipulating shared data structures.
 */

import type {
  Payment,
  Notification,
  AnalyticsMetric,
  Currency,
  PaymentStatus,
  NotificationStatus,
  DateRange,
  PaginatedResponse,
  ChartDataPoint,
  TimeGranularity,
} from '../types/events-sponsorships-shared';

// ============================================================================
// Currency and Money Formatting
// ============================================================================

export const formatCurrency = (amount: number, currency: Currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const parseCurrency = (formattedAmount: string): number => {
  const cleaned = formattedAmount.replace(/[^0-9.-]/g, '');
  return parseFloat(cleaned) || 0;
};

export const convertCurrency = (
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency,
  exchangeRates: Record<string, number>
): number => {
  if (fromCurrency === toCurrency) return amount;
  
  const rateKey = `${fromCurrency}_${toCurrency}`;
  const rate = exchangeRates[rateKey];
  
  if (!rate) {
    throw new Error(`Exchange rate not found for ${rateKey}`);
  }
  
  return amount * rate;
};

export const calculatePercentage = (value: number, total: number): number => {
  if (total === 0) return 0;
  return (value / total) * 100;
};

export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

// ============================================================================
// Payment Utilities
// ============================================================================

export const calculatePaymentTotal = (
  subtotal: number,
  tax: number,
  processingFee: number,
  platformFee: number,
  discount: number
): number => {
  return subtotal + tax + processingFee + platformFee - discount;
};

export const calculateRefundAmount = (
  originalAmount: number,
  refundPercentage: number = 100
): number => {
  return (originalAmount * refundPercentage) / 100;
};

export const getPaymentStatusLabel = (status: PaymentStatus): string => {
  const labels: Record<PaymentStatus, string> = {
    pending: 'Pending',
    processing: 'Processing',
    completed: 'Completed',
    failed: 'Failed',
    refunded: 'Refunded',
    partially_refunded: 'Partially Refunded',
  };
  return labels[status] || status;
};

export const getPaymentStatusColor = (status: PaymentStatus): string => {
  const colors: Record<PaymentStatus, string> = {
    pending: 'text-yellow-600 bg-yellow-50',
    processing: 'text-blue-600 bg-blue-50',
    completed: 'text-green-600 bg-green-50',
    failed: 'text-red-600 bg-red-50',
    refunded: 'text-gray-600 bg-gray-50',
    partially_refunded: 'text-orange-600 bg-orange-50',
  };
  return colors[status] || 'text-gray-600 bg-gray-50';
};

export const isPaymentRefundable = (payment: Payment): boolean => {
  return payment.status === 'completed' && 
         (!payment.refundedAmount || payment.refundedAmount < payment.total);
};

export const getMaxRefundAmount = (payment: Payment): number => {
  return payment.total - (payment.refundedAmount || 0);
};

// ============================================================================
// Notification Utilities
// ============================================================================

export const getNotificationStatusLabel = (status: NotificationStatus): string => {
  const labels: Record<NotificationStatus, string> = {
    pending: 'Pending',
    queued: 'Queued',
    sent: 'Sent',
    delivered: 'Delivered',
    failed: 'Failed',
    bounced: 'Bounced',
  };
  return labels[status] || status;
};

export const getNotificationStatusColor = (status: NotificationStatus): string => {
  const colors: Record<NotificationStatus, string> = {
    pending: 'text-gray-600 bg-gray-50',
    queued: 'text-blue-600 bg-blue-50',
    sent: 'text-cyan-600 bg-cyan-50',
    delivered: 'text-green-600 bg-green-50',
    failed: 'text-red-600 bg-red-50',
    bounced: 'text-orange-600 bg-orange-50',
  };
  return colors[status] || 'text-gray-600 bg-gray-50';
};

export const shouldRetryNotification = (notification: Notification): boolean => {
  return notification.status === 'failed' && 
         notification.retryCount < notification.maxRetries;
};

export const getNextRetryDelay = (retryCount: number): number => {
  // Exponential backoff: 1min, 5min, 15min, 30min, 1hr
  const delays = [60000, 300000, 900000, 1800000, 3600000];
  return delays[Math.min(retryCount, delays.length - 1)] ?? 1000;
};

// ============================================================================
// Date and Time Utilities
// ============================================================================

export const formatDate = (date: Date, format: 'short' | 'long' | 'full' = 'short'): string => {
  const options: Intl.DateTimeFormatOptions = {
    short: { month: 'short' as const, day: 'numeric' as const, year: 'numeric' as const },
    long: { month: 'long' as const, day: 'numeric' as const, year: 'numeric' as const },
    full: { weekday: 'long' as const, month: 'long' as const, day: 'numeric' as const, year: 'numeric' as const },
  }[format];

  return new Intl.DateTimeFormat('en-US', options).format(date);
};

export const formatDateTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
};

export const formatTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
};

export const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'just now';
  if (diffMin < 60) return `${diffMin} minute${diffMin !== 1 ? 's' : ''} ago`;
  if (diffHour < 24) return `${diffHour} hour${diffHour !== 1 ? 's' : ''} ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay !== 1 ? 's' : ''} ago`;
  
  return formatDate(date);
};

export const getDaysBetween = (startDate: Date, endDate: Date): number => {
  const diffMs = endDate.getTime() - startDate.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
};

export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const getDateRange = (granularity: TimeGranularity, periodsBack: number = 0): DateRange => {
  const endDate = new Date();
  const startDate = new Date();

  switch (granularity) {
    case 'hour':
      startDate.setHours(startDate.getHours() - (24 + periodsBack));
      break;
    case 'day':
      startDate.setDate(startDate.getDate() - (30 + periodsBack));
      break;
    case 'week':
      startDate.setDate(startDate.getDate() - (7 * (12 + periodsBack)));
      break;
    case 'month':
      startDate.setMonth(startDate.getMonth() - (12 + periodsBack));
      break;
    case 'quarter':
      startDate.setMonth(startDate.getMonth() - (3 * (4 + periodsBack)));
      break;
    case 'year':
      startDate.setFullYear(startDate.getFullYear() - (5 + periodsBack));
      break;
  }

  return { startDate, endDate };
};

// ============================================================================
// Analytics Utilities
// ============================================================================

export const calculateMetricChange = (current: number, previous: number): number => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
};

export const formatMetricValue = (value: number, metricType: string): string => {
  if (metricType.includes('revenue') || metricType.includes('value')) {
    return formatCurrency(value);
  }
  if (metricType.includes('rate') || metricType.includes('percentage')) {
    return formatPercentage(value);
  }
  return value.toLocaleString();
};

export const aggregateMetrics = (
  metrics: AnalyticsMetric[],
  aggregationType: 'sum' | 'average' | 'max' | 'min'
): number => {
  if (metrics.length === 0) return 0;

  const values = metrics.map(m => m.value);

  switch (aggregationType) {
    case 'sum':
      return values.reduce((sum, val) => sum + val, 0);
    case 'average':
      return values.reduce((sum, val) => sum + val, 0) / values.length;
    case 'max':
      return Math.max(...values);
    case 'min':
      return Math.min(...values);
    default:
      return 0;
  }
};

export const groupMetricsByPeriod = (
  metrics: AnalyticsMetric[],
  granularity: TimeGranularity
): Map<string, AnalyticsMetric[]> => {
  const grouped = new Map<string, AnalyticsMetric[]>();

  metrics.forEach(metric => {
    const key = formatPeriodKey(metric.startDate, granularity);
    const existing = grouped.get(key) || [];
    grouped.set(key, [...existing, metric]);
  });

  return grouped;
};

const formatPeriodKey = (date: Date, granularity: TimeGranularity): string => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();

  switch (granularity) {
    case 'hour':
      return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')} ${hour.toString().padStart(2, '0')}:00`;
    case 'day':
      return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    case 'week':
      const weekNum = getWeekNumber(date);
      return `${year}-W${weekNum.toString().padStart(2, '0')}`;
    case 'month':
      return `${year}-${month.toString().padStart(2, '0')}`;
    case 'quarter':
      const quarter = Math.floor((month - 1) / 3) + 1;
      return `${year}-Q${quarter}`;
    case 'year':
      return `${year}`;
    default:
      return date.toISOString();
  }
};

const getWeekNumber = (date: Date): number => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
};

export const convertMetricsToChartData = (
  metrics: AnalyticsMetric[],
  labelFormatter?: (date: Date) => string
): ChartDataPoint[] => {
  return metrics.map(metric => ({
    label: labelFormatter ? labelFormatter(metric.startDate) : formatDate(metric.startDate),
    value: metric.value,
    date: metric.startDate,
    metadata: metric.metadata,
  }));
};

// ============================================================================
// Pagination Utilities
// ============================================================================

export const createPaginatedResponse = <T>(
  data: T[],
  page: number,
  pageSize: number,
  total: number
): PaginatedResponse<T> => {
  return {
    data,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
};

export const paginateArray = <T>(
  array: T[],
  page: number,
  pageSize: number
): PaginatedResponse<T> => {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const data = array.slice(startIndex, endIndex);

  return createPaginatedResponse(data, page, pageSize, array.length);
};

export const calculatePageRange = (
  currentPage: number,
  totalPages: number,
  maxVisible: number = 5
): number[] => {
  const half = Math.floor(maxVisible / 2);
  let start = Math.max(1, currentPage - half);
  const end = Math.min(totalPages, start + maxVisible - 1);

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

// ============================================================================
// Data Transformation Utilities
// ============================================================================

export const sanitizeString = (str: string): string => {
  return str.trim().replace(/\s+/g, ' ');
};

export const truncateText = (text: string, maxLength: number, suffix: string = '...'): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - suffix.length) + suffix;
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

export const omitFields = <T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  fields: K[]
): Omit<T, K> => {
  const result = { ...obj };
  fields.forEach(field => delete result[field]);
  return result;
};

export const pickFields = <T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  fields: K[]
): Pick<T, K> => {
  const result = {} as Pick<T, K>;
  fields.forEach(field => {
    if (field in obj) {
      result[field] = obj[field];
    }
  });
  return result;
};

export const groupBy = <T>(
  array: T[],
  keyGetter: (item: T) => string
): Map<string, T[]> => {
  const map = new Map<string, T[]>();
  array.forEach(item => {
    const key = keyGetter(item);
    const collection = map.get(key) || [];
    collection.push(item);
    map.set(key, collection);
  });
  return map;
};

export const sortBy = <T>(
  array: T[],
  keyGetter: (item: T) => any,
  order: 'asc' | 'desc' = 'asc'
): T[] => {
  return [...array].sort((a, b) => {
    const aVal = keyGetter(a);
    const bVal = keyGetter(b);
    
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
};

export const uniqueBy = <T>(
  array: T[],
  keyGetter: (item: T) => any
): T[] => {
  const seen = new Set();
  return array.filter(item => {
    const key = keyGetter(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

// ============================================================================
// QR Code Utilities
// ============================================================================

export const generateQRCodeString = (
  type: 'ticket' | 'check_in' | 'sponsor_asset',
  entityId: string,
  metadata?: Record<string, unknown>
): string => {
  const data = {
    type,
    entityId,
    timestamp: Date.now(),
    ...metadata,
  };
  return btoa(JSON.stringify(data));
};

export const parseQRCodeString = (qrString: string): {
  type: string;
  entityId: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
} | null => {
  try {
    const decoded = atob(qrString);
    return JSON.parse(decoded);
  } catch {
    return null;
  }
};

export const isQRCodeExpired = (qrString: string, expirationHours: number = 24): boolean => {
  const parsed = parseQRCodeString(qrString);
  if (!parsed) return true;

  const expirationMs = expirationHours * 60 * 60 * 1000;
  const age = Date.now() - parsed.timestamp;
  return age > expirationMs;
};

// ============================================================================
// Export Utilities
// ============================================================================

export const convertToCSV = <T extends Record<string, unknown>>(
  data: T[],
  columns: Array<{ key: keyof T; label: string }>
): string => {
  const headers = columns.map(col => col.label).join(',');
  const rows = data.map(item =>
    columns.map(col => {
      const value = item[col.key];
      const stringValue = value?.toString() || '';
      // Escape commas and quotes
      return stringValue.includes(',') || stringValue.includes('"')
        ? `"${stringValue.replace(/"/g, '""')}"`
        : stringValue;
    }).join(',')
  );

  return [headers, ...rows].join('\n');
};

export const downloadFile = (content: string, filename: string, mimeType: string = 'text/plain'): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};