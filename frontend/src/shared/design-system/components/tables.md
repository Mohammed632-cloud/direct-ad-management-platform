# Table Styling Standards

**Component Name:** 📦 **EnhancedDataTable**

This document defines the standardized table styling for all data tables across the Magazine Manager application, based on the products table implementation. All tables must follow these exact specifications for consistency.

## 🎯 Core Principles

1. **Products Table as Standard**: The products table implementation is our design reference
2. **Consistency**: All tables must have identical row heights, font sizes, and spacing
3. **Readability**: Optimal contrast and typography for data scanning
4. **Accessibility**: Proper ARIA labels, keyboard navigation, and screen reader support
5. **Performance**: Efficient rendering for large datasets
6. **Responsive**: Graceful degradation on smaller screens

## 📊 Row Density Guidelines

### When to Use Compact Density (`rowDensity="compact"` - Default)
- **Standard data tables** like the products table
- **Large datasets** with many rows that need to fit on screen
- **Dashboard tables** where space is at a premium
- **Admin interfaces** where users need to scan many items quickly
- **Data-heavy tables** with simple content (IDs, numbers, short text)

### When to Use Normal Density (`rowDensity="normal"`)
- **Tables with mixed content** (text, badges, multiple actions)
- **User-facing interfaces** where extra readability is needed
- **Tables with complex cell content**

### When to Use Comfortable Density (`rowDensity="comfortable"`)
- **Accessibility requirements** for users with visual impairments
- **Touch interfaces** where larger touch targets are needed
- **Tables with tall content** (multi-line text, large badges)
- **Elderly or low-vision user interfaces**

## 📏 Standard Dimensions (Based on Products Table)

### Row Density Options
```css
/* Row density variants - choose based on data density needs */
--row-height-compact: 32px; /* h-8 - standard (products table) */
--row-height-normal: 48px; /* h-12 - for spacious layouts */
--row-height-comfortable: 64px; /* h-16 - for accessibility/readability */
```

### Action Button Standards
```css
/* Action buttons - MUST be consistent across all tables */
--action-button-size: 36px; /* h-9 w-9 */
--action-button-padding: 0; /* p-0 */
--action-button-icon-size: 16px; /* h-4 w-4 */
--action-button-transition: all 200ms ease-in-out;
```

### Column Width Standards
```css
/* Action columns - fixed width */
--action-column-width: 50px;
--action-column-min-width: 50px;

/* Data columns - flexible widths based on content */
--name-column-width: 200px;
--name-column-min-width: 180px;
--details-column-width: 250px;
--details-column-min-width: 200px;
--type-column-width: 120px;
--type-column-min-width: 100px;
--category-column-width: 120px;
--category-column-min-width: 100px;
--sku-column-width: 150px;
--sku-column-min-width: 100px;
--price-column-width: 120px;
--price-column-min-width: 80px;
--status-column-width: 120px;
--status-column-min-width: 100px;
```

### Typography Standards
```css
/* Primary text (names, titles) - Products table standard */
--table-primary-text-size: 0.875rem; /* text-sm - 14px */
--table-primary-text-weight: 600; /* font-semibold */
--table-primary-text-color: rgb(7, 89, 133); /* text-ocean-800 */

/* Secondary text (descriptions, metadata) */
--table-secondary-text-size: 0.75rem; /* text-xs - 12px */
--table-secondary-text-weight: 400; /* font-normal */
--table-secondary-text-color: rgb(75, 85, 99); /* text-gray-600 */

/* Regular data text */
--table-data-text-size: 0.875rem; /* text-sm - 14px */
--table-data-text-weight: 400; /* font-normal */
--table-data-text-color: rgb(55, 65, 81); /* text-gray-700 */

/* Muted text (placeholders, empty states) */
--table-muted-text-color: rgb(156, 163, 175); /* text-gray-400 */
```

### Badge/Status Standards

All table badges follow the standard format: `inline-flex px-2 py-1 text-xs font-medium rounded-full` with consistent color patterns.

#### Standard Badge Colors (Approved)

**Status Colors:**
- **Active/Success**: `bg-green-100 text-green-800`
- **Inactive/Error**: `bg-red-100 text-red-800`
- **Warning**: `bg-yellow-100 text-yellow-800`
- **Info**: `bg-blue-100 text-blue-800`
- **Default/Neutral**: `bg-gray-100 text-gray-800`

