# Floating Labels Implementation Guide

This guide defines when and how to implement floating labels in the Magazine Manager Kiro application, ensuring consistent and appropriate usage across all components.

## 🎯 Core Principle

**Use floating labels where they enhance user experience through space efficiency and visual clarity, while maintaining familiar patterns where users expect them.**

## ✅ **RECOMMENDED: Use Floating Labels**

### 1. **Modal Forms** (Priority: HIGH)
- **Why**: Space efficiency is critical in modals
- **Height**: 36px (compact)
- **Components**: `FloatingLabelInput`, `FloatingLabelSelect`, `FloatingLabelTextarea`
- **Examples**: Product creation, bulk update dialogs, settings modals

```tsx
// ✅ GOOD - Modal form
<FloatingLabelInput
  label="Product Name"
  value={name}
  onChange={setName}
  modal // 36px height
/>
```

### 2. **Complex Multi-Field Forms** (Priority: HIGH)
- **Why**: Reduces visual clutter, maintains context during validation
- **Height**: 40px (regular)
- **Use Cases**: Product forms, user profiles, detailed settings
- **Benefit**: Labels remain visible during error states

```tsx
// ✅ GOOD - Complex form with many fields
<div className="grid grid-cols-2 gap-4">
  <FloatingLabelInput label="First Name" value={firstName} onChange={setFirstName} />
  <FloatingLabelInput label="Last Name" value={lastName} onChange={setLastName} />
  <FloatingLabelInput label="Email Address" value={email} onChange={setEmail} />
  <FloatingLabelSelect label="Department" value={dept} onChange={setDept} options={deptOptions} />
</div>
```

### 3. **Search Interfaces** (Priority: MEDIUM)
- **Why**: Clean, modern appearance with space efficiency
- **Component**: `FloatingLabelSearchInput`
- **Use Cases**: Global search, filtered search, data exploration

```tsx
// ✅ GOOD - Search with floating label
<FloatingLabelSearchInput
  label="Search Products"
  value={searchTerm}
  onChange={setSearchTerm}
  onSearch={handleSearch}
/>
```

### 4. **Data Entry Forms** (Priority: MEDIUM)
- **Why**: Professional appearance, efficient use of vertical space
- **Use Cases**: Content creation, data import forms, configuration panels
- **Height**: 40px (regular pages)

### 5. **Filter Panels** (Priority: MEDIUM)
- **Why**: Consistent with search interfaces, space-efficient
- **Components**: `FloatingLabelSelect`, `FloatingLabelMultiSelect`
- **Use Cases**: Advanced filtering, report configuration

```tsx
// ✅ GOOD - Filter panel
<FloatingLabelSelect
  label="Category Filter"
  value={categoryFilter}
  onChange={setCategoryFilter}
  options={categories}
  clearable
/>
```

## ❌ **NOT RECOMMENDED: Use Traditional Labels**

### 1. **Authentication Forms** (Priority: HIGH)
- **Why**: Users expect familiar login patterns
- **Use Cases**: Login, registration, password reset
- **Alternative**: Traditional labels with placeholders

```tsx
// ❌ AVOID - Login form
<FloatingLabelInput label="Username" />

// ✅ BETTER - Traditional login
<div>
  <label className="block text-sm font-medium mb-1">Username</label>
  <input className="w-full px-3 py-2 border rounded" placeholder="Enter username" />
</div>
```

### 2. **Simple Forms (1-2 fields)** (Priority: MEDIUM)
- **Why**: Floating labels add unnecessary complexity
- **Use Cases**: Newsletter signup, quick feedback forms
- **Alternative**: Clear labels with descriptive placeholders

```tsx
// ❌ AVOID - Simple newsletter signup
<FloatingLabelInput label="Email Address" />

// ✅ BETTER - Simple and clear
<div>
  <label className="block text-sm font-medium mb-1">Email Address</label>
  <input placeholder="your@email.com" />
</div>
```

### 3. **Quick Action Forms** (Priority: MEDIUM)
- **Why**: Speed and familiarity are more important than aesthetics
- **Use Cases**: Quick add buttons, inline editing, comment forms
- **Alternative**: Placeholder text or minimal labels

