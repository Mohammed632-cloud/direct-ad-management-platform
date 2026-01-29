# Migration Guide

Guide for migrating from scattered design documentation to the centralized design system.

## Overview

This guide helps you transition from the previous scattered design documentation to the new centralized design system structure.

## File Mapping

### Before → After
- `src/shared/styles/design-tokens.css` → `src/shared/design-system/tokens/index.css`
- `COMPREHENSIVE_TOOLTIP_IMPLEMENTATION_GUIDE.md` → `src/shared/design-system/components/tooltips.md`
- `FLOATING_FIELDS_REPLICATION_GUIDE.md` → `src/shared/design-system/components/dropdowns.md`
- `ADAPTIVE_FORM_FIELDS_GUIDE.md` → `src/shared/design-system/components/forms.md`
- Various guides → Organized by category in design system

## Import Changes

### CSS Imports
```css
/* Before */
@import '../styles/design-tokens.css';

/* After */
@import '../design-system/tokens/index.css';
```

### Component References
```tsx
// Before: Scattered documentation references
// Check TOOLTIP_IMPLEMENTATION_SUMMARY.md
// Check FLOATING_FIELDS_REPLICATION_GUIDE.md

// After: Centralized design system
// Check src/shared/design-system/components/tooltips.md
// Check src/shared/design-system/components/dropdowns.md
```

## Token Updates

### Color Tokens
```css
/* Before: Direct values */
background: rgb(7, 89, 133);

/* After: Semantic tokens */
background: var(--color-ocean-800);
```

### Spacing Tokens
```css
/* Before: Direct values */
padding: 0.75rem 0.5rem;

/* After: Semantic tokens */
padding: var(--tooltip-padding-y) var(--tooltip-padding-x);
```

## Next Steps

1. Update CSS imports to use new token structure
2. Reference new component documentation
3. Use semantic design tokens instead of direct values
4. Follow new component patterns for consistency