**Product Type Colors:**
- **Digital**: `bg-blue-100 text-blue-800`
- **Print**: `bg-green-100 text-green-800`
- **Service**: `bg-purple-100 text-purple-800`
- **Subscription**: `bg-orange-100 text-orange-800`
- **Event**: `bg-pink-100 text-pink-800`
- **Editorial**: `bg-indigo-100 text-indigo-800`

**Category Colors:**
- **Primary**: `bg-blue-100 text-blue-800`
- **Secondary**: `bg-gray-100 text-gray-800`
- **Purple**: `bg-purple-100 text-purple-800`
- **Pink**: `bg-pink-100 text-pink-800`
- **Indigo**: `bg-indigo-100 text-indigo-800`
- **Orange**: `bg-orange-100 text-orange-800`
- **Cyan**: `bg-cyan-100 text-cyan-800`

```css
/* Status badges - Products table pattern */
.table-status-badge {
  display: inline-flex;
  padding: 4px 8px; /* px-2 py-1 */
  font-size: 0.75rem; /* text-xs */
  font-weight: 500; /* font-medium */
  border-radius: 9999px; /* rounded-full */
}

/* Active status */
.table-status-active {
  background-color: rgb(220, 252, 231); /* bg-green-100 */
  color: rgb(22, 101, 52); /* text-green-800 */
}

/* Inactive status */
.table-status-inactive {
  background-color: rgb(254, 226, 226); /* bg-red-100 */
  color: rgb(153, 27, 27); /* text-red-800 */
}
```

## 🎨 Color Standards

### Background Colors
```css
/* Table background */
--table-bg: var(--color-white);

/* Header background */
--table-header-bg: var(--color-gray-50);

/* Row hover state */
--table-row-hover-bg: var(--color-gray-50);

/* Selected row background */
--table-row-selected-bg: var(--color-ocean-50);

/* Striped rows (optional) */
--table-row-striped-bg: var(--color-gray-25);
```

### Text Colors
```css
/* Primary text */
--table-text-primary: var(--color-gray-900);

/* Secondary text */
--table-text-secondary: var(--color-gray-600);

/* Muted text */
--table-text-muted: var(--color-gray-400);

/* Header text */
--table-header-text: var(--color-gray-700);

/* Link text */
--table-link-text: var(--color-ocean-600);
--table-link-hover-text: var(--color-ocean-700);
```

### Border Colors
```css
/* Table border */
--table-border: var(--color-gray-200);

/* Header border */
--table-header-border: var(--color-gray-200);

/* Row border */
--table-row-border: var(--color-gray-100);

/* Selected row border */
--table-row-selected-border: var(--color-ocean-200);
```

## 🏗️ Standard Table Structure

### Basic Table HTML
```html
<div class="table-container">
  <table class="data-table">
    <thead class="table-header">
      <tr class="table-header-row">
        <th class="table-header-cell">Column 1</th>
        <th class="table-header-cell">Column 2</th>
      </tr>
    </thead>
    <tbody class="table-body">
      <tr class="table-row">
        <td class="table-cell">Data 1</td>
        <td class="table-cell">Data 2</td>
      </tr>
    </tbody>
  </table>
</div>
```

### Standard CSS Classes
```css
/* Container */
.table-container {
  background: var(--table-bg);
  border: 1px solid var(--table-border);
  border-radius: 8px;
  overflow: hidden;
}

/* Table */
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--table-text-size);
}

/* Header */
.table-header {
  background-color: var(--table-header-bg);
}

.table-header-row {
  height: var(--table-header-height);
}

.table-header-cell {
  padding: var(--table-header-padding-y) var(--table-header-padding-x);
  text-align: left;
  font-weight: var(--table-header-weight);
  color: var(--table-header-text);
  border-bottom: 1px solid var(--table-header-border);
  font-size: var(--table-header-text-size);
  line-height: 1.2;
}

/* Body */
.table-body {
  background-color: var(--table-bg);
}

.table-row {
  height: var(--table-row-height);
  transition: background-color 150ms ease-in-out;
  border-bottom: 1px solid var(--table-row-border);
}

.table-row:hover {
  background-color: var(--table-row-hover-bg);
}

.table-row.selected {
  background-color: var(--table-row-selected-bg);
  border-color: var(--table-row-selected-border);
}

.table-cell {
  padding: var(--table-cell-padding-y) var(--table-cell-padding-x);
  vertical-align: middle;
  color: var(--table-text-primary);
  font-size: var(--table-text-size);
  line-height: 1.4;
}
```

## 🔧 Column Types & Styling (Products Table Standard)