### 4. **Dense Data Tables** (Priority: LOW)
- **Why**: Inline editing should be minimal and fast
- **Use Cases**: Spreadsheet-like interfaces, bulk data editing
- **Alternative**: Direct input with clear placeholders

### 5. **Mobile-First Simple Interactions** (Priority: LOW)
- **Why**: Touch targets and clarity are more important
- **Use Cases**: Mobile-optimized quick forms
- **Alternative**: Large, clear traditional inputs

## 🔧 **Implementation Standards**

### Height Standards
```css
/* Regular page forms */
.floating-label-regular {
  height: 40px; /* Use modal={false} or omit modal prop */
}

/* Modal forms */
.floating-label-modal {
  height: 36px; /* Use modal={true} */
}
```

### Text Positioning Standards
```css
/* Proper text centering - CRITICAL for visual consistency */
.floating-label-inactive {
  /* When label is inside the field */
  padding: 10px 12px; /* py-2.5 for regular, py-2 for modal */
}

.floating-label-active {
  /* When label is floating above - MUST use symmetric padding */
  padding-top: 12px;    /* pt-3 for regular size (40px) */
  padding-bottom: 12px; /* pb-3 for regular size (40px) */
  
  /* For modal size (36px) */
  padding-top: 10px;    /* pt-2.5 for modal size */
  padding-bottom: 10px; /* pb-2.5 for modal size */
}

/* ❌ INCORRECT - Unbalanced padding causes misalignment */
.floating-label-wrong {
  padding-top: 20px;    /* pt-5 - TOO MUCH, pushes text down */
  padding-bottom: 4px;  /* pb-1 - TOO LITTLE, creates imbalance */
}
```

### Color Standards
```css
/* Floating label colors */
.floating-label {
  --label-default: theme(colors.gray.500);
  --label-focused: theme(colors.ocean.600);  /* Ocean blue when floating */
  --label-error: theme(colors.red.500);
}
```

### Animation Standards
```css
/* Smooth transitions */
.floating-label-transition {
  transition: all 150ms ease-in-out;
}
```

## 📋 **Component Selection Guide**

| Use Case | Component | Height | Modal Prop |
|----------|-----------|---------|------------|
| Modal forms | `FloatingLabelInput` | 36px | `modal={true}` |
| Page forms | `FloatingLabelInput` | 40px | `modal={false}` |
| Dropdowns | `FloatingLabelSelect` | 36px/40px | Based on context |
| Multi-select | `FloatingLabelMultiSelect` | 36px/40px | Based on context |
| Text areas | `FloatingLabelTextarea` | Auto | Based on context |
| Validated inputs | `FloatingLabelValidatedInput` | 36px/40px | Based on context |
| Search | `FloatingLabelSearchInput` | 40px | Always false |

## 🧪 **Testing Checklist**

Before implementing floating labels, verify:

- [ ] **Space Efficiency**: Does it save meaningful vertical space?
- [ ] **User Familiarity**: Will users understand the interaction?
- [ ] **Accessibility**: Are labels properly associated and announced?
- [ ] **Mobile Experience**: Do touch targets remain adequate?
- [ ] **Error States**: Do labels remain visible during validation?
- [ ] **Animation Performance**: Are transitions smooth on all devices?
- [ ] **Text Positioning**: Is text vertically centered in both active and inactive states?
- [ ] **Cross-Component Consistency**: Do all floating label components align properly?
- [ ] **Zoom Level Compatibility**: Does positioning remain consistent at 50%-200% zoom?
- [ ] **Responsive Behavior**: Does text centering work across all screen sizes?

## 🚀 **Migration Strategy**

### Phase 1: High-Impact Areas
1. **Modal dialogs** - Immediate space savings
2. **Complex forms** - Better user experience
3. **Search interfaces** - Modern, clean appearance

### Phase 2: Medium-Impact Areas
1. **Filter panels** - Consistency with search
2. **Data entry forms** - Professional appearance
3. **Configuration panels** - Space efficiency

### Phase 3: Evaluation
1. **Test user feedback** on implemented areas
2. **Measure usability metrics** (completion rates, error rates)
3. **Decide on remaining areas** based on data

## 📖 **Examples and Patterns**

