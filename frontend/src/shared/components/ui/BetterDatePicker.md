# BetterDatePicker Component

**⭐ STANDARD DATE PICKER COMPONENT**

Professional, reliable date picker with smart positioning and full design system integration.

## Features

✅ **Smart Positioning** - Automatically opens above/below based on available space  
✅ **No Cutoff** - Never gets cut off by page edges  
✅ **Design Tokens** - 100% design system integration  
✅ **Professional Styling** - Ocean theme, smooth animations  
✅ **Lightweight** - No complex library dependencies  
✅ **Fully Controlled** - Direct DOM manipulation for guaranteed positioning  

## Usage

```tsx
import { BetterDatePicker } from '@/shared/components/ui/BetterDatePicker'

function MyForm() {
  const [date, setDate] = useState<Date>()

  return (
    <BetterDatePicker
      date={date}
      onDateChange={setDate}
      placeholder="Select a date"
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `date` | `Date \| undefined` | `undefined` | Currently selected date |
| `onDateChange` | `(date: Date \| undefined) => void` | - | Callback when date changes |
| `placeholder` | `string` | `"Pick a date"` | Placeholder text when no date selected |

## Design

- **Input Button**: Ocean-600 border when selected, gray when empty
- **Calendar Icon**: Ocean-600 when selected, gray-400 when empty
- **Month/Year Header**: Ocean-800 semibold text
- **Navigation Arrows**: Ocean-700 with hover effects
- **Today**: Ocean-50 background with ocean-600 border
- **Selected Date**: Ocean-600 background, white text
- **Hover**: Ocean-100 background with scale animation

## Smart Positioning

The calendar automatically detects available space:

```
Space below < 400px → Opens ABOVE input
Space below ≥ 400px → Opens BELOW input
```

## Why BetterDatePicker?

### Problems with Previous Components:

- ❌ **react-day-picker**: Hard to style, complex API, frequent breaking changes
- ❌ **Old DatePicker**: Uses Radix Popover with unreliable collision detection
- ❌ **Native input[type="date"]**: Inconsistent UI across browsers, no design control

### BetterDatePicker Solutions:

- ✅ Custom built from scratch
- ✅ Direct position: fixed DOM control
- ✅ Portal to document.body
- ✅ Simple, maintainable code
- ✅ Guaranteed positioning

## Migration

Replace old date pickers:

```tsx
// OLD - Deprecated
import { DatePicker } from '@/shared/components/ui/date-picker'
<DatePicker date={date} onDateChange={setDate} />

// NEW - Standard
import { BetterDatePicker } from '@/shared/components/ui/BetterDatePicker'
<BetterDatePicker date={date} onDateChange={setDate} />
```

## Examples

### Basic Usage
```tsx
<BetterDatePicker
  date={startDate}
  onDateChange={setStartDate}
  placeholder="Select start date"
/>
```

### With Form Label
```tsx
<div className="space-y-1">
  <Label style={{ color: 'var(--label-color)' }}>
    Start Date *
  </Label>
  <BetterDatePicker
    date={startDate}
    onDateChange={setStartDate}
    placeholder="Select start date"
  />
  {error && <p className="text-xs text-red-600">{error}</p>}
</div>
```

### Dual Date Range
```tsx
<div className="grid grid-cols-2 gap-4">
  <div>
    <Label>Start Date</Label>
    <BetterDatePicker
      date={startDate}
      onDateChange={setStartDate}
    />
  </div>
  <div>
    <Label>End Date</Label>
    <BetterDatePicker
      date={endDate}
      onDateChange={setEndDate}
    />
  </div>
</div>
```

## Technical Details

- **Implementation**: Custom React component with hooks
- **Positioning**: `position: fixed` with calculated coordinates
- **Portal**: `createPortal(calendar, document.body)`
- **Click Outside**: useEffect with event listeners
- **Z-Index**: 99999 (always on top)
- **Animation**: CSS fadeIn 0.15s ease-out

## Accessibility

- Keyboard navigation (arrow keys in calendar)
- Click outside to close
- Escape key to close (inherited from button behavior)
- Semantic HTML structure
- ARIA labels on navigation buttons

---

**Status**: ✅ Production Ready  
**Replaces**: DatePicker, calendar, HorizontalCalendar  
**Used In**: CreateSubscriptionPage, and growing...