### Action Columns
```typescript
// Edit button - Products table standard
{
  id: 'edit',
  header: '',
  accessor: () => null,
  sortable: false,
  resizable: false,
  width: 50,
  minWidth: 50,
  align: 'center',
  render: (_, row) => (
    <Tooltip content="Edit [Item]" theme="default">
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          e.stopPropagation()
          handleEdit(row)
        }}
        className="h-9 w-9 p-0 hover:bg-gray-100 transition-colors duration-200"
        title="Edit [Item]"
      >
        <Edit className="h-4 w-4" />
      </Button>
    </Tooltip>
  )
}

// Delete button - Products table standard
{
  id: 'delete',
  header: '',
  accessor: () => null,
  sortable: false,
  resizable: false,
  width: 50,
  minWidth: 50,
  align: 'center',
  render: (_, row) => (
    <Tooltip content="Delete [Item]" theme="default">
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          e.stopPropagation()
          handleDelete(row.id)
        }}
        className="h-9 w-9 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors duration-200"
        title="Delete [Item]"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </Tooltip>
  )
}
```

### Action Button CSS Classes
```css
/* Standard action button styling */
.table-action-button {
  height: 36px; /* h-9 */
  width: 36px; /* w-9 */
  padding: 0; /* p-0 */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 200ms ease-in-out;
}

/* Edit button hover */
.table-action-button--edit:hover {
  background-color: rgb(243, 244, 246); /* hover:bg-gray-100 */
}

/* Delete button styling */
.table-action-button--delete {
  color: rgb(220, 38, 38); /* text-red-600 */
}

.table-action-button--delete:hover {
  color: rgb(185, 28, 28); /* hover:text-red-700 */
  background-color: rgb(254, 242, 242); /* hover:bg-red-50 */
}
```

### Text Columns (Products Table Standard)
```typescript
// Primary text column (names, titles) - Products table pattern
{
  id: 'name',
  header: 'Product Name',
  accessor: 'name',
  sortable: true,
  resizable: true,
  minWidth: 150,
  width: 180,
  render: (value, row) => (
    <span className="font-semibold text-sm text-ocean-800 block truncate max-w-full" title={row.name}>
      {row.name}
    </span>
  )
}

// Description column (separate from name) - Products table pattern
{
  id: 'description',
  header: 'Description',
  accessor: 'description',
  sortable: false,
  resizable: true,
  minWidth: 180,
  width: 200,
  render: (value, row) => (
    <div className="text-xs text-gray-600">
      {row.description ? (
        <div className="truncate" title={row.description}>
          {row.description}
        </div>
      ) : (
        <span className="text-gray-400">No description</span>
      )}
    </div>
  )
}

// Regular data column - Products table pattern
{
  id: 'category',
  header: 'Category',
  accessor: 'category',
  sortable: true,
  resizable: true,
  minWidth: 100,
  width: 120,
  render: (value) => (
    <span className="text-sm text-gray-700">
      {value || '-'}
    </span>
  )
}
```

### Text Column CSS Classes
```css
/* Primary text (names, titles) - Products table standard */
.table-text-primary {
  font-weight: 600; /* font-semibold */
  font-size: 0.875rem; /* text-sm */
  color: rgb(7, 89, 133); /* text-ocean-800 */
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

/* Secondary text (descriptions) */
.table-text-secondary {
  font-size: 0.75rem; /* text-xs */
  color: rgb(75, 85, 99); /* text-gray-600 */
}

/* Regular data text */
.table-text-data {
  font-size: 0.875rem; /* text-sm */
  color: rgb(55, 65, 81); /* text-gray-700 */
}

/* Muted text (empty states) */
.table-text-muted {
  color: rgb(156, 163, 175); /* text-gray-400 */
}

/* Truncation utility */
.table-text-truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

### Badge/Status Columns (Products Table Standard)
```typescript
// Status column - Products table pattern
{
  id: 'isActive',
  header: 'Status',
  accessor: 'isActive',
  sortable: true,
  resizable: true,
  minWidth: 100,
  width: 120,
  align: 'center',
  render: (value) => (
    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
      value 
        ? 'bg-green-100 text-green-800' 
        : 'bg-red-100 text-red-800'
    }`}>
      {value ? 'Active' : 'Inactive'}
    </span>
  )
}

// Type badge column - Products table pattern
{
  id: 'type',
  header: 'Type',
  accessor: 'type',
  sortable: true,
  resizable: true,
  minWidth: 100,
  width: 120,
  align: 'center',
  render: (value, row) => (
    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(row.type)}`}>
      {formatType(row.type)}
    </span>
  )
}
```

### Badge Implementation Examples

#### Standard Status Badge Helper
```typescript
const getStatusColor = (status: string): string => {
  const colors = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-red-100 text-red-800',
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800'
  }
  return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
}
```

#### Product Type Badge Helper
```typescript
const getProductTypeColor = (type: string): string => {
  const colors = {
    digital: 'bg-blue-100 text-blue-800',
    print: 'bg-green-100 text-green-800',
    service: 'bg-purple-100 text-purple-800',
    subscription: 'bg-orange-100 text-orange-800',
    event: 'bg-pink-100 text-pink-800',
    editorial: 'bg-indigo-100 text-indigo-800'
  }
  return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'
}
```

#### Badge Usage Examples
```tsx
// Status badge
<span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(status)}`}>
  {status.charAt(0).toUpperCase() + status.slice(1)}
</span>

// Product type badge
<span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getProductTypeColor(productType)}`}>
  {productType.charAt(0).toUpperCase() + productType.slice(1)}
