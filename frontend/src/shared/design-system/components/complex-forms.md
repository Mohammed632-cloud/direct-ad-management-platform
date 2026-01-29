# Complex Forms Design Patterns

**Component Names:** 📦 **FloatingLabelInput** • 📦 **FloatingLabelSelect** • 📦 **FloatingLabelTextarea**

Comprehensive design patterns for adaptive, responsive form layouts that maximize space utilization while maintaining excellent usability across all devices. **Use for field-heavy forms like advanced filtering pages where space is at a premium.**

## When to Use Complex Forms

### ✅ **MUST Use Complex Forms For:**
- **Advanced filtering pages** - Multiple filter criteria with space constraints
- **Multi-step wizards** - Progressive disclosure with many fields per step
- **Compact dashboards** - Space-constrained interfaces with many controls
- **Forms with 10+ fields** - When space efficiency is critical
- **Data entry forms** - High-density information capture

### ❌ **MUST NOT Use Complex Forms For:**
- **Simple to medium forms** - 9 or fewer fields with ample space
- **Single-purpose forms** - Login, search, contact forms
- **Wide layouts** - Full-page forms with generous spacing
- **User-facing forms** - Customer-facing interfaces prioritizing clarity

## 🚨 UPDATED SPACING STANDARDS

**As of latest update, all complex forms now use Advanced Filter spacing by default:**

- **Field spacing**: `gap-3` (12px) - matches advanced filter page
- **Section spacing**: `space-y-4` (16px) - tighter for information density
- **Adaptive field layout**: Flex-wrap with semantic min-widths (standard)
- **Legacy spacing**: Available via `form-section--standard` class when needed

This provides better information density while maintaining readability and follows the established patterns from our advanced filtering interfaces.

## Design Principles

### Adaptive Layout Philosophy
- **Maximize horizontal space utilization** without wasting room
- **Autoflow fields into new rows** when needed (no media queries required)
- **Keep fields readable** via semantic min-widths based on content needs
- **Adapt gracefully** from desktop to mobile
- **Minimize scrolling** in long forms while maintaining usability

### Semantic Sizing
- **Content-based widths**: Field sizes reflect expected content length
- **Logical relationships**: Related fields stay together when possible
- **Fillable fields**: Long content fields absorb leftover space
- **Compact fields**: Short fields take minimal space

## Required Components for Complex Forms

### **MUST Use FloatingLabel Components**
```tsx
import { FloatingLabelInput } from '@/shared/components/ui/FloatingLabelInput'
import { FloatingLabelSelect } from '@/shared/components/ui/FloatingLabelSelect'
import { SimpleMultiSelect } from '@/shared/components/ui/SimpleMultiSelect'
import { FloatingLabelTextarea } from '@/shared/components/ui/FloatingLabelTextarea'
```

### **Standard Complex Form Pattern**
```tsx
const AdvancedFilterForm = () => {
  return (
    <form className="space-y-4">
      {/* Basic Filters Section - Advanced Filter Spacing */}
      <div className="flex flex-wrap gap-3 items-start">
        <div className="flex-1 min-w-0" style={{ minWidth: '20rem' }}>
          <FloatingLabelInput
            label="Product Name"
            value={productName}
            onChange={setProductName}
            placeholder="Enter product name..."
          />
        </div>
        <div className="flex-none" style={{ minWidth: '10rem' }}>
          <FloatingLabelSelect
            label="Category"
            value={category}
            onChange={setCategory}
            options={categoryOptions}
          />
        </div>
        <div className="flex-none" style={{ minWidth: '8rem' }}>
          <FloatingLabelInput
            label="Product Code"
            value={productCode}
            onChange={setProductCode}
            placeholder="ABC123"
          />
        </div>
      </div>

      {/* Advanced Filters Section */}
      <div className="flex flex-wrap gap-3 items-start">
        <div className="flex-1" style={{ minWidth: '14rem' }}>
          <SimpleMultiSelect
            label="Tags"
            value={selectedTags}
            onChange={setSelectedTags}
            options={tagOptions}
          />
        </div>
        <div className="flex-none" style={{ minWidth: '10rem' }}>
          <FloatingLabelSelect
            label="Status"
            value={status}
            onChange={setStatus}
            options={statusOptions}
          />
        </div>
      </div>
    </form>
  )
}
```

## Core Layout Pattern (Default)

### Container Setup - Advanced Filter Spacing (Default)
```css
.form-section {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem; /* 12px - matches advanced filter gap-3 spacing */
  align-items: flex-start; /* consistent baseline */
}
```

**Note**: This uses the advanced filter spacing pattern as the default for all complex forms. This tighter spacing (12px vertical, 8px horizontal) is optimal for forms with many fields and maximizes space utilization.

### Field Wrapper (Default)
```css
.field-wrapper {
  flex: 1 1 auto;
  min-width: var(--field-min-width);
  max-width: 100%; /* prevent overflow */
}
```

### Fillable Fields
```css
.field-wrapper--fillable {
  flex-grow: 2; /* absorb more space */
}
```

### Compact Fields
```css
.field-wrapper--compact {
  flex-grow: 0.5; /* take less space */
}
```

## Semantic Min-Width Guidelines

### Content-Based Sizing
Pick min-widths based on expected content length and readability:

#### Long Content Fields (Fillable)
- **Product Name/Company**: `min-width: 20rem` (fillable)
- **Description/Notes/URL**: `min-width: 20-24rem` (fillable)
- **Email**: `min-width: 16-20rem` (grows)