### Modal Form Pattern
```tsx
// Product creation modal
<div className="space-y-4">
  <FloatingLabelInput
    label="Product Name"
    value={product.name}
    onChange={(value) => updateProduct('name', value)}
    modal
    required
  />
  <FloatingLabelSelect
    label="Category"
    value={product.category}
    onChange={(value) => updateProduct('category', value)}
    options={categories}
    modal
    searchable
  />
</div>
```

### Page Form Pattern
```tsx
// User profile page
<form className="max-w-2xl space-y-6">
  <div className="grid grid-cols-2 gap-4">
    <FloatingLabelInput
      label="First Name"
      value={user.firstName}
      onChange={(value) => updateUser('firstName', value)}
    />
    <FloatingLabelInput
      label="Last Name"
      value={user.lastName}
      onChange={(value) => updateUser('lastName', value)}
    />
  </div>
  <FloatingLabelTextarea
    label="Bio"
    value={user.bio}
    onChange={(value) => updateUser('bio', value)}
    rows={4}
  />
</form>
```

### Search Pattern
```tsx
// Global search
<FloatingLabelSearchInput
  label="Search Everything"
  value={searchQuery}
  onChange={setSearchQuery}
  onSearch={performSearch}
  placeholder="Products, customers, orders..."
  debounceMs={300}
/>
```

## 🎨 **Design Tokens Reference**

```css
/* Import required tokens */
@import 'src/shared/design-system/tokens/index.css';

/* Key tokens for floating labels */
:root {
  --form-field-height-regular: 40px;
  --form-field-height-modal: 36px;
  --label-color-default: var(--color-gray-500);
  --label-color-focused: var(--color-ocean-600);
  --label-color-error: var(--color-red-500);
  --transition-duration: 150ms;
}
```

## 🔍 **Accessibility Requirements**

- **ARIA Labels**: All floating labels must have proper `aria-label` or `aria-labelledby`
- **Screen Readers**: Labels must be announced correctly in all states
- **Keyboard Navigation**: Tab order must be logical and predictable
- **High Contrast**: Labels must meet WCAG contrast requirements
- **Focus Indicators**: Clear focus states for keyboard users

## 🔧 **Text Positioning Fix (December 2024)**

### Issue Resolved
Fixed text positioning issue in floating label components where selected text appeared misaligned when the label was in the floating (active) state.

### Root Cause
Unbalanced padding in active state (`pt-4 pb-1` and `pt-5 pb-1`) pushed text down instead of centering it properly.

### Solution Applied
```tsx
// ✅ FIXED - Symmetric padding for proper centering
isFloating
  ? (modal ? "pt-2.5 pb-2.5" : "pt-3 pb-3") // Symmetric padding
  : (modal ? "py-2" : "py-2.5") // Unchanged inactive state

// ❌ PREVIOUS - Unbalanced padding caused misalignment  
isFloating
  ? (modal ? "pt-4 pb-1" : "pt-5 pb-1") // Unbalanced - WRONG
  : (modal ? "py-2" : "py-2.5")
```

### Components Updated
- `FloatingLabelSelect` - Fixed dropdown text positioning
- `FloatingLabelMultiSelect` - Fixed multi-select text positioning  
- `FloatingLabelInput` - Fixed input text positioning

### Visual Testing
Use the test components to verify proper text centering:
- `FloatingLabelSelectPositionTest.tsx` - Basic positioning tests
- `FloatingLabelResponsiveTest.tsx` - Responsive and edge case tests
- `FloatingLabelPositioning.visual.test.tsx` - Automated visual regression tests

### Validation Checklist
- [x] Text vertically centered in both modal (36px) and regular (40px) sizes
- [x] Consistent alignment across Input, Select, and MultiSelect components
- [x] Proper positioning maintained in error states
- [x] Responsive behavior across different screen sizes and zoom levels
- [x] Cross-browser compatibility verified

## 📚 **Related Documentation**

- [Form Components Guide](./forms.md) - General form patterns and layouts
- [Design Tokens](../tokens/index.css) - Available design tokens
- [Accessibility Guidelines](../guides/accessibility.md) - Accessibility requirements
- [Testing Guide](../guides/testing.md) - Component testing patterns

---

**Last Updated**: December 2024 (Text Positioning Fix Applied)  
**Next Review**: March 2025  
**Owner**: Design System Team