</span>

// Simple active/inactive
<span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
  isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
}`}>
  {isActive ? 'Active' : 'Inactive'}
</span>
```

### Badge CSS Classes (Products Table Standard)
```css
/* Base badge styling */
.table-badge {
  display: inline-flex;
  padding: 4px 8px; /* px-2 py-1 */
  font-size: 0.75rem; /* text-xs */
  font-weight: 500; /* font-medium */
  border-radius: 9999px; /* rounded-full */
  align-items: center;
  justify-content: center;
}

/* Active status badge */
.table-badge--active {
  background-color: rgb(220, 252, 231); /* bg-green-100 */
  color: rgb(22, 101, 52); /* text-green-800 */
}

/* Inactive status badge */
.table-badge--inactive {
  background-color: rgb(254, 226, 226); /* bg-red-100 */
  color: rgb(153, 27, 27); /* text-red-800 */
}

/* Type badges - customize colors as needed */
.table-badge--type-primary {
  background-color: rgb(219, 234, 254); /* bg-blue-100 */
  color: rgb(30, 64, 175); /* text-blue-800 */
}

.table-badge--type-secondary {
  background-color: rgb(243, 244, 246); /* bg-gray-100 */
  color: rgb(55, 65, 81); /* text-gray-700 */
}
```

## 📱 Responsive Behavior

### Mobile Breakpoints
```css
/* Tablet and below */
@media (max-width: 1024px) {
  .table-container {
    overflow-x: auto;
  }
  
  .data-table {
    min-width: 800px;
  }
}

/* Mobile */
@media (max-width: 640px) {
  .table-cell {
    padding: 8px 12px;
  }
  
  .table-header-cell {
    padding: 12px;
  }
  
  .data-table {
    min-width: 600px;
  }
}
```

## ♿ Accessibility Standards

### Required ARIA Attributes
```html
<table 
  class="data-table" 
  role="table" 
  aria-label="Data table with sortable columns"
>
  <thead role="rowgroup">
    <tr role="row">
      <th 
        role="columnheader" 
        aria-sort="ascending"
        tabindex="0"
      >
        Column Name
      </th>
    </tr>
  </thead>
  <tbody role="rowgroup">
    <tr role="row" aria-selected="false">
      <td role="gridcell">Data</td>
    </tr>
  </tbody>
</table>
```

### Keyboard Navigation
```css
/* Focus styles */
.table-header-cell:focus,
.table-action-button:focus {
  outline: 2px solid var(--color-ocean-500);
  outline-offset: 2px;
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .table-row {
    border-bottom: 2px solid var(--table-row-border);
  }
  
  .table-action-button {
    border: 1px solid currentColor;
  }
}
```

## 🧪 Implementation Checklist

### For New Tables
- [ ] Use standard row height (32px compact)
- [ ] Apply consistent typography (14px primary, 12px secondary)
- [ ] Implement hover states
- [ ] Add proper ARIA labels
- [ ] Test keyboard navigation
- [ ] Verify responsive behavior
- [ ] Check high contrast mode
- [ ] Test with screen readers

### For Existing Tables
- [ ] Audit current styling against standards
- [ ] Update row heights to 32px (compact)
- [ ] Standardize font sizes
- [ ] Apply consistent colors
- [ ] Update action button styling
- [ ] Test accessibility compliance

## 📋 Standard Column Patterns (Products Table as Reference)

### Products Table Pattern (STANDARD REFERENCE)
```
Edit (50px) | Name (180px) | Description (200px) | Type (120px) | SKU (120px) | Price (120px) | Status (120px) | Actions (120px)
```

