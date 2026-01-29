# Events and Sponsorships Shared Data Models

This document provides comprehensive documentation for the shared data models, validation schemas, and utility functions used across the Events and Sponsorships Management System.

## Overview

The shared models provide a consistent data structure and behavior across both the Events and Sponsorships modules. This ensures:

- **Type Safety**: Strong TypeScript typing prevents runtime errors
- **Consistency**: Same data structures used throughout the application
- **Validation**: Built-in validation ensures data integrity
- **Utilities**: Common operations are standardized and reusable

## File Structure

```
src/shared/
├── types/
│   ├── events-sponsorships-shared.ts    # TypeScript interfaces and types
│   └── index.ts                          # Central export point
├── validation/
│   ├── events-sponsorships-validation.ts # Validation schemas and functions
│   └── index.ts                          # Central export point
└── utils/
    ├── events-sponsorships-utils.ts      # Utility functions
    └── index.ts                          # Central export point
```

## Data Models

### Payment Models

#### Payment
Represents a payment transaction for tickets or sponsorships.

```typescript
interface Payment {
  id: string;
  organizationId: string;
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  paymentMethod: PaymentMethod;
  entityType: 'ticket_order' | 'sponsorship' | 'invoice';
  entityId: string;
  customerEmail: string;
  customerName: string;
  // ... additional fields
}
```

**Usage Example:**
```typescript
import { Payment, validatePayment } from '@/shared/types';

const payment: Payment = {
  id: 'pay_123',
  organizationId: 'org_456',
  amount: 150.00,
  currency: 'USD',
  status: 'completed',
  paymentMethod: 'credit_card',
  entityType: 'ticket_order',
  entityId: 'order_789',
  customerEmail: 'customer@example.com',
  customerName: 'John Doe',
  // ... other required fields
};

const validation = validatePayment(payment);
if (!validation.isValid()) {
  console.error('Validation errors:', validation.getErrors());
}
```

#### PaymentStatus
```typescript
type PaymentStatus = 
  | 'pending' 
  | 'processing' 
  | 'completed' 
  | 'failed' 
  | 'refunded' 
  | 'partially_refunded';
```

#### Currency
```typescript
type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD';
```

### Notification Models

#### Notification
Represents a notification sent to users via email, SMS, push, or in-app.

```typescript
interface Notification {
  id: string;
  organizationId: string;
  type: NotificationType;
  template: NotificationTemplate;
  priority: NotificationPriority;
  status: NotificationStatus;
  recipientEmail?: string;
  recipientPhone?: string;
  subject: string;
  body: string;
  // ... additional fields
}
```

**Usage Example:**
```typescript
import { NotificationRequest, validateNotificationRequest } from '@/shared/validation';

const notificationRequest: NotificationRequest = {
  type: 'email',
  template: 'ticket_purchase_confirmation',
  recipientEmail: 'customer@example.com',
  entityType: 'order',
  entityId: 'order_789',
  templateData: {
    customerName: 'John Doe',
    eventName: 'Tech Conference 2024',
    ticketCount: 2,
  },
};

const validation = validateNotificationRequest(notificationRequest);
if (validation.isValid()) {
  // Send notification
}
```

#### NotificationTemplate
Pre-defined templates for common notification scenarios:

```typescript
type NotificationTemplate = 
  // Event Notifications
  | 'ticket_purchase_confirmation'
  | 'ticket_transfer_sent'
  | 'event_reminder'
  | 'event_update'
  | 'event_cancellation'
  | 'refund_processed'
  // Sponsorship Notifications
  | 'sponsorship_inquiry_received'
  | 'proposal_sent'
  | 'contract_sent'
  | 'contract_signed'
  | 'payment_reminder'
  | 'benefit_delivered';
```

### Analytics Models

#### AnalyticsMetric
Represents a calculated metric for analytics dashboards.

```typescript
interface AnalyticsMetric {
  id: string;
  organizationId: string;
  metricType: MetricType;
  value: number;
  previousValue?: number;
  changePercentage?: number;
  startDate: Date;
  endDate: Date;
  granularity: TimeGranularity;
  entityType: 'event' | 'sponsorship' | 'organization';
  entityId?: string;
}
```

**Usage Example:**
```typescript
import { AnalyticsQuery, validateAnalyticsQuery } from '@/shared/validation';
import { formatMetricValue, calculateMetricChange } from '@/shared/utils';

const query: AnalyticsQuery = {
  organizationId: 'org_456',
  metricTypes: ['revenue', 'tickets_sold'],
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  granularity: 'month',
  entityType: 'event',
  entityId: 'event_123',
};

const validation = validateAnalyticsQuery(query);
if (validation.isValid()) {
  // Fetch analytics data
  const metrics = await fetchAnalytics(query);
  
  metrics.forEach(metric => {
    const formattedValue = formatMetricValue(metric.value, metric.metricType);
    const change = calculateMetricChange(metric.value, metric.previousValue || 0);
    console.log(`${metric.metricType}: ${formattedValue} (${change}% change)`);
  });
}
```