#### Standard Fields
- **Phone**: `min-width: 12-14rem`
- **Tags/Multi-Select**: `min-width: 14-16rem` (may grow)
- **Date/Currency/Amount**: `min-width: 10-12rem`
- **Category/Status/Stage**: `min-width: 10-12rem`

#### Compact Fields
- **Phone Extension**: `min-width: 6-8rem`
- **Zip/Postal Code**: `min-width: 8-10rem`
- **Numeric IDs**: `min-width: 8rem`

### Design Token Implementation (Advanced Filter Spacing Default)
```css
:root {
  /* Form field min-widths - Adaptive Strategy (Default) */
  --field-name: 20rem;           /* fillable */
  --field-description: 24rem;    /* fillable */
  --field-email: 16rem;          /* grows */
  --field-phone: 12rem;
  --field-category: 10rem;
  --field-date: 10rem;
  --field-zip: 8rem;             /* compact */
  --field-extension: 6rem;       /* compact */
  
  /* Form spacing - Advanced Filter Pattern (Default) */
  --form-field-gap-x: 0.75rem;  /* 12px horizontal - matches advanced filters gap-3 */
  --form-field-gap-y: 0.75rem;  /* 12px vertical - matches advanced filters gap-3 */
  --form-section-gap: 1rem;     /* 16px between sections - tighter for information density */
  
  /* Legacy spacing tokens (for special cases) */
  --form-field-gap-x-standard: 1rem;     /* 16px horizontal - original spacing */
  --form-field-gap-y-standard: 1rem;     /* 16px vertical - original spacing */
  --form-section-gap-standard: 1.5rem;   /* 24px between sections - original spacing */
}
```

## Implementation Strategy (Default: Adaptive Fields + Advanced Spacing)

### Section-Based Organization with Adaptive Field Strategy (Default)
Apply adaptive fields **within logical sections** rather than entire forms. This is now the **default approach** for all complex forms with multiple fields:

```tsx
const ComplexProductForm = () => {
  return (
    <form className="space-y-4">
      {/* Basic Info Section - Advanced Filter Spacing */}
      <div className="flex flex-wrap gap-3 items-start">
        <div className="flex-1 min-w-0" style={{ minWidth: '20rem' }}>
          <FloatingLabelInput
            label="Product Name"
            value={productName}
            onChange={setProductName}
            placeholder="Enter product name..."
          />
        </div>
        <div className="flex-none" style={{ minWidth: '10rem' }}>
          <FloatingLabelSelect
            label="Category"
            value={category}
            onChange={setCategory}
            options={categoryOptions}
          />
        </div>
        <div className="flex-none" style={{ minWidth: '8rem' }}>
          <FloatingLabelInput
            label="Product Code"
            value={productCode}
            onChange={setProductCode}
            placeholder="ABC123"
          />
        </div>
      </div>

      {/* Content Details Section */}
      <div className="flex flex-wrap gap-3 items-start">
        <div className="flex-1" style={{ minWidth: '24rem' }}>
          <FloatingLabelTextarea
            label="Description"
            value={description}
            onChange={setDescription}
            placeholder="Product description..."
          />
        </div>
        <div className="flex-none" style={{ minWidth: '14rem' }}>
          <SimpleMultiSelect
            label="Tags"
            value={selectedTags}
            onChange={setSelectedTags}
            options={tagOptions}
          />
        </div>
      </div>

      {/* Specifications Section - Compact fields */}
      <div className="flex flex-wrap gap-3 items-start">
        <div className="flex-none" style={{ minWidth: '8rem' }}>
          <FloatingLabelInput
            label="Circulation"
            type="number"
            value={circulation}
            onChange={setCirculation}
            placeholder="50000"
          />
        </div>
        <div className="flex-none" style={{ minWidth: '8rem' }}>
          <FloatingLabelInput
            label="NEP"
            type="number"
            value={nep}
            onChange={setNep}
            placeholder="25"
          />
        </div>
        <div className="flex-none" style={{ minWidth: '10rem' }}>
          <FloatingLabelSelect
            label="Schedule"
            value={schedule}
            onChange={setSchedule}
            options={scheduleOptions}
          />
        </div>
      </div>
    </form>
  )
}
```

## Best Practices for Complex Forms

### Do's ✅
- Use `gap-3` (12px) spacing for standard complex forms (matches advanced filters)
- Use semantic min-widths based on content needs
- Mark long inputs as fillable to absorb extra space
- Apply adaptive flex layout within logical form sections
- Size by content requirements (email > phone > zip)
- Test across all device sizes
- Keep related fields together when possible
- Use `space-y-4` (16px) between form sections for better information density
- **ALWAYS use FloatingLabel components** for space efficiency

### Don'ts ❌
- Force rigid equal-column grids that ignore content needs
- Use old `gap-4` spacing unless specifically needed (use `form-section--standard`)
- Apply to entire long forms (use sections instead)
- Overuse fixed widths that break on smaller screens
- Rely entirely on media queries for form layout
- Make min-widths so small that labels wrap awkwardly
- Ignore field relationships and logical groupings
- Use excessive spacing that wastes screen real estate
- **NEVER use standard form components** in complex forms (breaks space efficiency)

---

**REMEMBER**: Complex forms are for space-constrained, field-heavy interfaces. Use FloatingLabel components exclusively for maximum space efficiency and information density.