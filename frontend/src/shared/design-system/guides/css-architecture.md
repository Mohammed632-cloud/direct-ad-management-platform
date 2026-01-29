# CSS Architecture Guide

## 🎯 Core Principles

### 1. **Design System First**
- Always check `src/shared/design-system/` before creating new styles
- Use existing components and tokens
- Extend the design system rather than working around it

### 2. **Tailwind-Only Approach**
- All styling through Tailwind utility classes
- No custom CSS files in feature directories
- Use design tokens for consistent values

### 3. **Component Hierarchy**
```
Design System Components (highest priority)
    ↓
Tailwind Utilities
    ↓
Design Tokens (CSS custom properties)
    ↓
No custom CSS (forbidden)
```

## 🏗️ Architecture Structure

### **Centralized Design System**
```
src/shared/design-system/
├── tokens/
│   ├── colors.css          # Color palette and semantic colors
│   ├── spacing.css         # Spacing scale and layout tokens
│   ├── typography.css      # Font scales, weights, and text styles
│   └── animations.css      # Transitions and motion
├── components/
│   ├── tables.md          # Table patterns and standards
│   ├── forms.md           # Form layouts and field patterns
│   ├── tooltips.md        # Tooltip design and usage
│   └── dropdowns.md       # Dropdown and floating UI patterns
└── guides/
    ├── component-creation.md  # This guide
    ├── css-architecture.md   # Architecture principles
    └── accessibility.md      # Accessibility guidelines
```

### **Component Implementation**
```
src/shared/components/ui/
├── Button.tsx             # Base button component
├── Input.tsx              # Form input components
├── Tooltip.tsx            # Tooltip implementation
├── EnhancedDataTable.tsx  # Standard table component
└── FloatingLabel*.tsx     # Floating label form components
```

### **Feature-Specific Components**
```
src/features/[feature]/components/
├── FeatureComponent.tsx   # Uses design system components
└── SpecificComponent.tsx  # No CSS files allowed here
```

## 🚫 Anti-Patterns (What NOT to Do)

### **1. CSS Files in Features**
```
❌ src/features/products/styles/products.css
❌ src/features/schedules/styles/schedules.css
❌ src/components/MyComponent.css
```

### **2. Inline Styles**
```tsx
❌ <div style={{ fontSize: '14px', color: '#374151' }}>
✅ <div className="text-sm text-gray-700">
```

### **3. Custom CSS Classes**
```css
❌ .my-custom-button {
  background: blue;
  padding: 8px 16px;
}
```

### **4. CSS-in-JS Libraries**
```tsx
❌ import styled from 'styled-components'
❌ import { css } from '@emotion/react'
```

### **5. Bypassing Design System**
```tsx
❌ <table className="custom-table">  // Use EnhancedDataTable
❌ <input className="custom-input">  // Use FloatingLabelInput
```

## ✅ Correct Patterns

### **1. Design System Components**
```tsx
✅ import { EnhancedDataTable } from '@/shared/components/ui/advanced-table'
✅ import { FloatingLabelInput } from '@/shared/components/ui/FloatingLabelInput'
✅ import { Tooltip } from '@/shared/components/ui/tooltip'
```

### **2. Tailwind Utilities**
```tsx
✅ <div className="bg-white border rounded-lg shadow-sm p-6">
✅ <span className="text-sm font-medium text-gray-900">
✅ <button className="px-4 py-2 bg-ocean-600 text-white rounded hover:bg-ocean-700">
```

### **3. Design Tokens**
```tsx
✅ <div className="text-label">  // Uses --label-color token
✅ <span style={{ color: 'var(--color-ocean-600)' }}>  // When Tailwind insufficient
```

## 🎨 Styling Methodology

### **1. Component-First Approach**
1. **Check existing components** - Does what you need exist?
2. **Use design system** - Leverage existing patterns
3. **Compose with Tailwind** - Combine utilities for custom looks
4. **Extend design system** - Add new components if truly needed

### **2. Responsive Design**
```tsx
// ✅ Mobile-first responsive classes
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div className="p-4 sm:p-6 lg:p-8">
    Content
  </div>
</div>
```

### **3. State Management**
```tsx
// ✅ Conditional classes with proper state
<button className={cn(
  "px-4 py-2 rounded transition-colors",
  isActive ? "bg-ocean-600 text-white" : "bg-gray-100 text-gray-700",
  isDisabled && "opacity-50 cursor-not-allowed"
)}>
```

## 🔧 Implementation Guidelines

### **Component Creation Process**
1. **Design System Check** - Review existing components and patterns
2. **Token Usage** - Use design tokens for consistent values
3. **Tailwind Composition** - Build with utility classes
4. **Accessibility** - Ensure proper ARIA attributes and keyboard support
5. **Testing** - Verify responsive behavior and cross-browser compatibility

### **File Organization**
```
✅ src/shared/design-system/     # Design system documentation
✅ src/shared/components/ui/     # Reusable UI components
✅ src/features/*/components/    # Feature components (no CSS files)
❌ src/features/*/styles/        # Forbidden - no CSS in features
❌ src/components/*.css          # Forbidden - no CSS files
```

### **Import Hierarchy**
```tsx
// 1. React and external libraries
import React from 'react'
import { cn } from '@/lib/utils'

// 2. Design system components
import { Button } from '@/shared/components/ui/button'
import { EnhancedDataTable } from '@/shared/components/ui/advanced-table'

// 3. Feature-specific components (no CSS imports)
import { FeatureComponent } from './FeatureComponent'

// ❌ FORBIDDEN - No CSS imports
// import './Component.css'
// import '../styles/feature.css'
```

## 🧪 Testing and Validation

### **CSS Architecture Compliance**
- [ ] No CSS files in feature directories
- [ ] All styling via Tailwind or design system components
- [ ] Design tokens used for consistent values
- [ ] No inline styles (except for dynamic values)
- [ ] Responsive behavior tested across breakpoints

### **Performance Considerations**
- [ ] Minimal CSS bundle size (Tailwind purging)
- [ ] No unused CSS classes
- [ ] Efficient component composition
- [ ] Proper CSS loading order

### **Maintainability Checks**
- [ ] Consistent naming conventions
- [ ] Clear component boundaries
- [ ] Documented design decisions
- [ ] Easy to extend and modify

## 🚀 Migration Strategy

### **From Legacy CSS**
1. **Audit existing styles** - Identify custom CSS files
2. **Map to design system** - Find equivalent components/utilities
3. **Replace incrementally** - Convert one component at a time
4. **Remove CSS files** - Delete after successful migration
5. **Update imports** - Remove CSS imports from components

### **Common Migration Patterns**
```tsx
// Before (legacy CSS)
import './ProductCard.css'
<div className="product-card">
  <h3 className="product-title">Title</h3>
</div>

// After (design system)
<div className="bg-white border rounded-lg shadow-sm p-6">
  <h3 className="text-lg font-semibold text-gray-900">Title</h3>
</div>
```

## 📚 Resources

### **Design System Documentation**
- [Component Patterns](../components/) - Specific component guidelines
- [Design Tokens](../tokens/) - Available tokens and usage
- [Accessibility Guide](./accessibility.md) - Accessibility requirements

### **External Resources**
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [CSS Architecture Best Practices](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Organizing)
- [Component-Driven Development](https://www.componentdriven.org/)

---

**Remember**: The goal is consistency, maintainability, and developer productivity. When in doubt, use the design system.