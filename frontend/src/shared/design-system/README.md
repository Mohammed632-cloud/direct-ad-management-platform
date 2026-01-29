# Design System

A comprehensive design system for the Magazine Manager application, providing consistent visual language, interaction patterns, and implementation guidelines.

## Overview

This design system consolidates all design decisions, patterns, and guidelines into a centralized location to ensure consistency across the application and make it easier to maintain and evolve the visual design.

## Structure

```
src/shared/design-system/
├── README.md                    # This overview
├── tokens/                      # Design tokens (colors, spacing, typography)
│   ├── colors.css              # Color palette and semantic colors
│   ├── spacing.css             # Spacing scale and layout tokens
│   ├── typography.css          # Font scales, weights, and text styles
│   ├── animations.css          # Transitions, keyframes, and motion
│   └── index.css               # Combined token imports
├── components/                  # Component design patterns
│   ├── forms.md                # Form field patterns and layouts
│   ├── floating-labels.md      # Floating label implementation guide
│   ├── multi-select.md         # Multi-select component standard
│   ├── tooltips.md             # Tooltip design and implementation
│   ├── dropdowns.md            # Floating dropdown patterns
│   └── tables.md               # Data table and list patterns
└── guides/                      # Implementation guides
    ├── component-creation.md   # Component creation template and rules
    ├── css-architecture.md     # CSS architecture principles
    ├── accessibility.md        # Accessibility guidelines
    └── testing.md              # Testing guidelines and patterns
```

## Core Design Principles

### 1. Ocean Theme
- Primary brand color: Ocean Blue (`rgb(7, 89, 133)`)
- Professional, trustworthy aesthetic
- High contrast for accessibility

### 2. Consistency
- Standardized spacing scale (rem-based)
- Consistent interaction patterns
- Unified component behaviors

### 3. Accessibility First
- High contrast ratios
- Keyboard navigation support
- Screen reader compatibility
- Reduced motion support

### 4. Responsive Design
- Mobile-first approach
- Flexible layouts that adapt
- Touch-friendly interactions

### 5. Performance
- Minimal CSS footprint
- Hardware-accelerated animations
- Optimized for fast loading

## Quick Reference

### Colors
- **Ocean Primary**: `rgb(7, 89, 133)` - Main brand color
- **Ocean Light**: `rgb(2, 132, 199)` - Hover states
- **Success**: Green variants for positive actions
- **Warning**: Amber variants for alerts
- **Error**: Red variants for critical issues

### Spacing Scale
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 0.75rem (12px)
- **lg**: 1rem (16px)
- **xl**: 1.5rem (24px)
- **2xl**: 2rem (32px)

### Typography
- **Base**: 0.875rem (14px) - Standard UI text
- **Small**: 0.75rem (12px) - Helper text
- **Large**: 1rem (16px) - Emphasis text
- **Heading**: 1.125rem (18px) - Section headers

## Getting Started

1. **For new components**: Check existing patterns in `/components/`
2. **For layouts**: Reference patterns in `/patterns/`
3. **For colors/spacing**: Use tokens from `/tokens/`
4. **For implementation**: Follow guides in `/guides/`

## Migration Status

This design system consolidates guidance from scattered documentation:
- ✅ `COMPONENT_CREATION_TEMPLATE.md` → `guides/component-creation.md`
- ✅ `CSS_ARCHITECTURE_GUIDE.md` → `guides/css-architecture.md`
- ✅ `CSS_CONFLICT_PREVENTION_SUMMARY.md` → `.kiro/steering/css-conflict-prevention.md`
- ✅ Design tokens organized into semantic categories
- ✅ Component patterns documented with examples
- ✅ Implementation guides centralized
- ✅ Demo components organized in `src/components/demos/`
- ✅ Summary files archived in `docs/summaries/archived/`

## Contributing

When adding new design decisions:
1. Add to appropriate section (tokens, components, patterns)
2. Include implementation examples
3. Document accessibility considerations
4. Update this README if adding new categories

## Related Files

- **Implementation**: `src/shared/components/ui/` - Component implementations
- **Styles**: `src/shared/styles/` - CSS files and utilities
- **Constants**: `src/shared/constants/` - Design-related constants
- **Specs**: `.kiro/specs/*/design.md` - Feature-specific design decisions