#### MetricType
```typescript
type MetricType = 
  | 'revenue'
  | 'tickets_sold'
  | 'attendance_rate'
  | 'conversion_rate'
  | 'average_order_value'
  | 'sponsorship_value'
  | 'benefit_fulfillment_rate';
```

### QR Code Models

#### QRCodeData
Represents data encoded in a QR code for tickets or check-ins.

```typescript
interface QRCodeData {
  id: string;
  type: 'ticket' | 'check_in' | 'sponsor_asset';
  entityId: string;
  data: string;
  expiresAt?: Date;
  metadata?: Record<string, any>;
}
```

**Usage Example:**
```typescript
import { generateQRCodeString, parseQRCodeString, isQRCodeExpired } from '@/shared/utils';

// Generate QR code for a ticket
const qrString = generateQRCodeString('ticket', 'ticket_123', {
  eventId: 'event_456',
  attendeeName: 'John Doe',
});

// Later, validate the QR code
const parsed = parseQRCodeString(qrString);
if (parsed && !isQRCodeExpired(qrString, 24)) {
  console.log('Valid ticket:', parsed.entityId);
} else {
  console.error('Invalid or expired QR code');
}
```

## Validation

### ValidationResult Class

The `ValidationResult` class provides a fluent API for validation:

```typescript
import { ValidationResult } from '@/shared/validation';

const result = new ValidationResult();
result.addError('email', 'Invalid email format', 'INVALID_EMAIL');
result.addError('amount', 'Amount must be positive', 'INVALID_AMOUNT');

if (!result.isValid()) {
  const errors = result.getErrors();
  errors.forEach(error => {
    console.error(`${error.field}: ${error.message}`);
  });
}
```

### Common Validators

```typescript
import {
  isValidEmail,
  isValidPhone,
  isValidUrl,
  isPositiveNumber,
  isValidDate,
  isFutureDate,
} from '@/shared/validation';

// Email validation
if (!isValidEmail('user@example.com')) {
  console.error('Invalid email');
}

// Phone validation
if (!isValidPhone('+1-555-123-4567')) {
  console.error('Invalid phone');
}

// Date validation
const eventDate = new Date('2024-12-31');
if (!isFutureDate(eventDate)) {
  console.error('Event date must be in the future');
}
```

### Entity Validation

```typescript
import {
  validatePayment,
  validateNotificationRequest,
  validateAnalyticsQuery,
} from '@/shared/validation';

// Validate payment
const paymentValidation = validatePayment(paymentData);
if (!paymentValidation.isValid()) {
  const errors = paymentValidation.getErrors();
  // Handle validation errors
}

// Validate notification request
const notificationValidation = validateNotificationRequest(notificationData);
if (!notificationValidation.isValid()) {
  const errors = notificationValidation.getErrors();
  // Handle validation errors
}
```

### Batch Validation

```typescript
import { validateBatch, validatePayment } from '@/shared/validation';

const payments = [payment1, payment2, payment3];
const { valid, invalid } = validateBatch(payments, validatePayment);

console.log(`Valid payments: ${valid.length}`);
console.log(`Invalid payments: ${invalid.length}`);

invalid.forEach(({ item, errors }) => {
  console.error(`Payment ${item.id} has errors:`, errors);
});
```

## Utility Functions

### Currency Formatting

```typescript
import { formatCurrency, parseCurrency, convertCurrency } from '@/shared/utils';

// Format currency
const formatted = formatCurrency(1234.56, 'USD'); // "$1,234.56"

// Parse currency
const amount = parseCurrency('$1,234.56'); // 1234.56

// Convert currency
const exchangeRates = { 'USD_EUR': 0.85 };
const euros = convertCurrency(100, 'USD', 'EUR', exchangeRates); // 85
```

### Date Formatting

```typescript
import { formatDate, formatDateTime, getRelativeTime } from '@/shared/utils';

const date = new Date('2024-03-15T14:30:00');

// Format date
const shortDate = formatDate(date, 'short'); // "Mar 15, 2024"
const longDate = formatDate(date, 'long'); // "March 15, 2024"

// Format date and time
const dateTime = formatDateTime(date); // "Mar 15, 2024, 2:30 PM"

// Relative time
const relative = getRelativeTime(date); // "2 hours ago"
```

### Payment Utilities

```typescript
import {
  calculatePaymentTotal,
  getPaymentStatusLabel,
  getPaymentStatusColor,
  isPaymentRefundable,
} from '@/shared/utils';

// Calculate total
const total = calculatePaymentTotal(100, 8.5, 3.5, 2.0, 10); // 104

// Get status label
const label = getPaymentStatusLabel('completed'); // "Completed"

// Get status color classes
const colorClasses = getPaymentStatusColor('completed'); // "text-green-600 bg-green-50"

// Check if refundable
const canRefund = isPaymentRefundable(payment); // true/false
```

