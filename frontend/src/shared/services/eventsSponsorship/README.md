# Events and Sponsorships Shared Services

This directory contains shared services and utilities used by both the Events and Sponsorships modules. These services provide common infrastructure for payments, notifications, QR codes, and analytics.

## Services Overview

### 1. Payment Service (`paymentService.ts`)

Handles payment processing for both ticket purchases and sponsorship payments.

**Key Features:**
- Create and confirm payment intents
- Process refunds (full and partial)
- Calculate platform and processing fees
- Validate payment methods
- Mock implementation for development

**Usage Example:**
```typescript
import { paymentService } from '@/shared/services/eventsSponsorship';

// Create a payment intent
const intent = await paymentService.createPaymentIntent(
  10000, // $100.00 in cents
  'usd',
  { orderId: 'order_123', eventId: 'event_456' }
);

// Confirm payment
const result = await paymentService.confirmPayment(
  intent.id,
  'pm_card_visa'
);

// Process refund
const refund = await paymentService.processRefund({
  paymentIntentId: intent.id,
  amount: 5000, // Partial refund of $50.00
  reason: 'Customer request'
});
```

**Fee Structure:**
- Platform fee: 2.5% of transaction amount
- Processing fee: 2.9% + $0.30

### 2. Notification Service (`notificationService.ts`)

Handles email and SMS notifications for events and sponsorships.

**Key Features:**
- Send individual and bulk emails
- Send individual and bulk SMS messages
- Template-based notifications
- Variable substitution in templates
- Mock implementation with pre-configured templates

**Pre-configured Templates:**

**Email Templates:**
- `ticket-confirmation` - Ticket purchase confirmation
- `event-reminder` - Event reminder notification
- `sponsorship-confirmation` - Sponsorship confirmation
- `contract-signature` - Contract signature request

**SMS Templates:**
- `event-reminder-sms` - Event reminder SMS
- `check-in-confirmation` - Check-in confirmation SMS

**Usage Example:**
```typescript
import { notificationService } from '@/shared/services/eventsSponsorship';

// Send email with template
const result = await notificationService.sendEmail({
  to: 'customer@example.com',
  subject: 'Your tickets',
  body: 'Thank you for your purchase',
  templateId: 'ticket-confirmation',
  variables: {
    eventName: 'Tech Conference 2025',
    orderNumber: 'ORD-12345',
    ticketCount: 2,
    totalAmount: '$200.00'
  }
});

// Send SMS
const smsResult = await notificationService.sendSMS({
  to: '+1234567890',
  message: 'Your event is tomorrow!',
  templateId: 'event-reminder-sms',
  variables: {
    eventName: 'Tech Conference 2025',
    time: '9:00 AM'
  }
});

// Send bulk emails
const bulkResults = await notificationService.sendBulkEmail([
  { to: 'user1@example.com', subject: 'Reminder', body: 'Event tomorrow' },
  { to: 'user2@example.com', subject: 'Reminder', body: 'Event tomorrow' }
]);
```

### 3. QR Code Service (`qrCodeService.ts`)

Handles QR code generation and validation for event tickets.

**Key Features:**
- Generate unique QR codes for tickets
- Generate QR code data URLs for embedding
- Validate QR codes
- Track used QR codes (check-in)
- Prevent duplicate check-ins
- Handle expiration dates

**Usage Example:**
```typescript
import { qrCodeService } from '@/shared/services/eventsSponsorship';

// Generate QR code
const qrCode = await qrCodeService.generateQRCode({
  ticketId: 'ticket_123',
  eventId: 'event_456',
  attendeeEmail: 'attendee@example.com',
  issuedAt: new Date(),
  expiresAt: new Date('2025-12-31')
});

// Generate QR code as data URL (for emails/PDFs)
const dataURL = await qrCodeService.generateQRCodeDataURL({
  ticketId: 'ticket_123',
  eventId: 'event_456',
  attendeeEmail: 'attendee@example.com',
  issuedAt: new Date()
});

// Validate QR code
const validation = await qrCodeService.validateQRCode(qrCode);
if (validation.valid) {
  // Mark as used (check-in)
  await qrCodeService.markAsUsed(qrCode);
  console.log('Checked in:', validation.attendeeEmail);
} else {
  console.error('Invalid:', validation.error);
}

// Check if already used
const isUsed = await qrCodeService.isUsed(qrCode);
```

