# Tooltip Design Patterns

**Component Name:** 📦 **Tooltip**

Comprehensive design patterns for tooltips across the application, providing consistent explanatory information and enhanced user understanding.

## Design Principles

### Purpose
**EXPLANATORY ONLY** - Tooltips explain what something IS or MEANS, not provide goals, targets, or action items. Focus on education and clarity.

### Visual Design
- **Soft Gray as Default**: Default tooltip uses a neutral soft-gray theme
- **Multiple Themes**: Ocean, Light, Dark, Success, Warning, Error variants
- **Smart Shadows**: Theme-appropriate shadow colors
- **Consistent Spacing**: Standardized padding and sizing

## Theme Variants

### Soft Gray Theme (Default)
```css
--tooltip-bg-default: rgb(55, 65, 81);      /* gray-700 */
--tooltip-text-default: rgb(255, 255, 255); /* white */
--tooltip-border-default: rgb(75, 85, 99);  /* gray-600 */
--tooltip-shadow-default: rgba(0, 0, 0, 0.15);
```

### Ocean Theme (brand accent)
```css
--tooltip-bg-ocean: rgb(7, 89, 133);        /* ocean-800 */
--tooltip-text-ocean: rgb(255, 255, 255);   /* white */
--tooltip-border-ocean: rgb(2, 132, 199);   /* ocean-600 */
--tooltip-shadow-ocean: rgba(12, 74, 110, 0.2);
```

### Light Theme
```css
--tooltip-bg-light: rgb(255, 255, 255);     /* white */
--tooltip-text-light: rgb(31, 41, 55);      /* gray-800 */
--tooltip-border-light: rgb(229, 231, 235); /* gray-200 */
--tooltip-shadow-light: rgba(0, 0, 0, 0.1);
```

### Semantic Themes (status-aware)
- **Success**: Green colors for positive actions and confirmations
- **Warning**: Amber colors for important alerts and warnings
- **Error**: Red colors for critical issues and validation errors

## Component Options

- **Tooltip** (`src/shared/components/ui/tooltip.tsx`)
  - Themed, animated, and robust positioning using fixed coordinates
  - Works reliably in scroll containers and modals; uses stable z-index
  - Props: `content`, `children`, `placement`, `delay`, `theme`, `showArrow`, etc.

- **SimpleTooltip** (`src/shared/components/ui/simple-tooltip.tsx`)
  - Minimal footprint, absolute-positioned, fixed soft-gray style
  - Best for small icon/buttons in dense UIs; may be clipped by `overflow` containers
  - Props: `content`, `children`, `side`, `delay`, `disabled`, `showArrow`

## When to Use Which

- Use **Tooltip** (default) when:
  - In modals, drawers, or any scrollable/`overflow` container where clipping is a risk
  - You need theme variants (light/dark/ocean/semantic) or consistent animations
  - You want the safest cross-page behavior and stable layering

- Use **SimpleTooltip** when:
  - Inline icon buttons in tables/cards with no `overflow: hidden/auto` around the target
  - You want minimal overhead and fastest render with the standard soft-gray look
  - Tooltips are short and you do not need theme variants

## Modernity, Usage, and Stability

- **Most used**: `Tooltip` is the current default and most used across the app.
- **Modern**: Both are modern. `SimpleTooltip` is a newer, minimal pattern optimized for dense layouts.
- **Fewer errors**: Context-dependent.
  - `Tooltip` minimizes layout issues (clipping/offscreen) in complex containers → fewer visual errors overall.
  - `SimpleTooltip` reduces runtime complexity (no portals/global listeners) → fewer moving parts for simple inline cases.

## Usage Guidelines

### What Needs Tooltips

#### Charts & Data Visualizations
- All chart titles, axis labels, and data points
- Graph legends and data series explanations
- Progress bars and gauge metrics
- Statistical indicators and trend lines

#### Metric Cards & KPIs
- Dashboard statistics and summary cards
- Performance indicators and calculated metrics
- Status indicators, badges, and color-coded elements
- Comparative metrics (growth rates, ratios, etc.)

#### Form Fields & Inputs
- Technical or abbreviated field labels
- Fields with specific validation requirements
- Complex input types (date ranges, multi-select, etc.)
- Fields with business-specific terminology

#### Technical Terms & Abbreviations
- Industry-specific jargon
- Acronyms and shortened terms
- Units of measurement
- Technical specifications

### What Does NOT Need Tooltips

#### Obvious Elements
- Standard navigation (Home, Back, Next)
- Common actions (Save, Cancel, Delete)
- Self-explanatory labels
- Standard form inputs with clear labels

#### Redundant Information
- Elements where tooltip would repeat visible text
- Items already explained in nearby help text
- Standard UI patterns users expect

## Content Guidelines

### Structure
- **Keep it concise**: 1-2 sentences maximum
- **Be specific**: Explain the exact meaning or function
- **Use plain language**: Avoid technical jargon in explanations
- **Focus on "what"**: Explain what something is, not how to use it

### Examples
✅ **Good**: "Revenue per customer calculated as total revenue divided by active customers"
❌ **Bad**: "Click here to see your revenue metrics and improve performance"

✅ **Good**: "SKU: Stock Keeping Unit - unique identifier for each product variant"
❌ **Bad**: "Enter your SKU to track inventory better"

## Implementation

