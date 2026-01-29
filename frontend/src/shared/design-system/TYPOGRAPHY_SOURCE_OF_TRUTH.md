# Typography Source of Truth

## 🎯 SINGLE SOURCE OF TRUTH FOR ALL TEXT STYLING

This document defines the ONLY approved text styles for the entire application. No component should use arbitrary Tailwind classes or custom font styling.

## 📏 MASTER TYPOGRAPHY HIERARCHY

### 1. **Table Text Styles** (ENFORCED)
```css
/* Table Headers */
.table-header-text {
  font-size: var(--table-header-size);      /* 14px */
  font-weight: var(--table-header-weight);  /* 500 - medium */
  color: var(--text-secondary);             /* gray-700 */
}

/* Table Primary Data (Names, Titles) */
.table-primary-text {
  font-size: var(--table-cell-size);        /* 14px */
  font-weight: var(--font-semibold);        /* 600 */
  color: var(--color-ocean-800);            /* Ocean blue - brand color */
}

/* Table Secondary Data (Descriptions) */
.table-secondary-text {
  font-size: var(--text-helper);            /* 12px */
  font-weight: var(--font-normal);          /* 400 */
  color: var(--text-secondary);             /* gray-600 */
}

/* Table Regular Data (SKU, Price, etc.) */
.table-data-text {
  font-size: var(--table-cell-size);        /* 14px */
  font-weight: var(--table-cell-weight);    /* 400 - normal */
  color: var(--text-secondary);             /* gray-700 */
}
```

### 2. **Form Text Styles** (ENFORCED)
```css
/* Form Labels - ALL MUST USE OCEAN BLUE */
.form-label {
  font-size: var(--label-text-size);        /* 14px */
  font-weight: var(--label-font-weight);    /* 500 - medium */
  color: var(--label-color);                /* Ocean blue 600 - REQUIRED */
}

/* Form Input Text */
.form-input-text {
  font-size: var(--input-text-size);        /* 14px */
  font-weight: var(--font-normal);          /* 400 */
  color: var(--text-primary);               /* gray-900 */
}

/* Form Helper Text */
.form-helper-text {
  font-size: var(--helper-text-size);       /* 12px */
  font-weight: var(--font-normal);          /* 400 */
  color: var(--text-tertiary);              /* gray-500 */
}
```

### 3. **UI Text Styles** (ENFORCED)
```css
/* Page Headings */
.page-heading {
  font-size: var(--text-heading-lg);        /* 20px */
  font-weight: var(--font-semibold);        /* 600 */
  color: var(--text-primary);               /* gray-900 */
}

/* Section Headings */
.section-heading {
  font-size: var(--text-heading-md);        /* 18px */
  font-weight: var(--font-semibold);        /* 600 */
  color: var(--text-primary);               /* gray-900 */
}

/* Body Text */
.body-text {
  font-size: var(--text-body-base);         /* 16px */
  font-weight: var(--font-normal);          /* 400 */
  color: var(--text-secondary);             /* gray-700 */
}

/* UI Text (Standard) */
.ui-text {
  font-size: var(--text-ui-base);           /* 14px */
  font-weight: var(--font-normal);          /* 400 */
  color: var(--text-primary);               /* gray-900 */
}
```

## 🚫 FORBIDDEN PATTERNS

### ❌ NO ARBITRARY TAILWIND CLASSES
```tsx
❌ <span className="text-sm text-gray-700">
❌ <div className="font-medium text-gray-900">
❌ <h2 className="text-xl font-semibold">
```

### ❌ NO INLINE STYLES
```tsx
❌ <span style={{ fontSize: '14px', color: '#374151' }}>
```

### ❌ NO CUSTOM CSS CLASSES
```tsx
❌ <div className="my-custom-text-style">
```

## ✅ APPROVED PATTERNS

### ✅ USE SEMANTIC CSS CLASSES
```tsx
✅ <span className="table-data-text">
✅ <div className="table-primary-text">
✅ <h2 className="section-heading">
✅ <label className="form-label">
```

### ✅ USE DESIGN TOKEN CLASSES
```tsx
✅ <span className="text-ui-base">
✅ <div className="text-label">
✅ <h2 className="text-heading-md">
```

## 📋 COMPONENT-SPECIFIC RULES

### Tables (EnhancedDataTable)
```tsx
// Primary data (names, titles)
<span className="table-primary-text">{product.name}</span>

// Secondary data (descriptions)
<div className="table-secondary-text">{product.description}</div>

// Regular data (SKU, price, etc.)
<span className="table-data-text">{product.sku}</span>

// Headers
<th className="table-header-text">Product Name</th>
```

### Forms
```tsx
// Labels - MUST use ocean blue
<label className="form-label">Product Name</label>

// Input text
<input className="form-input-text" />

// Helper text
<span className="form-helper-text">Enter the product name</span>
```

