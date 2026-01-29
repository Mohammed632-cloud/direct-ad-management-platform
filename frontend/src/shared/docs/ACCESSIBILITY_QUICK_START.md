# Accessibility Quick Start Guide

## 🚀 Quick Reference for Developers

This guide provides quick examples for implementing accessibility features in your components.

## Import Utilities

```typescript
import { a11y } from '@/shared/utils/accessibility'
import { useAccessibility, useKeyboardList, useFocusTrap } from '@/shared/hooks/useAccessibility'
import { AccessibilityProvider, SkipToContent } from '@/shared/components/accessibility/AccessibilityProvider'
```

## Common Patterns

### 1. Table with Accessibility

```typescript
<table role="table" aria-label="Events list">
  <thead>
    <tr role="row">
      <th role="columnheader" scope="col">Event Name</th>
      <th role="columnheader" scope="col">Actions</th>
    </tr>
  </thead>
  <tbody>
    {events.map(event => (
      <tr
        key={event.id}
        role="row"
        aria-label={a11y.ariaLabels.tableRow(event.name, 'Event')}
      >
        <td role="cell">{event.name}</td>
        <td role="cell">
          <button
            aria-label={a11y.ariaLabels.actionButton('Edit', event.name)}
            onClick={() => onEdit(event.id)}
          >
            <Edit className="h-4 w-4" />
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
```

### 2. Form with Accessibility

```typescript
const { errors, setFieldError, clearFieldError, focusFirstError } = useFormAccessibility(formRef)

<form ref={formRef} onSubmit={handleSubmit} aria-label="Create event form">
  <div className="space-y-4">
    <div className="space-y-1">
      <Label htmlFor="event-name" required>
        Event Name
      </Label>
      <Input
        id="event-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-required="true"
        aria-invalid={errors.name ? 'true' : 'false'}
        aria-describedby={errors.name ? 'event-name-error' : undefined}
      />
      {errors.name && (
        <div id="event-name-error" role="alert" className="error-message">
          {errors.name}
        </div>
      )}
    </div>
  </div>
</form>
```

### 3. Modal with Focus Trap

```typescript
const containerRef = useFocusTrap(isOpen)

<Dialog
  open={isOpen}
  onOpenChange={onClose}
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
>
  <DialogContent ref={containerRef}>
    <DialogHeader>
      <DialogTitle id="modal-title">
        Create New Event
      </DialogTitle>
      <p id="modal-description" className="sr-only">
        Fill out the form below to create a new event
      </p>
    </DialogHeader>
    {/* Modal content */}
  </DialogContent>
</Dialog>
```

### 4. List with Keyboard Navigation

```typescript
const { focusedIndex, handleKeyDown, getItemProps } = useKeyboardList(
  events,
  (index) => onSelectEvent(events[index].id)
)

<div role="list">
  {events.map((event, index) => (
    <div
      key={event.id}
      role="listitem"
      {...getItemProps(index)}
      onKeyDown={handleKeyDown}
      onClick={() => onSelectEvent(event.id)}
    >
      {event.name}
    </div>
  ))}
</div>
```

### 5. Metric Card with ARIA

```typescript
<div
  role="region"
  aria-label={a11y.ariaLabels.metricCard('Total Events', totalEvents, 'Number of events in the system')}
  className="bg-white rounded-lg border p-6"
>
  <div className="text-2xl font-bold text-ocean-800">
    {totalEvents}
  </div>
  <div className="text-sm text-gray-600">Total Events</div>
</div>
```

### 6. Status Indicator with ARIA

```typescript
<span
  role="status"
  aria-label={a11y.ariaLabels.statusIndicator(event.status, event.name)}
  className={`px-2 py-1 rounded text-sm ${statusColors[event.status]}`}
>
  {event.status}
</span>
```

### 7. Loading State

```typescript
{loading && (
  <div role="status" aria-live="polite" className="flex items-center gap-2">
    <div className="loading-spinner" />
    <span>{a11y.screenReader.loadingMessage('events')}</span>
  </div>
)}
```

### 8. Error State

```typescript
{error && (
  <div role="alert" aria-live="assertive" className="bg-red-50 border border-red-200 rounded p-4">
    {a11y.screenReader.errorMessage('events', error.message)}
  </div>
)}
```

### 9. Empty State

```typescript
{events.length === 0 && (
  <div role="status" className="text-center p-12">
    <p>{a11y.screenReader.emptyMessage('events', hasActiveFilters)}</p>
  </div>
)}
```

### 10. Announcements

```typescript
const { announce } = useAccessibility()

// Success announcement
announce('Event created successfully', 'polite')

// Error announcement
announce('Failed to save event', 'assertive')
```

## Formatting for Screen Readers

```typescript
// Numbers
aria-label={a11y.screenReader.formatNumber(1234, 'tickets')}
// Output: "1,234 tickets"

// Dates
aria-label={a11y.screenReader.formatDate(new Date(), true)}
// Output: "January 15, 2024 at 2:30 PM"

// Currency
aria-label={a11y.screenReader.formatCurrency(99.99, 'USD')}
// Output: "$99.99"

// Percentage
aria-label={a11y.screenReader.formatPercentage(75.5, 1)}
// Output: "75.5 percent"
```

## Testing

```typescript
import { testAccessibility, logAccessibilityReport } from '@/shared/utils/accessibilityTesting'

// Run tests
const results = testAccessibility(document.body)

if (!results.passed) {
  console.error('Accessibility errors:', results.errors)
}

// Generate report
logAccessibilityReport(document.body)
```

## Checklist for New Components

- [ ] Add ARIA labels to all interactive elements
- [ ] Ensure keyboard navigation works (Tab, Enter, Space, Arrows, Escape)
- [ ] Add focus indicators (automatic with CSS)
- [ ] Test with screen reader
- [ ] Verify color contrast (use `a11y.colorContrast.verifyDesignTokens()`)
- [ ] Add proper semantic HTML (header, main, nav, etc.)
- [ ] Associate form labels with inputs
- [ ] Announce dynamic content changes
- [ ] Handle loading and error states accessibly
- [ ] Test with keyboard only (no mouse)

## Common ARIA Attributes

```typescript
// Required field
aria-required="true"

// Invalid field
aria-invalid="true"

// Described by error message
aria-describedby="field-error"

// Labeled by element
aria-labelledby="label-id"

// Direct label
aria-label="Descriptive label"

// Hidden from screen readers
aria-hidden="true"

// Live region
aria-live="polite" // or "assertive"

// Current item
aria-current="page" // or "step", "location", etc.

// Expanded state
aria-expanded="true"

// Selected state
aria-selected="true"

// Disabled state
aria-disabled="true"

// Busy state
aria-busy="true"
```

## CSS Classes

```css
/* Hide visually but keep for screen readers */
.sr-only

/* Skip to content link */
<SkipToContent />

/* Error message */
.error-message

/* Success message */
.success-message

/* Info message */
.info-message

/* Loading spinner */
.loading-spinner
```

## Resources

- Full documentation: `src/features/events/docs/ACCESSIBILITY.md`
- Utilities: `src/shared/utils/accessibility.ts`
- Hooks: `src/shared/hooks/useAccessibility.ts`
- Testing: `src/shared/utils/accessibilityTesting.ts`
- Styles: `src/shared/styles/accessibility.css`

## Need Help?

1. Check the full documentation
2. Run accessibility tests
3. Use browser DevTools accessibility inspector
4. Test with actual screen readers
5. Consult WCAG 2.1 guidelines

---

**Remember**: Accessibility is not optional. It's a requirement for all components.