### All Tables Must Follow This Structure:
1. **Edit column**: Always first, 50px width, h-9 w-9 button
2. **Name column**: Primary identifier with ocean-800 color, font-semibold
3. **Description column**: Separate column for descriptions with text-xs gray-600
4. **Data columns**: Additional data fields (type, category, SKU, etc.)
5. **Badge columns**: Status/type with rounded-full badges
6. **Actions column**: Multiple action buttons, 120px width

### Required Action Button Specifications:
- **Edit**: `h-9 w-9 p-0 hover:bg-gray-100 transition-colors duration-200`
- **Delete**: `h-9 w-9 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors duration-200`
- **Icons**: Always `h-4 w-4` size (consistent across all densities)
- **Tooltips**: Always use `theme="default"`

### Row Density Usage Examples:
```tsx
// Compact density for large datasets
<EnhancedDataTable
  data={largeDataset}
  columns={columns}
  rowDensity="compact"
/>

// Normal density (default) - products table standard
<EnhancedDataTable
  data={products}
  columns={columns}
  rowDensity="normal"
/>

// Comfortable density for accessibility
<EnhancedDataTable
  data={items}
  columns={columns}
  rowDensity="comfortable"
/>
```

### Column Width Guidelines:
- **Edit column**: Exactly 50px (fixed)
- **Name columns**: 150-180px (primary identifier)
- **Description columns**: 180-200px (separate from name)
- **Data columns**: 100-150px (SKU, category, type)
- **Status columns**: 100-120px (badges)
- **Price/Number columns**: 80-120px (right-aligned)
- **Actions column**: 120px (multiple buttons)

### Typography Requirements:
- **Primary text**: `font-semibold text-sm text-ocean-800`
- **Secondary text**: `text-xs text-gray-600`
- **Data text**: `text-sm text-gray-700`
- **Muted text**: `text-gray-400`
- **All text**: Must include `truncate` and `title` attributes

## 🔄 Migration Guide (Products Table Standard)

### Step 1: Update Action Buttons
Ensure all action buttons match products table standard:
```typescript
// STANDARD (products table - h-9 w-9)
className="h-9 w-9 p-0 hover:bg-gray-100 transition-colors duration-200"
```

### Step 2: Update Column Widths
Ensure all action columns are exactly 50px:
```typescript
// Standard action column configuration
{
  width: 50,
  minWidth: 50,
  align: 'center'
}
```

### Step 3: Standardize Typography
Apply products table text styling:
```typescript
// Primary text (names, titles)
<span className="font-semibold text-sm text-ocean-800 block truncate max-w-full" title={value}>
  {value}
</span>

// Secondary text (descriptions)
<div className="text-xs text-gray-600">
  <div className="truncate" title={value}>
    {value}
  </div>
</div>

// Regular data
<span className="text-sm text-gray-700">
  {value || '-'}
</span>
```

### Step 4: Implement Status Badges
Use products table badge pattern:
```typescript
<span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
  isActive 
    ? 'bg-green-100 text-green-800' 
    : 'bg-red-100 text-red-800'
}`}>
  {isActive ? 'Active' : 'Inactive'}
</span>
```

### Step 5: Validation Checklist
- [ ] Row height is 32px (compact density - products table standard)
- [ ] Action buttons are h-9 w-9 (36px)
- [ ] Action columns are exactly 50px width
- [ ] Primary text uses font-semibold text-sm text-ocean-800
- [ ] Secondary text uses text-xs text-gray-600
- [ ] All text has truncate and title attributes
- [ ] Status badges use rounded-full with proper colors
- [ ] Tooltips use theme="default"
- [ ] Delete buttons have red hover states

## 🧪 Testing Requirements

### Visual Consistency Test
Compare your table with the products table:
1. Row height must be 32px (compact density)
2. Action button sizes must match exactly (36px)
3. Text colors and weights must be identical
4. Column widths should follow the same proportions
5. Hover states must behave the same way

### Accessibility Test
- [ ] All buttons have proper ARIA labels
- [ ] Tooltips are announced by screen readers
- [ ] Keyboard navigation works consistently
- [ ] Color contrast meets WCAG standards

### Responsive Test
- [ ] Tables maintain consistent behavior on mobile
- [ ] Column hiding follows the same priority
- [ ] Action buttons remain accessible on small screens

---

**Standard Reference**: Products Table (`src/features/products/pages/ProductsPage.tsx`)  
**Last Updated**: December 2024  
**Next Review**: March 2025  
**Owner**: Design System Team