### Buttons
```tsx
// Button text uses design tokens automatically
<Button>Save Product</Button> // Uses --button-text-md and --button-font-weight
```

### Headings
```tsx
// Page titles
<h1 className="page-heading">Products</h1>

// Section titles
<h2 className="section-heading">Product Details</h2>

// Subsection titles
<h3 className="text-heading-sm">Specifications</h3>
```

## 🎨 MASTER CSS CLASSES

Add these to your main CSS file to enforce the typography system:

```css
/* === MASTER TYPOGRAPHY CLASSES === */
/* Import design tokens first */
@import './tokens/typography.css';

/* Table Typography */
.table-header-text {
  font-size: var(--table-header-size);
  font-weight: var(--table-header-weight);
  color: var(--text-secondary);
  line-height: var(--leading-normal);
}

.table-primary-text {
  font-size: var(--table-cell-size);
  font-weight: var(--font-semibold);
  color: var(--color-ocean-800);
  line-height: var(--leading-normal);
}

.table-secondary-text {
  font-size: var(--text-helper);
  font-weight: var(--font-normal);
  color: var(--text-secondary);
  line-height: var(--leading-normal);
}

.table-data-text {
  font-size: var(--table-cell-size);
  font-weight: var(--table-cell-weight);
  color: var(--text-secondary);
  line-height: var(--leading-normal);
}

/* Form Typography */
.form-label {
  font-size: var(--label-text-size);
  font-weight: var(--label-font-weight);
  color: var(--label-color); /* Ocean blue 600 - REQUIRED */
  line-height: var(--leading-normal);
}

.form-input-text {
  font-size: var(--input-text-size);
  font-weight: var(--font-normal);
  color: var(--text-primary);
  line-height: var(--leading-normal);
}

.form-helper-text {
  font-size: var(--helper-text-size);
  font-weight: var(--font-normal);
  color: var(--text-tertiary);
  line-height: var(--leading-normal);
}

/* UI Typography */
.page-heading {
  font-size: var(--text-heading-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  line-height: var(--leading-tight);
}

.section-heading {
  font-size: var(--text-heading-md);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  line-height: var(--leading-tight);
}

.body-text {
  font-size: var(--text-body-base);
  font-weight: var(--font-normal);
  color: var(--text-secondary);
  line-height: var(--leading-normal);
}

.ui-text {
  font-size: var(--text-ui-base);
  font-weight: var(--font-normal);
  color: var(--text-primary);
  line-height: var(--leading-normal);
}
```

## 🔧 IMPLEMENTATION CHECKLIST

### For Tables:
- [ ] Headers use `table-header-text`
- [ ] Primary data (names) use `table-primary-text` 
- [ ] Descriptions use `table-secondary-text`
- [ ] Regular data uses `table-data-text`
- [ ] NO arbitrary Tailwind classes

### For Forms:
- [ ] ALL labels use `form-label` (ocean blue)
- [ ] Input text uses `form-input-text`
- [ ] Helper text uses `form-helper-text`
- [ ] NO custom label colors

### For UI:
- [ ] Page titles use `page-heading`
- [ ] Section titles use `section-heading`
- [ ] Body text uses `body-text`
- [ ] Standard UI text uses `ui-text`

## 🚨 ENFORCEMENT

### ESLint Rule (Add to .eslintrc.js):
```javascript
rules: {
  'no-restricted-syntax': [
    'error',
    {
      selector: 'JSXAttribute[name.name="className"][value.value*="text-sm"], JSXAttribute[name.name="className"][value.value*="text-gray"], JSXAttribute[name.name="className"][value.value*="font-medium"]',
      message: 'Use semantic typography classes instead of arbitrary Tailwind. See TYPOGRAPHY_SOURCE_OF_TRUTH.md'
    }
  ]
}
```

### Pre-commit Hook:
```bash
# Add to scripts/prevent-css-conflicts.js
# Check for forbidden typography patterns
```

## 📊 MIGRATION STRATEGY

### Phase 1: Update EnhancedDataTable
1. Replace all Tailwind text classes with semantic classes
2. Ensure consistent font styling across all tables

### Phase 2: Update Form Components
1. Enforce ocean blue labels in all form components
2. Standardize input and helper text styling

### Phase 3: Update UI Components
1. Replace heading classes with semantic alternatives
2. Standardize body text and UI text

## 🎯 SUCCESS METRICS

### Typography is consistent when:
- [ ] All tables use identical font styling
- [ ] All labels are ocean blue (no exceptions)
- [ ] No arbitrary Tailwind text classes in components
- [ ] Design tokens are the source of all font decisions
- [ ] Components use semantic CSS classes

---

**REMEMBER: This is the ONLY source of truth for typography. Any deviation creates inconsistency and conflicts.**