### Basic Usage
```tsx
import { Tooltip } from '@/shared/components/ui/tooltip'

// Soft gray theme (default)
<Tooltip content="This explains the feature">
  <button>Button with Tooltip</button>
</Tooltip>

// Ocean theme (when brand emphasis needed)
<Tooltip content="This explains the ocean-themed feature" theme="ocean">
  <button>Ocean Button</button>
</Tooltip>

// Success theme for positive actions
<Tooltip content="Successfully saved your changes" theme="success">
  <button>Save</button>
</Tooltip>

// Warning theme for important information
<Tooltip content="This action cannot be undone" theme="warning">
  <button>Delete</button>
</Tooltip>
```

### Simple Inline Usage
```tsx
import { SimpleTooltip } from '@/shared/components/ui/simple-tooltip'

// Lightweight tooltips for icon/buttons in dense UIs
<SimpleTooltip content="Edit">
  <button>Edit</button>
</SimpleTooltip>
```

### Advanced Usage
```tsx
// Custom positioning
<Tooltip 
  content="Custom positioned tooltip" 
  placement="top"
  delay={500}
>
  <span>Hover me</span>
</Tooltip>

// With arrow
<Tooltip 
  content="Tooltip with arrow" 
  showArrow={true}
  theme="dark"
>
  <div>Element with arrow tooltip</div>
</Tooltip>
```

## Accessibility

### ARIA Attributes
```tsx
// Proper ARIA implementation
<Tooltip 
  content="Accessible tooltip"
  aria-label="Additional information"
>
  <button aria-describedby="tooltip-id">
    Button with tooltip
  </button>
</Tooltip>
```

### Keyboard Support
- **ESC key**: Dismisses tooltip
- **Focus management**: Tooltips appear on focus for keyboard users
- **Screen readers**: Content is announced appropriately

## Responsive Behavior

### Mobile Considerations
- **Touch interfaces**: Tooltips show on tap, not hover
- **Viewport awareness**: Tooltips reposition to stay visible
- **Touch-friendly**: Adequate spacing for touch targets

### Desktop Behavior
- **Hover delay**: 300ms default delay before showing
- **Smooth animations**: Fade-in and scale animations
- **Mouse tracking**: Tooltips follow cursor when appropriate

## Design Tokens

### Spacing
```css
--tooltip-padding-x: 0.75rem;               /* 12px */
--tooltip-padding-y: 0.5rem;                /* 8px */
--tooltip-border-radius: 0.5rem;            /* 8px */
--tooltip-max-width: 250px;
```

### Typography
```css
--tooltip-font-size: 0.875rem;              /* 14px */
--tooltip-line-height: 1.25rem;             /* 20px */
--tooltip-font-weight: 400;                 /* normal */
```

### Animation
```css
--tooltip-animation-duration: 200ms;
--tooltip-animation-timing: ease-out;
--tooltip-delay-default: 300ms;
```

## Best Practices

### Content
1. **Be educational**: Focus on explaining concepts
2. **Stay concise**: Maximum 2 sentences
3. **Use plain language**: Avoid jargon in explanations
4. **Be consistent**: Use similar language patterns

### Technical
1. **Performance**: Prefer `SimpleTooltip` in dense UIs without overflow containers
2. **Positioning**: Prefer `Tooltip` where clipping/overflow is possible
3. **Cleanup**: Ensure any timers are cleared; avoid memory leaks
4. **Testing**: Test with keyboard and screen readers

### Visual
1. **Theme consistency**: Use appropriate theme for context
2. **Contrast**: Ensure sufficient color contrast
3. **Spacing**: Maintain consistent padding and margins
4. **Animation**: Keep animations smooth and purposeful

## Common Patterns

### Data Explanation
```tsx
<Tooltip content="Monthly Recurring Revenue - predictable revenue from subscriptions">
  <span className="font-medium">MRR: $12,450</span>
</Tooltip>
```

### Status Indicators
```tsx
<Tooltip content="Active status means the product is currently available for purchase">
  <Badge variant="success">Active</Badge>
</Tooltip>
```

### Form Field Help
```tsx
<Tooltip content="Product code must be unique and contain only letters and numbers">
  <Label htmlFor="product-code">
    Product Code
    <InfoIcon className="ml-1 h-4 w-4" />
  </Label>
</Tooltip>
```

### Technical Terms
```tsx
<Tooltip content="Click-through rate - percentage of users who click on a specific link">
  <span>CTR: 2.4%</span>
</Tooltip>
```

## Migration from Legacy

### Old Pattern
```tsx
// Before: Inconsistent styling and behavior
<span title="Basic browser tooltip">
  Hover me
</span>
```

### New Pattern
```tsx
// After: Consistent design system tooltip
<Tooltip content="Enhanced tooltip with proper styling">
  <span>Hover me</span>
</Tooltip>
```

## Testing Checklist

### Functionality
- [ ] Tooltips appear on hover/focus
- [ ] Content is accurate and helpful
- [ ] Positioning works on all screen sizes
- [ ] Animations are smooth

### Accessibility
- [ ] Keyboard navigation works
- [ ] Screen readers announce content
- [ ] High contrast mode support
- [ ] Reduced motion respected

### Performance
- [ ] No memory leaks from dynamic tooltips
- [ ] Smooth performance on low-end devices
- [ ] Minimal impact on page load time

This design pattern ensures consistent, accessible, and helpful tooltips throughout the application while maintaining the ocean theme and professional aesthetic.