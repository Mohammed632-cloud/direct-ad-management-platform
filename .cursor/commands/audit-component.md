---
name: audit-component
description: Comprehensive audit of current component
---

# 🔍 Comprehensive Component Audit

Perform a full audit of the current component or file.

## 1. Design Tokens Compliance 🎨

**Reference Documents:**
- `DESIGN_TOKENS_REFERENCE.md` (PRIMARY)
- `src/shared/design-system/tokens/` (CSS files)
- `.cursorrules` (Token requirements)

Check for violations:
- ❌ Hardcoded colors: `#075985`, `rgb(7, 89, 133)`, `'blue'`
- ❌ Hardcoded spacing: `padding: '16px'`, `margin: 12px`
- ❌ Hardcoded fonts: `fontSize: '14px'`, `fontWeight: 500`
- ❌ Form labels not using `var(--label-color)`

Required fixes:
- ✅ Colors: Use `var(--color-ocean-*)` or `var(--color-gray-*)`
- ✅ Spacing: Use `var(--space-*)` tokens
- ✅ Typography: Use `var(--text-*)` and `var(--font-*)`
- ✅ Labels: Always `var(--label-color)`

## 2. Architecture Compliance 🏗️

**Reference Documents:**
- `ENHANCED_MODULAR_ARCHITECTURE.md` (PRIMARY - Complete guide, 2,380 lines)
- `PROJECT_ARCHITECTURE.md` (Quick overview, 229 lines)
- `ARCHITECTURE_INDEX.md` (Deep dives)
- `.cursorrules` (Architecture rules)

Verify:
- ✅ Correct feature directory structure
- ✅ No cross-feature imports (only from `src/shared/`)
- ✅ No CSS files in feature folders
- ✅ Component exists in correct location
- ✅ Using shared UI components where possible

## 3. TypeScript Quality 📘

Check:
- ✅ No `any` types
- ✅ All props have interfaces defined
- ✅ Proper type imports: `import type { ... }`
- ✅ Exported types from `types/` directory
- ✅ Return types specified for functions

## 4. Accessibility ♿

Audit:
- ✅ Semantic HTML elements used
- ✅ ARIA labels present where needed
- ✅ Keyboard navigation support (Tab, Enter, Escape)
- ✅ Focus indicators visible
- ✅ Color contrast meets WCAG AA standards

## 5. Performance ⚡

Review:
- ✅ Unnecessary re-renders avoided
- ✅ `useMemo` / `useCallback` used appropriately
- ✅ Large lists virtualized if needed
- ✅ Lazy loading for heavy components
- ✅ No expensive operations in render

## 6. Code Quality ✨

Check:
- ✅ Component follows standard structure (hooks → handlers → render)
- ✅ Proper error handling
- ✅ Loading states implemented
- ✅ Consistent naming conventions
- ✅ No duplicate logic that should be extracted

---

## Report Format

For each section, provide:
1. **Status**: ✅ PASS or ❌ FAIL
2. **Issues Found**: Specific line numbers and code snippets
3. **Recommended Fixes**: Exact code changes with design tokens
4. **Priority**: 🔴 Critical, 🟡 Important, 🟢 Nice-to-have

**Provide actionable fixes, not just observations.**

