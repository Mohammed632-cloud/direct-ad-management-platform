# Events & Sponsorships Shared Models - Quick Reference

## Quick Import Guide

```typescript
// Import types
import { 
  Payment, 
  Notification, 
  AnalyticsMetric,
  PaymentStatus,
  Currency 
} from '@/shared/types';

// Import validation
import { 
  validatePayment, 
  validateNotificationRequest,
  ValidationResult 
} from '@/shared/validation';

// Import utilities
import { 
  formatCurrency, 
  calculatePaymentTotal,
  formatDate,
  getRelativeTime 
} from '@/shared/utils';
```

## Common Use Cases

### 1. Working with Payments

```typescript
import { Payment, validatePayment, formatCurrency } from '@/shared';

// Create payment
const payment: Payment = {
  id: 'pay_123',
  amount: 150.00,
  currency: 'USD',
  status: 'completed',
  // ... other fields
};

// Validate
const validation = validatePayment(payment);
if (validation.isValid()) {
  // Process payment
  const formatted = formatCurrency(payment.amount, payment.currency);
  console.log(`Payment: ${formatted}`);
}
```

### 2. Sending Notifications

```typescript
import { NotificationRequest, validateNotificationRequest } from '@/shared';

const notification: NotificationRequest = {
  type: 'email',
  template: 'ticket_purchase_confirmation',
  recipientEmail: 'user@example.com',
  entityType: 'order',
  entityId: 'order_123',
  templateData: { /* template variables */ },
};

const validation = validateNotificationRequest(notification);
if (validation.isValid()) {
  await sendNotification(notification);
}
```

### 3. Analytics Queries

```typescript
import { AnalyticsQuery, validateAnalyticsQuery, formatMetricValue } from '@/shared';

const query: AnalyticsQuery = {
  organizationId: 'org_123',
  metricTypes: ['revenue', 'tickets_sold'],
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  granularity: 'month',
};

const validation = validateAnalyticsQuery(query);
if (validation.isValid()) {
  const metrics = await fetchAnalytics(query);
  metrics.forEach(m => {
    console.log(formatMetricValue(m.value, m.metricType));
  });
}
```

### 4. QR Code Generation

```typescript
import { generateQRCodeString, parseQRCodeString, isQRCodeExpired } from '@/shared/utils';

// Generate
const qrCode = generateQRCodeString('ticket', 'ticket_123', {
  eventId: 'event_456',
  attendeeName: 'John Doe',
});

// Validate
const parsed = parseQRCodeString(qrCode);
if (parsed && !isQRCodeExpired(qrCode, 24)) {
  console.log('Valid ticket:', parsed.entityId);
}
```

### 5. Data Formatting

```typescript
import { formatDate, formatCurrency, getRelativeTime } from '@/shared/utils';

// Format date
const date = new Date();
console.log(formatDate(date, 'long')); // "March 15, 2024"

// Format currency
console.log(formatCurrency(1234.56, 'USD')); // "$1,234.56"

// Relative time
console.log(getRelativeTime(date)); // "2 hours ago"
```

### 6. Pagination

```typescript
import { paginateArray, PaginatedResponse } from '@/shared';

const items = [...]; // Your data array
const page1: PaginatedResponse<Item> = paginateArray(items, 1, 10);

console.log(`Showing ${page1.data.length} of ${page1.total} items`);
console.log(`Page ${page1.page} of ${page1.totalPages}`);
```

### 7. Data Transformation

```typescript
import { groupBy, sortBy, uniqueBy } from '@/shared/utils';

// Group items
const grouped = groupBy(items, item => item.category);

// Sort items
const sorted = sortBy(items, item => item.createdAt, 'desc');

// Get unique items
const unique = uniqueBy(items, item => item.id);
```

### 8. Export to CSV

```typescript
import { convertToCSV, downloadFile } from '@/shared/utils';

const csv = convertToCSV(
  payments,
  [
    { key: 'id', label: 'Payment ID' },
    { key: 'amount', label: 'Amount' },
    { key: 'status', label: 'Status' },
  ]
);

downloadFile(csv, 'payments.csv', 'text/csv');
```

## Validation Patterns