### 4. Analytics Service (`analyticsService.ts`)

Handles analytics tracking and reporting for events and sponsorships.

**Key Features:**
- Track events and user actions
- Track metrics and KPIs
- Query time-series data
- Generate conversion funnels
- Real-time metrics
- Page view tracking

**Usage Example:**
```typescript
import { analyticsService } from '@/shared/services/eventsSponsorship';

// Track an event
await analyticsService.trackEvent({
  eventName: 'ticket_purchased',
  category: 'conversion',
  properties: {
    eventId: 'event_123',
    ticketType: 'VIP',
    amount: 150
  }
});

// Track a metric
await analyticsService.trackMetric({
  name: 'ticket_sales',
  value: 150,
  unit: 'usd',
  timestamp: new Date(),
  metadata: { eventId: 'event_123' }
});

// Query analytics data
const report = await analyticsService.query({
  metricName: 'ticket_sales',
  startDate: new Date('2025-01-01'),
  endDate: new Date('2025-12-31'),
  groupBy: 'day'
});

console.log('Total sales:', report.summary.total);
console.log('Average per day:', report.summary.average);

// Get conversion funnel
const funnel = await analyticsService.getConversionFunnel(
  'ticket-purchase',
  new Date('2025-01-01'),
  new Date('2025-12-31')
);

funnel.steps.forEach(step => {
  console.log(`${step.name}: ${step.count} (${step.conversionRate}%)`);
});

// Get real-time metrics
const realTime = await analyticsService.getRealTimeMetrics([
  'active_users',
  'tickets_sold_today',
  'revenue_today'
]);
```

**Pre-configured Funnels:**
- `ticket-purchase` - Ticket purchase conversion funnel
- `sponsorship-inquiry` - Sponsorship inquiry to payment funnel

## Architecture

All services follow a consistent pattern:

1. **Interface Definition** - TypeScript interface defining the service contract
2. **Mock Implementation** - Full mock implementation for development and testing
3. **Singleton Export** - Pre-instantiated singleton for easy use

This architecture allows for:
- Easy testing with mock implementations
- Future replacement with real service implementations
- Consistent API across all services
- Type safety with TypeScript

## Integration

Import services from the central export:

```typescript
import {
  paymentService,
  notificationService,
  qrCodeService,
  analyticsService
} from '@/shared/services/eventsSponsorship';
```

## Mock Implementation Notes

All services are currently implemented as mocks for development:

- **Payment Service**: Simulates 95% success rate, includes processing delays
- **Notification Service**: Simulates 98% email success, 97% SMS success
- **QR Code Service**: Generates base64-encoded QR codes, tracks usage in memory
- **Analytics Service**: Stores events and metrics in memory, provides mock funnel data

## Future Enhancements

When moving to production, replace mock implementations with:

- **Payment Service**: Stripe, PayPal, or other payment processor integration
- **Notification Service**: SendGrid, Twilio, AWS SES integration
- **QR Code Service**: Real QR code generation library (qrcode, qr-image)
- **Analytics Service**: Google Analytics, Mixpanel, or custom analytics backend

## Testing

All services include helper methods for testing:

```typescript
// Payment Service
paymentService.getPaymentIntent(intentId);

// Notification Service
notificationService.getSentNotifications();

// QR Code Service
qrCodeService.resetUsedCodes();
qrCodeService.getUsedCodesCount();

// Analytics Service
analyticsService.getTrackedEvents();
analyticsService.clearData();
```

## Requirements Coverage

These services fulfill the following requirements from the spec:

- **Requirement 1.1-1.8**: Event management and ticket sales
- **Requirement 2.1-2.7**: Sponsorship management
- **Requirement 3.1-3.2**: Analytics and reporting
- **Requirement 4.1-4.3**: Error handling and validation
- **Requirement 5.1**: Integration and communication
- **Requirement 6.1**: Payment processing

## Support

For questions or issues with these services, refer to:
- Design document: `.kiro/specs/events-and-sponsorships/design.md`
- Requirements document: `.kiro/specs/events-and-sponsorships/requirements.md`
- Implementation tasks: `.kiro/specs/events-and-sponsorships/tasks.md`
