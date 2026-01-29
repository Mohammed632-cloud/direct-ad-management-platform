# Events and Sponsorships Shared UI Components

This directory contains shared UI components used by both the Events and Sponsorships modules.

## Components

### 1. PaymentCheckout

A reusable checkout component for processing payments for both ticket purchases and sponsorship payments.

**Features:**
- Card payment form with validation
- Digital wallet support (placeholder)
- Real-time payment processing
- Error handling with retry capability
- Success confirmation display
- Secure payment integration via payment service

**Usage:**
```tsx
import { PaymentCheckout } from '@/shared/components/ui/events-sponsorships';

<PaymentCheckout
  amount={5000} // Amount in cents
  currency="USD"
  description="2 x General Admission Tickets"
  metadata={{ orderId: 'order_123', eventId: 'event_456' }}
  onSuccess={(paymentIntent) => {
    console.log('Payment successful:', paymentIntent);
    // Handle successful payment
  }}
  onError={(error) => {
    console.error('Payment failed:', error);
  }}
  onCancel={() => {
    // Handle cancellation
  }}
/>
```

**Props:**
- `amount` (number, required): Payment amount in cents
- `currency` (string, optional): Currency code (default: 'USD')
- `description` (string, optional): Payment description
- `metadata` (object, optional): Additional metadata to attach to payment
- `onSuccess` (function, required): Callback when payment succeeds
- `onError` (function, optional): Callback when payment fails
- `onCancel` (function, optional): Callback when user cancels
- `className` (string, optional): Additional CSS classes

### 2. QRCodeGenerator

Generates and displays QR codes for event tickets with download and print functionality.

**Features:**
- Automatic QR code generation from ticket data
- Visual QR code display
- Ticket information display
- Download as SVG
- Print functionality
- Error handling with retry

**Usage:**
```tsx
import { QRCodeGenerator } from '@/shared/components/ui/events-sponsorships';

<QRCodeGenerator
  ticketData={{
    ticketId: 'ticket_123',
    eventId: 'event_456',
    attendeeEmail: 'attendee@example.com',
    issuedAt: new Date(),
    expiresAt: new Date('2024-12-31')
  }}
  size={200}
  showTicketInfo={true}
  showActions={true}
  onGenerated={(qrCode) => {
    console.log('QR code generated:', qrCode);
  }}
/>
```

**Props:**
- `ticketData` (QRCodeData, required): Ticket information to encode
- `size` (number, optional): QR code size in pixels (default: 200)
- `showTicketInfo` (boolean, optional): Show ticket details (default: true)
- `showActions` (boolean, optional): Show download/print buttons (default: true)
- `onGenerated` (function, optional): Callback when QR code is generated
- `className` (string, optional): Additional CSS classes

### 3. QRCodeScanner

Companion component for scanning and validating QR codes at event check-in.

**Features:**
- Manual QR code entry
- Real-time validation
- Visual feedback (valid/invalid)
- Detailed error messages
- Ticket information display

**Usage:**
```tsx
import { QRCodeScanner } from '@/shared/components/ui/events-sponsorships';

<QRCodeScanner
  onScan={(qrCode) => {
    console.log('QR code scanned:', qrCode);
  }}
  onValidated={(result) => {
    if (result.valid) {
      console.log('Valid ticket:', result);
      // Mark as checked in
    } else {
      console.error('Invalid ticket:', result.error);
    }
  }}
/>
```

**Props:**
- `onScan` (function, required): Callback when QR code is scanned
- `onValidated` (function, optional): Callback when validation completes
- `className` (string, optional): Additional CSS classes

### 4. AnalyticsDashboard

Base analytics dashboard component for displaying metrics, charts, and reports.

**Features:**
- Metric cards with trend indicators
- Multiple report displays
- Time series data visualization
- Export functionality
- Refresh capability
- Loading and error states

**Usage:**
```tsx
import { AnalyticsDashboard, MetricIcons } from '@/shared/components/ui/events-sponsorships';

<AnalyticsDashboard
  title="Event Analytics"
  metrics={[
    {
      label: 'Total Revenue',
      value: '$45,230',
      change: 12.5,
      changeLabel: 'vs last month',
      icon: MetricIcons.Revenue,
      trend: 'up'
    },
    {
      label: 'Tickets Sold',
      value: '1,234',
      change: -5.2,
      changeLabel: 'vs last month',
      icon: MetricIcons.Users,
      trend: 'down'
    }
  ]}
  queries={[
    {
      metricName: 'ticket_sales',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-12-31'),
      groupBy: 'day'
    }
  ]}
  onExport={() => {
    // Handle export
  }}
  onRefresh={() => {
    // Handle refresh
  }}
/>
```

**Props:**
- `title` (string, optional): Dashboard title (default: 'Analytics Dashboard')
- `metrics` (MetricCardData[], optional): Array of metric cards to display
- `queries` (AnalyticsQuery[], optional): Analytics queries to execute
- `dateRange` (object, optional): Date range for analytics
- `onExport` (function, optional): Callback for export action
- `onRefresh` (function, optional): Callback for refresh action
- `className` (string, optional): Additional CSS classes

**MetricCardData Interface:**
```typescript
interface MetricCardData {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
}
```

## Services Integration

These components integrate with the following shared services:

### Payment Service
- Location: `src/shared/services/paymentService.ts`
- Handles payment processing, refunds, and fee calculations
- Mock implementation for development

### QR Code Service
- Location: `src/shared/services/qrCodeService.ts`
- Generates and validates QR codes
- Tracks used codes for check-in

### Analytics Service
- Location: `src/shared/services/analyticsService.ts`
- Tracks events and metrics
- Provides analytics queries and reports

## Design System Compliance

All components follow the design system standards:

- **Colors**: Ocean theme with `ocean-600` for labels
- **Typography**: Standard text sizes and weights
- **Spacing**: Consistent spacing tokens
- **Components**: Uses design system components (Button, Card, Input, etc.)
- **Accessibility**: Proper ARIA labels and keyboard navigation

## Testing

Each component includes:
- TypeScript type safety
- Error handling
- Loading states
- Empty states
- Responsive design

## Examples

See the following pages for implementation examples:
- Events Module: `src/features/events/`
- Sponsorships Module: `src/features/sponsorships/`

## Related Documentation

- [Events and Sponsorships Design Document](/.kiro/specs/events-and-sponsorships/design.md)
- [Events and Sponsorships Requirements](/.kiro/specs/events-and-sponsorships/requirements.md)
- [Shared Services Documentation](/src/shared/services/eventsSponsorship/)
