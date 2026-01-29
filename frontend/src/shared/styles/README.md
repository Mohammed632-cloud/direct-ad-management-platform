# Design Tokens - Close Buttons

This directory contains design tokens and components for consistent close button (X) styling across the application.

## Overview

All close buttons in the application now use standardized design tokens to ensure:
- **Better Visibility**: Larger, more prominent close buttons
- **Consistent Styling**: Unified appearance across all components
- **Enhanced Accessibility**: Proper focus states and screen reader support
- **Smooth Interactions**: Hover animations and visual feedback

## Usage

### 1. Using the CloseButton Component (Recommended)

```tsx
import { CloseButton, ModalCloseButton, CardCloseButton } from '@/shared/components/ui/CloseButton'

// Basic usage
<CloseButton onClick={handleClose} />

// Different sizes
<CloseButton size="sm" onClick={handleClose} />
<CloseButton size="lg" onClick={handleClose} />

// Different variants
<CloseButton variant="danger" onClick={handleClose} />
<CloseButton variant="dark" onClick={handleClose} />

// Convenience components
<ModalCloseButton onClick={handleClose} />
<CardCloseButton onClick={handleClose} />
```

### 2. Using CSS Classes Directly

```tsx
// Apply design token classes to existing buttons
<button className="close-button-base close-button-md">
  <X className="w-5 h-5" />
</button>

// Use utility classes for common patterns
<button className="close-button-modal">
  <X className="w-5 h-5" />
</button>
```

### 3. Using Tailwind Classes with Design Tokens

```tsx
// The design tokens are available as Tailwind utilities
<button className="close-button-sm opacity-80 hover:opacity-100 hover:scale-110">
  <X />
</button>
```

## Available Sizes

| Size | Dimensions | Use Case |
|------|------------|----------|
| `xs` | 16px | Badges, tags, small inline elements |
| `sm` | 20px | Search inputs, filter chips |
| `md` | 24px | Modal dialogs, cards (default) |
| `lg` | 28px | Large modals, prominent close buttons |
| `xl` | 32px | Full-screen overlays |
| `2xl` | 36px | Extra large interfaces |

## Available Variants

| Variant | Description | Use Case |
|---------|-------------|----------|
| `default` | Standard gray styling | Most common use case |
| `dark` | Light colors for dark backgrounds | Dark themes, colored backgrounds |
| `colored` | White colors for colored backgrounds | Ocean gradients, brand colors |
| `danger` | Red styling for destructive actions | Delete confirmations, warnings |

## Convenience Components

### ModalCloseButton
Pre-configured for modal dialogs with absolute positioning.

### CardCloseButton  
Pre-configured for card components with smaller size and corner positioning.

### InlineCloseButton
For inline use within text or form elements.

### BadgeCloseButton
Extra small size for badges and tags.

## Accessibility Features

- **Screen Reader Support**: All buttons include proper `aria-label` attributes
- **Keyboard Navigation**: Full keyboard support with visible focus states
- **High Contrast Mode**: Enhanced visibility in high contrast mode
- **Reduced Motion**: Respects user's motion preferences

## Migration Guide

### Before (Old Implementation)
```tsx
<button className="absolute right-4 top-4 opacity-70 hover:opacity-100">
  <X className="h-4 w-4" />
</button>
```

### After (New Implementation)
```tsx
<ModalCloseButton onClick={handleClose} />
```

Or with the component approach:
```tsx
<CloseButton 
  size="md" 
  className="absolute right-4 top-4" 
  onClick={handleClose} 
/>
```

## Customization

The design tokens can be customized by modifying the CSS custom properties in `design-tokens.css`:

```css
:root {
  --close-button-size-md: 1.75rem; /* Make medium buttons larger */
  --close-button-scale-hover: 1.15; /* More dramatic hover effect */
  --close-button-opacity-default: 0.9; /* Higher default opacity */
}
```

## Components Updated

The following components have been updated to use the new design tokens:

- ✅ Dialog/Modal components
- ✅ Sheet components  
- ✅ SearchInput component
- ✅ SimpleMultiSelect component
- ✅ FilterDropdown component
- ✅ FileUpload component

## Browser Support

The design tokens use modern CSS features but include fallbacks:
- CSS Custom Properties (IE11+ with fallbacks)
- CSS Grid and Flexbox (IE11+)
- Hover and focus-visible (Progressive enhancement)

## Performance

- **Zero JavaScript overhead**: Pure CSS implementation
- **Small bundle size**: Minimal CSS footprint
- **Optimized animations**: Hardware-accelerated transforms