### Basic Validation
```typescript
const validation = validatePayment(payment);
if (!validation.isValid()) {
  const errors = validation.getErrors();
  errors.forEach(error => {
    console.error(`${error.field}: ${error.message}`);
  });
}
```

### Field-Specific Validation
```typescript
const validation = validatePayment(payment);
const emailErrors = validation.getFieldErrors('customerEmail');
if (emailErrors.length > 0) {
  // Handle email-specific errors
}
```

### Batch Validation
```typescript
import { validateBatch } from '@/shared/validation';

const { valid, invalid } = validateBatch(payments, validatePayment);
console.log(`Valid: ${valid.length}, Invalid: ${invalid.length}`);
```

## Status Helpers

### Payment Status
```typescript
import { getPaymentStatusLabel, getPaymentStatusColor } from '@/shared/utils';

const label = getPaymentStatusLabel('completed'); // "Completed"
const classes = getPaymentStatusColor('completed'); // "text-green-600 bg-green-50"
```

### Notification Status
```typescript
import { getNotificationStatusLabel, shouldRetryNotification } from '@/shared/utils';

const label = getNotificationStatusLabel('failed'); // "Failed"
if (shouldRetryNotification(notification)) {
  const delay = getNextRetryDelay(notification.retryCount);
  // Schedule retry
}
```

## Type Guards

```typescript
import { isValidCurrency, isValidEmail, isFutureDate } from '@/shared/validation';

// Currency validation
if (isValidCurrency(currency)) {
  // TypeScript knows currency is Currency type
  const formatted = formatCurrency(amount, currency);
}

// Email validation
if (isValidEmail(email)) {
  // Send email
}

// Date validation
if (isFutureDate(eventDate)) {
  // Event is in the future
}
```

## Analytics Helpers

```typescript
import { 
  calculateMetricChange, 
  aggregateMetrics,
  convertMetricsToChartData 
} from '@/shared/utils';

// Calculate change
const change = calculateMetricChange(150, 100); // 50%

// Aggregate
const total = aggregateMetrics(metrics, 'sum');
const average = aggregateMetrics(metrics, 'average');

// Convert to chart format
const chartData = convertMetricsToChartData(metrics);
```

## Common Patterns

### Error Handling
```typescript
try {
  const validation = validatePayment(payment);
  if (!validation.isValid()) {
    throw new Error('Validation failed');
  }
  await processPayment(payment);
} catch (error) {
  console.error('Payment processing failed:', error);
  // Handle error
}
```

### Async Validation
```typescript
async function validateAndProcess(payment: Payment) {
  const validation = validatePayment(payment);
  
  if (!validation.isValid()) {
    return {
      success: false,
      errors: validation.getErrors(),
    };
  }
  
  const result = await processPayment(payment);
  return { success: true, data: result };
}
```

### Conditional Formatting
```typescript
const displayValue = payment.status === 'completed'
  ? formatCurrency(payment.amount, payment.currency)
  : 'Pending';
```

## Performance Tips

1. **Use memoization for expensive calculations**
```typescript
import { useMemo } from 'react';

const chartData = useMemo(
  () => convertMetricsToChartData(metrics),
  [metrics]
);
```

2. **Batch operations when possible**
```typescript
const { valid, invalid } = validateBatch(items, validatePayment);
// Process all valid items at once
await processPayments(valid);
```

3. **Use pagination for large datasets**
```typescript
const page = paginateArray(largeArray, currentPage, 50);
// Only render page.data
```

## Testing Examples

```typescript
import { validatePayment, formatCurrency } from '@/shared';

describe('Payment Utils', () => {
  it('should validate payment', () => {
    const payment = createMockPayment();
    const validation = validatePayment(payment);
    expect(validation.isValid()).toBe(true);
  });

  it('should format currency', () => {
    const formatted = formatCurrency(1234.56, 'USD');
    expect(formatted).toBe('$1,234.56');
  });
});
```

## Full Documentation

For complete documentation, see:
- [Shared Models README](./types/events-sponsorships-shared.README.md)
- [Type Definitions](./types/events-sponsorships-shared.ts)
- [Validation Schemas](./validation/events-sponsorships-validation.ts)
- [Utility Functions](./utils/events-sponsorships-utils.ts)