### Analytics Utilities

```typescript
import {
  calculateMetricChange,
  formatMetricValue,
  aggregateMetrics,
  convertMetricsToChartData,
} from '@/shared/utils';

// Calculate change percentage
const change = calculateMetricChange(150, 100); // 50

// Format metric value
const formatted = formatMetricValue(1234.56, 'revenue'); // "$1,234.56"

// Aggregate metrics
const total = aggregateMetrics(metrics, 'sum');
const average = aggregateMetrics(metrics, 'average');

// Convert to chart data
const chartData = convertMetricsToChartData(metrics);
```

### Data Transformation

```typescript
import {
  groupBy,
  sortBy,
  uniqueBy,
  truncateText,
  deepClone,
} from '@/shared/utils';

// Group by key
const grouped = groupBy(items, item => item.category);

// Sort by key
const sorted = sortBy(items, item => item.createdAt, 'desc');

// Get unique items
const unique = uniqueBy(items, item => item.id);

// Truncate text
const short = truncateText('Long text here', 10); // "Long te..."

// Deep clone
const clone = deepClone(originalObject);
```

### Pagination

```typescript
import { paginateArray, calculatePageRange } from '@/shared/utils';

// Paginate array
const page1 = paginateArray(items, 1, 10);
// Returns: { data: [...], total: 100, page: 1, pageSize: 10, totalPages: 10 }

// Calculate page range for pagination UI
const pages = calculatePageRange(5, 20, 5); // [3, 4, 5, 6, 7]
```

### Export Utilities

```typescript
import { convertToCSV, downloadFile } from '@/shared/utils';

// Convert data to CSV
const csv = convertToCSV(
  payments,
  [
    { key: 'id', label: 'Payment ID' },
    { key: 'amount', label: 'Amount' },
    { key: 'status', label: 'Status' },
  ]
);

// Download file
downloadFile(csv, 'payments.csv', 'text/csv');
```

## Best Practices

### 1. Always Validate Input

```typescript
// ✅ Good
const validation = validatePayment(paymentData);
if (validation.isValid()) {
  await processPayment(paymentData);
} else {
  handleValidationErrors(validation.getErrors());
}

// ❌ Bad
await processPayment(paymentData); // No validation
```

### 2. Use Type Guards

```typescript
// ✅ Good
import { isValidCurrency } from '@/shared/validation';

if (isValidCurrency(currency)) {
  // TypeScript knows currency is Currency type here
  const formatted = formatCurrency(amount, currency);
}

// ❌ Bad
const formatted = formatCurrency(amount, currency as Currency);
```

### 3. Handle Errors Gracefully

```typescript
// ✅ Good
try {
  const converted = convertCurrency(amount, from, to, rates);
  return converted;
} catch (error) {
  console.error('Currency conversion failed:', error);
  return amount; // Fallback to original amount
}

// ❌ Bad
const converted = convertCurrency(amount, from, to, rates); // May throw
```

### 4. Use Utility Functions

```typescript
// ✅ Good
import { formatCurrency, getRelativeTime } from '@/shared/utils';

const display = `${formatCurrency(payment.amount)} - ${getRelativeTime(payment.createdAt)}`;

// ❌ Bad
const display = `$${payment.amount.toFixed(2)} - ${payment.createdAt.toString()}`;
```

### 5. Leverage Type Safety

```typescript
// ✅ Good
const status: PaymentStatus = 'completed';
const label = getPaymentStatusLabel(status);

// ❌ Bad
const status = 'completed'; // Type is string, not PaymentStatus
const label = getPaymentStatusLabel(status as PaymentStatus);
```

## Testing

### Unit Test Example

```typescript
import { calculatePaymentTotal, validatePayment } from '@/shared';

describe('Payment Utilities', () => {
  it('should calculate payment total correctly', () => {
    const total = calculatePaymentTotal(100, 8.5, 3.5, 2.0, 10);
    expect(total).toBe(104);
  });

  it('should validate payment correctly', () => {
    const payment = {
      amount: 100,
      currency: 'USD',
      // ... other required fields
    };
    
    const validation = validatePayment(payment);
    expect(validation.isValid()).toBe(true);
  });
});
```

## Requirements Coverage

This implementation covers the following requirements:

- **Requirement 1.1**: Event creation and management (Payment, Notification models)
- **Requirement 2.1**: Sponsorship package creation (Payment models)
- **Requirement 3.1**: Analytics and reporting (Analytics models and utilities)
- **Requirement 4.1**: Payment processing (Payment models and validation)
- **Requirement 5.1**: Integration and communication (Notification models)
- **Requirement 6.1**: Access control (Audit log models)

## Related Documentation

- [Events Module Documentation](../../features/events/README.md)
- [Sponsorships Module Documentation](../../features/sponsorships/README.md)
- [Design System](../design-system/README.md)
- [API Documentation](../../services/README.md)
