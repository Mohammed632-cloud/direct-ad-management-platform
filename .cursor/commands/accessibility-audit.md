---
name: accessibility-audit
description: Comprehensive accessibility compliance check
---

# ♿ Accessibility Audit (WCAG AA Compliance)

Audit the current component for accessibility issues and provide specific fixes.

**Reference Documents:**
- `src/shared/design-system/guides/accessibility.md` (PRIMARY - A11y guidelines)
- `DESIGN_TOKENS_REFERENCE.md` (Color contrast tokens)
- `.cursorrules` (Accessibility requirements)
- `DOCUMENTATION_INDEX.md` (All references)

## 1. Semantic HTML ✅

Check:
- ❌ Using `<div>` or `<span>` for interactive elements
- ❌ Missing proper heading hierarchy (h1 → h2 → h3)
- ❌ Using `<div>` for buttons instead of `<button>`
- ❌ Using `<div>` for links instead of `<a>`

Fix:
- ✅ Use semantic elements: `<button>`, `<a>`, `<nav>`, `<main>`, `<section>`
- ✅ Proper heading structure without skipping levels
- ✅ Use `<label>` for form inputs

## 2. ARIA Labels and Roles 🏷️

Check:
- ❌ Interactive elements missing accessible names
- ❌ Icons without `aria-label` or `aria-hidden`
- ❌ Forms without proper labels
- ❌ Missing `role` attributes for custom components

Fix:
- ✅ Add `aria-label` to icon buttons: `<button aria-label="Close dialog">`
- ✅ Use `aria-labelledby` to reference visible labels
- ✅ Add `aria-describedby` for additional context
- ✅ Decorative icons: `aria-hidden="true"`
- ✅ Custom components: proper `role` attributes

## 3. Keyboard Navigation ⌨️

Check:
- ❌ Interactive elements not reachable with Tab
- ❌ Missing Enter/Space key handlers for custom controls
- ❌ No visible focus indicators
- ❌ Modal/Dialog missing Escape key to close
- ❌ Wrong tab order (tabIndex > 0)

Fix:
- ✅ All interactive elements: `tabIndex={0}` or use native elements
- ✅ Handle keyboard events: `onKeyDown={(e) => e.key === 'Enter' && onClick()}`
- ✅ Modals trap focus and close on Escape
- ✅ Skip links for navigation
- ✅ Never use `tabIndex > 0`

## 4. Focus Management 🎯

Check:
- ❌ Focus indicators removed with `outline: none`
- ❌ Focus not moved to modal when opened
- ❌ Focus not returned after modal closes
- ❌ Insufficient focus contrast

Fix:
- ✅ Visible focus styles using design tokens:
  ```tsx
  '&:focus-visible': {
    outline: '2px solid var(--color-ocean-500)',
    outlineOffset: '2px'
  }
  ```
- ✅ Focus first interactive element in modals
- ✅ Return focus to trigger element after close

## 5. Color Contrast 🎨

Check:
- ❌ Text contrast ratio < 4.5:1 for normal text
- ❌ Text contrast ratio < 3:1 for large text (18px+)
- ❌ Icon/button contrast < 3:1
- ❌ Disabled state unclear

Fix:
- ✅ Use high-contrast design tokens:
  - Primary text: `var(--color-gray-900)`
  - Secondary text: `var(--color-gray-600)` (verify contrast)
  - Borders: `var(--color-gray-200)` (verify with backgrounds)
- ✅ Test with contrast checker tools
- ✅ Disabled states: reduce opacity but maintain minimum contrast

## 6. Form Accessibility 📝

Check:
- ❌ Inputs without associated labels
- ❌ Missing error messages
- ❌ Error messages not associated with inputs
- ❌ Required fields not indicated
- ❌ No validation feedback

Fix:
- ✅ Every input has a visible `<label>` with `htmlFor`
- ✅ Required fields: `aria-required="true"` or `required` attribute
- ✅ Error messages: `aria-invalid="true"` and `aria-describedby="error-id"`
- ✅ Success feedback: `aria-live="polite"` announcements

## 7. Screen Reader Support 📢

Check:
- ❌ Images without alt text
- ❌ Dynamic content updates not announced
- ❌ Loading states not communicated
- ❌ Complex widgets without proper ARIA

Fix:
- ✅ Meaningful alt text for images (empty alt="" for decorative)
- ✅ Loading states: `aria-busy="true"` or `aria-live="polite"`
- ✅ Dynamic updates: `aria-live` regions
- ✅ Visually hidden text for context: 
  ```tsx
  <span className="sr-only">Loading products</span>
  ```

---

## Report Format

For each category, provide:

```
## [Category Name] - ❌ FAIL / ⚠️  PARTIAL / ✅ PASS

### Issues Found:
1. Line 45: Button missing aria-label
   Current:  <button><IconX /></button>
   Fix:      <button aria-label="Close dialog"><IconX aria-hidden="true" /></button>

2. Line 67: Insufficient color contrast
   Current:  color: var(--color-gray-400) on white background (2.8:1)
   Fix:      color: var(--color-gray-600) (4.6:1 contrast ratio)

### Priority: 🔴 Critical / 🟡 Important / 🟢 Enhancement
```

**Provide specific code fixes for every issue found, with line numbers.**

