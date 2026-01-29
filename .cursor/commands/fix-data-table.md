---
name: fix-data-table
description: Fix data table on a single page to follow standard implementation
---

# 🔧 Fix Data Table - Standardize Data Table Implementation (Page-Level)

## Purpose

Audit and fix data tables on a **single page** to ensure they follow the standardized table styling based on the Products table implementation. This command enforces consistent row heights, typography, action buttons, badges, selection patterns, and accessibility standards.

**Note:** This is a **page-level** command. For module-level fixes, use `/fix-data-table-module [module-path]`.

---

## 📋 Usage

```
/fix-data-table [path-to-component]
```

**Examples:**
```
/fix-data-table src/features/products/pages/ProductsPage.tsx
/fix-data-table src/features/events/components/AttendeeTable.tsx
/fix-data-table src/features/email-marketing/components/campaigns/CampaignsTableView.tsx
```

---

## 📊 Standard Reference

**Primary Reference**: Products Table (`src/features/products/pages/ProductsPage.tsx`)
**Documentation**: `src/shared/design-system/components/tables.md`

---

## 🎯 Table Standards Checklist

### 1. Component Usage
- [ ] Uses `AdvancedDataTable` or `EnhancedDataTable` component
- [ ] NOT a custom `<table>` implementation
- [ ] Virtual scrolling enabled for 100+ items
- [ ] **CRITICAL: No duplicate selection columns** - If manually adding selection column, set `enableSelection={false}`
- [ ] **CRITICAL: Table container has no padding** - Gray header background must extend to edges

```tsx
// ❌ BAD - Custom table implementation
<table className="w-full">
  <thead>...</thead>
  <tbody>...</tbody>
</table>

// ❌ BAD - Duplicate selection columns (manual + enableSelection=true)
const columns = [
  { id: 'select', header: <Checkbox />, ... }, // Manual selection column
  // ... other columns
]
<EnhancedDataTable
  enableSelection={true}  // This adds ANOTHER selection column!
  columns={columns}
/>

// ✅ GOOD - Use standard component with manual selection
const columns = [
  { id: 'select', header: <Checkbox />, ... }, // Manual selection column
  // ... other columns
]
<EnhancedDataTable
  enableSelection={false}  // Disable built-in selection
  columns={columns}
/>

// ✅ GOOD - Use built-in selection (no manual column needed)
<EnhancedDataTable
  enableSelection={true}  // Table adds selection column automatically
  columns={columns}  // No 'select' column in array
/>

// ❌ BAD - Table container padding prevents gray background from extending
<CardContent className="p-4">  // Padding prevents background extension
  <EnhancedDataTable />
</CardContent>

// ✅ GOOD - No padding on table container
<CardContent className="p-0">  // No padding allows background to extend
  <div className="w-full overflow-x-auto">
    <EnhancedDataTable />
  </div>
</CardContent>
```

### 2. Row Density (CRITICAL)

| Density | Height | Use Case |
|---------|--------|----------|
| `compact` | 32px | Standard tables, large datasets |
| `normal` | 48px | Tables with badges, mixed content |
| `comfortable` | 64px | Accessibility, touch interfaces |

```tsx
// Standard: Use compact for most tables
<AdvancedDataTable rowDensity="compact" />
```

### 3. Action Column Standards

**Action buttons MUST be exactly:**
- Size: `h-9 w-9` (36px × 36px)
- Padding: `p-0`
- Icon size: `h-4 w-4`
- Column width: `50px`

```tsx
// ❌ BAD - Wrong button sizes
<Button size="sm" className="h-8 w-8">  // Wrong!
  <Edit className="h-3 w-3" />  // Wrong icon size!
</Button>

// ✅ GOOD - Standard action button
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
    <Tooltip content="Edit item" theme="default">
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          e.stopPropagation()  // CRITICAL: Prevent row click
          handleEdit(row)
        }}
        className="h-9 w-9 p-0 hover:bg-gray-100 transition-colors duration-200"
      >
        <Edit className="h-4 w-4" />
      </Button>
    </Tooltip>
  )
}
```

**Delete Button Pattern:**
```tsx
{
  id: 'delete',
  header: '',
  width: 50,
  minWidth: 50,
  align: 'center',
  render: (_, row) => (
    <Tooltip content="Delete item" theme="default">
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          e.stopPropagation()
          handleDelete(row.id)
        }}
        className="h-9 w-9 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors duration-200"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </Tooltip>
  )
}
```

### 4. Typography Standards (CRITICAL)

| Element | Classes | Example |
|---------|---------|---------|
| **Primary text** (names, titles) | `font-semibold text-sm text-ocean-800` | Product Name |
| **Secondary text** (descriptions) | `text-xs text-gray-600` | Description |
| **Data text** | `text-sm text-gray-700` | Category, SKU |
| **Muted text** (empty states) | `text-gray-400` | No description |

```tsx
// ❌ BAD - Wrong typography
<span className="text-base font-bold text-black">{name}</span>

// ✅ GOOD - Standard typography
// Primary text (names)
<span className="font-semibold text-sm text-ocean-800 block truncate max-w-full" title={row.name}>
  {row.name}
</span>

// Secondary text (descriptions)
<div className="text-xs text-gray-600">
  {row.description ? (
    <div className="truncate" title={row.description}>
      {row.description}
    </div>
  ) : (
    <span className="text-gray-400">No description</span>
  )}
</div>

// Regular data
<span className="text-sm text-gray-700">
  {value || '-'}
</span>
```

### 5. Badge/Status Columns (CRITICAL)

**Base style**: `inline-flex px-2 py-1 text-xs font-medium rounded-full`

| Status | Background | Text |
|--------|------------|------|
| Active/Success | `bg-green-100` | `text-green-800` |
| Inactive/Error | `bg-red-100` | `text-red-800` |
| Warning | `bg-yellow-100` | `text-yellow-800` |
| Info | `bg-blue-100` | `text-blue-800` |
| Neutral | `bg-gray-100` | `text-gray-800` |

```tsx
// ❌ BAD - Wrong badge styling
<Badge variant="success">{status}</Badge>  // Non-standard
<span className="bg-green-500 text-white px-3 py-2 rounded">{status}</span>  // Wrong!

// ✅ GOOD - Standard badge pattern
<span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
  isActive 
    ? 'bg-green-100 text-green-800' 
    : 'bg-red-100 text-red-800'
}`}>
  {isActive ? 'Active' : 'Inactive'}
</span>

// Or use helper function
const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-red-100 text-red-800',
    pending: 'bg-yellow-100 text-yellow-800',
    draft: 'bg-gray-100 text-gray-800',
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}
```

### 6. Column Width Standards

| Column Type | Width | Min Width |
|-------------|-------|-----------|
| Edit/Delete action | 50px | 50px |
| Name (primary) | 180px | 150px |
| Description | 200px | 180px |
| Category/Type | 120px | 100px |
| SKU/Code | 120px | 100px |
| Price/Amount | 120px | 80px |
| Status badge | 120px | 100px |
| Multiple actions | 120px | 100px |

```tsx
// Standard column pattern
const columns: ColumnDefinition[] = [
  { id: 'edit', width: 50, minWidth: 50, align: 'center' },
  { id: 'name', width: 180, minWidth: 150 },
  { id: 'description', width: 200, minWidth: 180 },
  { id: 'type', width: 120, minWidth: 100, align: 'center' },
  { id: 'status', width: 120, minWidth: 100, align: 'center' },
  { id: 'actions', width: 120, minWidth: 100, align: 'center' },
]
```

### 7. Selection Pattern (CRITICAL)

**Checkbox in Table Header:**
```tsx
{
  id: 'select',
  header: (
    <Checkbox
      checked={selectedIds.size === data.length && data.length > 0}
      onCheckedChange={toggleSelectAll}
      aria-label="Select all"
    />
  ),
  width: 50,
  minWidth: 50,
  render: (_, row) => (
    <Checkbox
      checked={selectedIds.has(row.id)}
      onCheckedChange={(e) => {
        e.stopPropagation()  // CRITICAL: Prevent row click
        toggleSelect(row.id)
      }}
      onClick={(e) => e.stopPropagation()}
      aria-label={`Select ${row.name}`}
    />
  )
}
```

**Bulk Actions Bar:**
```tsx
// Only appears when items are selected
{selectedIds.size > 0 && (
  <div className="flex items-center justify-between p-3 bg-ocean-50 border border-ocean-200 rounded-lg">
    <div className="flex items-center gap-3">
      <Checkbox
        checked={selectedIds.size === data.length}
        onCheckedChange={toggleSelectAll}
      />
      <span className="text-sm font-medium text-ocean-800">
        {selectedIds.size} item{selectedIds.size > 1 ? 's' : ''} selected
      </span>
    </div>
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={handleBulkAction}>
        Bulk Action
      </Button>
      <Button variant="ghost" size="sm" onClick={clearSelection}>
        Cancel
      </Button>
    </div>
  </div>
)}
```

### 8. Row Click vs Selection Isolation (CRITICAL)

```tsx
// Event handlers must be isolated
<tr onClick={() => onRowClick(row)}>
  <td>
    {/* Checkbox click must NOT trigger row click */}
    <Checkbox
      onClick={(e) => e.stopPropagation()}
      onCheckedChange={() => toggleSelect(row.id)}
    />
  </td>
  <td>
    {/* Action buttons must NOT trigger row click */}
    <Button
      onClick={(e) => {
        e.stopPropagation()
        handleEdit(row)
      }}
    >
      Edit
    </Button>
  </td>
</tr>
```

### 9. Empty States

```tsx
// No data empty state
{data.length === 0 && !loading && (
  <div className="text-center py-12">
    <FileText className="mx-auto h-12 w-12 text-gray-300 mb-4" />
    <h3 className="text-lg font-medium text-gray-900 mb-2">No items yet</h3>
    <p className="text-gray-500 mb-4">Get started by creating your first item.</p>
    <Button onClick={onCreate}>Create Item</Button>
  </div>
)}

// Filtered empty state
{filteredData.length === 0 && data.length > 0 && (
  <div className="text-center py-12">
    <Search className="mx-auto h-12 w-12 text-gray-300 mb-4" />
    <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
    <p className="text-gray-500 mb-4">Try adjusting your search or filters.</p>
    <Button variant="outline" onClick={resetFilters}>Clear Filters</Button>
  </div>
)}
```

### 10. Loading States

```tsx
// Skeleton loading rows
{loading && (
  <div className="space-y-2">
    {[1, 2, 3, 4, 5].map((i) => (
      <div key={i} className="h-8 bg-gray-100 rounded animate-pulse" />
    ))}
  </div>
)}
```

### 11. Tooltips on Action Buttons

**All action buttons MUST have tooltips:**

```tsx
// ❌ BAD - No tooltip
<Button onClick={handleEdit}>
  <Edit className="h-4 w-4" />
</Button>

// ✅ GOOD - With tooltip
<Tooltip content="Edit item" theme="default">
  <Button
    onClick={(e) => {
      e.stopPropagation()
      handleEdit(row)
    }}
    className="h-9 w-9 p-0 hover:bg-gray-100"
  >
    <Edit className="h-4 w-4" />
  </Button>
</Tooltip>
```

### 12. Column Resizing (CRITICAL)

**Columns MUST be resizable and widths MUST persist:**

```tsx
// ❌ BAD - No resizing enabled
{
  id: 'name',
  header: 'Name',
  width: 180,
  // Missing resizable property!
}

// ✅ GOOD - Resizing enabled with min/max widths
{
  id: 'name',
  header: 'Name',
  accessor: 'name',
  resizable: true,      // Enable manual resizing
  width: 180,           // Default width
  minWidth: 100,        // Minimum when resizing
  maxWidth: 400,        // Maximum when resizing
}
```

**Action columns should NOT be resizable:**
```tsx
{
  id: 'edit',
  header: '',
  width: 50,
  minWidth: 50,
  resizable: false,  // Action columns are fixed width
}
```

### 13. Column Width Persistence (CRITICAL)

**Column widths MUST persist across page refreshes:**

The `AdvancedDataTable` uses localStorage with a `storageKey` prop. Each table MUST have a unique storage key.

```tsx
// ❌ BAD - No persistence
<AdvancedDataTable
  data={data}
  columns={columns}
  // Missing id prop for persistence!
/>

// ✅ GOOD - Width and order persistence enabled
<AdvancedDataTable
  data={data}
  columns={columns}
  id="products-table"  // Unique key for localStorage persistence
/>
```

**How persistence works:**
- Column widths saved to `localStorage` as `{id}-widths`
- Column order saved to `localStorage` as `{id}-order`
- User changes persist across sessions
- Reset available via "Reset Columns" button

### 14. Column Reordering (CRITICAL)

**Users MUST be able to drag columns to reorder them:**

```tsx
// Column definition must allow reordering
{
  id: 'name',
  header: 'Name',
  sortable: true,
  resizable: true,
  // Columns are reorderable by default via drag-drop
}

// Action columns typically should NOT be reorderable
{
  id: 'edit',
  header: '',
  sticky: 'left',  // Pin to left side
  // Edit column stays in place
}
```

**Visual feedback during drag:**
- Drag handle icon appears on hover (GripVertical)
- Drop indicator shows insertion point
- Column order persists after drop

### 15. Sortable Columns

**Columns MUST have proper sort functionality via header click:**

```tsx
// ❌ BAD - Sortable but no visual indicator
{
  id: 'name',
  header: 'Name',
  sortable: true,
  // Table must show sort arrows!
}

// ✅ GOOD - Sortable with full implementation
{
  id: 'name',
  header: 'Name',
  accessor: 'name',
  sortable: true,  // Enable sorting
  render: (value) => (
    <span className="font-semibold text-sm text-ocean-800 truncate">
      {value}
    </span>
  )
}

// Non-sortable columns (actions, selection)
{
  id: 'edit',
  header: '',
  sortable: false,  // Disable sorting
  resizable: false,
}
```

**Sort indicator requirements:**
- Shows ascending (↑) or descending (↓) arrow when sorted
- Shows neutral arrow on hover for sortable columns
- Multi-column sort shows priority numbers
- Click cycles: unsorted → asc → desc → unsorted

### 16. Dynamic Column Width (Auto-sizing)

**Columns should auto-size to fit header text by default:**

```tsx
// ❌ BAD - Fixed width that might cut off header
{
  id: 'customerName',
  header: 'Customer Full Name',  // Header is 18 chars
  width: 100,  // Too narrow! Header will be cut off
}

// ✅ GOOD - Dynamic width or calculated minimum
{
  id: 'customerName',
  header: 'Customer Full Name',
  dynamicWidth: true,  // Auto-calculate from header
  minWidth: 150,       // Ensure minimum readable width
}

// Or explicitly set width based on header
{
  id: 'customerName',
  header: 'Customer Full Name',
  width: 180,          // Wide enough for header + sort icon
  minWidth: 150,
}
```

**The table calculates header width using:**
```tsx
// From tableHelpers.ts
calculateHeaderWidth(headerText) // Returns px width for header text
```

### 17. No Column Cutoff at Table Edge (CRITICAL)

**Columns must NEVER be partially cut off at the table edge. The last visible column must be fully visible or the table must scroll to show it.**

```tsx
// ❌ BAD - Column cut off at edge (partial visibility)
┌──────────────────────────────────────────────────┐
│ Name      │ Email         │ Status    │ Catego   │  ← "Category" cut off!
└──────────────────────────────────────────────────┘

// ✅ GOOD - Full columns visible, scroll for rest
┌──────────────────────────────────────────────────┐
│ Name      │ Email         │ Status    │ ←→ scroll│
└──────────────────────────────────────────────────┘
```

**Implementation Requirements:**

```tsx
// ❌ BAD - Table overflows without scroll
<div className="w-full">
  <table className="w-full">  // Forces columns to compress/cut off
    ...
  </table>
</div>

// ✅ GOOD - Horizontal scroll for overflow
<div className="w-full overflow-x-auto">
  <table className="min-w-max">  // Table keeps natural width
    ...
  </table>
</div>
```

**Table container must have:**
- `overflow-x-auto` on the container
- Table uses `min-w-max` or explicit minimum width
- Columns maintain their minimum widths
- Horizontal scrollbar appears when needed

**Check for these issues:**
1. Is the rightmost column partially visible? → Fix container overflow
2. Are column headers truncated with "..."? → Increase width or use scroll
3. Does resizing browser cut off columns? → Add overflow-x-auto

### 18. Auto-Add Views Button When Scrolling Required (CRITICAL)

**If a table requires horizontal scrolling (columns don't fit on screen), the filter bar MUST include a "Views" button for column management.**

**Detection Logic:**
```tsx
// Calculate if table needs horizontal scroll
const tableNeedsScroll = useMemo(() => {
  const totalColumnWidth = columns.reduce((sum, col) => {
    return sum + (col.width || col.minWidth || 150)
  }, 0)
  const containerWidth = 1280 // Approximate 14" screen width
  return totalColumnWidth > containerWidth
}, [columns])

// Or count columns
const hasManyColomns = columns.length >= 7
```

**Implementation:**

```tsx
// ❌ BAD - Table has scroll but no column picker
<div className="overflow-x-auto">
  <AdvancedDataTable columns={manyColumns} />  // 10+ columns!
</div>
<EnhancedFilterBar
  // No onViewsClick! User can't hide columns!
/>

// ✅ GOOD - Views button when scroll needed
const [showColumnPicker, setShowColumnPicker] = useState(false)
const [visibleColumns, setVisibleColumns] = useState<string[]>(
  columns.map(c => c.id)
)

// Filter columns based on visibility
const displayedColumns = columns.filter(c => visibleColumns.includes(c.id))

<div className="overflow-x-auto">
  <AdvancedDataTable 
    columns={displayedColumns}  // Only visible columns
    enableColumnManagement={true}
  />
</div>

<EnhancedFilterBar
  onViewsClick={() => setShowColumnPicker(true)}  // Opens column picker
/>

{showColumnPicker && (
  <ColumnPickerModal
    columns={columns}
    visibleColumns={visibleColumns}
    onColumnsChange={setVisibleColumns}
    onClose={() => setShowColumnPicker(false)}
  />
)}
```

**Automatic Detection Checklist:**
```
Does table require horizontal scroll?
├─ Total column width > 1200px? → Add Views button
├─ Column count >= 7? → Add Views button
├─ Container has overflow-x-auto? → Add Views button
└─ User on small screen would need scroll? → Add Views button
```

**Views Button Functionality:**
- Opens column picker/manager modal
- Shows all available columns with checkboxes
- Allows show/hide of individual columns
- Saves column visibility to localStorage
- Has "Reset to Default" option

### 19. Column Visibility Persistence

**When using column picker, visibility settings MUST persist:**

```tsx
// Column visibility stored with table ID
const storageKey = `${tableId}-visible-columns`

// Load saved visibility on mount
const [visibleColumns, setVisibleColumns] = useState<string[]>(() => {
  try {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : columns.map(c => c.id)
  } catch {
    return columns.map(c => c.id)
  }
})

// Save when changed
useEffect(() => {
  localStorage.setItem(storageKey, JSON.stringify(visibleColumns))
}, [visibleColumns, storageKey])
```

### 13. Text Truncation (CRITICAL)

**All text must include truncation AND title attribute:**

```tsx
// ❌ BAD - No truncation, no tooltip
<span>{longText}</span>

// ✅ GOOD - Truncation with tooltip
<span className="truncate block max-w-full" title={longText}>
  {longText}
</span>

// Or with div wrapper
<div className="truncate" title={row.description}>
  {row.description}
</div>
```

---

## 🔍 Audit Flow

When fixing a data table, check in this order:

### Step 1: Component Check
```
Is it using AdvancedDataTable or EnhancedDataTable?
├─ NO → Convert to standard component
└─ YES → Continue to Step 1.5
```

### Step 1.5: Selection Column Check (CRITICAL)
```
Check for duplicate selection columns:
├─ Does columns array have a 'select' or 'selection' column?
│   ├─ YES → Check enableSelection prop
│   │   ├─ enableSelection={true} → ❌ ERROR: Duplicate columns!
│   │   │   └─ Fix: Set enableSelection={false}
│   │   └─ enableSelection={false} → ✅ Correct
│   └─ NO → Check enableSelection prop
│       ├─ enableSelection={true} → ✅ Table adds selection automatically
│       └─ enableSelection={false} → ✅ No selection (intentional)
```

### Step 1.6: Table Container Check (CRITICAL)
```
Check table container for padding issues:
├─ Does CardContent/Card have padding?
│   ├─ className="p-4" or similar → ❌ ERROR: Padding prevents gray background extension!
│   │   └─ Fix: Use className="p-0" on CardContent
│   └─ className="p-0" → ✅ Correct
├─ Does table wrapper have padding/margin?
│   ├─ className="p-4" or "m-4" → ❌ ERROR: Prevents background extension!
│   │   └─ Fix: Remove padding, use only overflow-x-auto
│   └─ className="overflow-x-auto" → ✅ Correct
└─ Does table have full width?
    ├─ Missing w-full → ❌ ERROR: Table may not extend to edges
    │   └─ Fix: Add w-full to wrapper div
    └─ Has w-full → ✅ Correct
```

### Step 2: Row Density Check
```
Is rowDensity set appropriately?
├─ Large dataset (100+ rows) → Use "compact" (32px)
├─ Mixed content with badges → Use "normal" (48px)
└─ Accessibility needs → Use "comfortable" (64px)
```

### Step 3: Action Buttons Check
```
For each action button:
├─ Size is h-9 w-9? → If not, fix
├─ Padding is p-0? → If not, fix
├─ Icon is h-4 w-4? → If not, fix
├─ Has tooltip with theme="default"? → If not, add
├─ Stops event propagation? → If not, add e.stopPropagation()
└─ Delete button has red hover? → If not, fix
```

### Step 4: Typography Check
```
For each text element:
├─ Primary text (names) → font-semibold text-sm text-ocean-800
├─ Secondary text (descriptions) → text-xs text-gray-600
├─ Data text → text-sm text-gray-700
├─ Empty states → text-gray-400
└─ Has truncation + title? → If not, add
```

### Step 5: Badge Check
```
For each status/badge column:
├─ Uses inline-flex px-2 py-1 text-xs font-medium rounded-full?
├─ Active/Success → bg-green-100 text-green-800
├─ Error/Inactive → bg-red-100 text-red-800
├─ Warning → bg-yellow-100 text-yellow-800
└─ Info → bg-blue-100 text-blue-800
```

### Step 6: Selection Check
```
If table has selection:
├─ Checkbox in header for select all?
├─ Checkbox in each row?
├─ Checkbox click isolated from row click?
├─ Bulk actions bar only appears when items selected?
└─ Cancel/clear selection button present?
```

### Step 7: Column Width Check
```
For each column:
├─ Action columns → 50px width
├─ Name columns → 150-180px
├─ Description → 180-200px
├─ Badges/Status → 100-120px
├─ Numbers/Prices → right-aligned
└─ Text → left-aligned
```

### Step 8: Empty & Loading States Check
```
├─ Has loading skeleton state?
├─ Has "no data" empty state?
├─ Has "no results" filtered empty state?
└─ Empty states have appropriate icons and actions?
```

### Step 9: Column Interactivity Check
```
For column resizing:
├─ Data columns have resizable: true?
├─ Action columns have resizable: false?
├─ Min/max widths defined?
└─ Table has unique id prop for localStorage persistence?

For column reordering:
├─ Drag-drop enabled on headers?
├─ Visual feedback during drag?
└─ Order persists after refresh?

For sorting:
├─ Data columns have sortable: true?
├─ Action columns have sortable: false?
├─ Sort arrows visible on sortable columns?
├─ Click to sort works?
└─ Multi-column sort supported?

For auto-sizing:
├─ Header text fully visible?
├─ dynamicWidth or adequate width set?
└─ minWidth prevents too-narrow columns?
```

### Step 10: Column Overflow & Views Button Check
```
Check for column cutoff:
├─ Is rightmost column partially visible/cut off?
│   └─ YES → Add overflow-x-auto to container
├─ Does table use min-w-max or explicit min-width?
│   └─ NO → Add to prevent column compression
└─ Do columns maintain minWidth when container shrinks?
    └─ NO → Fix minWidth enforcement

Check if Views button needed:
├─ Calculate total column width (sum of all widths)
│   └─ > 1200px? → MUST add Views button
├─ Count columns
│   └─ >= 7 columns? → MUST add Views button  
├─ Does container have overflow-x-auto?
│   └─ YES → MUST add Views button
└─ Is there an onViewsClick handler?
    └─ NO → Add column picker functionality
```

---

## 🔄 Table Scroll & Overflow Patterns

### Correct Container Structure
```tsx
// ✅ GOOD - Proper overflow handling
<div className="w-full overflow-x-auto">
  <div className="min-w-max">
    <AdvancedDataTable
      id="my-table"
      data={data}
      columns={columns}
      enableColumnManagement={true}
    />
  </div>
</div>
```

### When to Add Views Button

| Condition | Add Views Button? |
|-----------|-------------------|
| Total column width > 1200px | ✅ Yes |
| 7+ columns | ✅ Yes |
| Container has `overflow-x-auto` | ✅ Yes |
| User would need to scroll on 14" screen | ✅ Yes |
| All columns fit without scroll | ❌ Optional |

### Quick Width Calculation
```tsx
// Check if Views button needed
const totalWidth = columns.reduce((sum, col) => 
  sum + (col.width || col.minWidth || 150), 0
)
const needsViewsButton = totalWidth > 1200 || columns.length >= 7
```

---

## 📐 Quick Reference Sizes

| Element | Value | Tailwind |
|---------|-------|----------|
| Row height (compact) | 32px | `h-8` |
| Row height (normal) | 48px | `h-12` |
| Row height (comfortable) | 64px | `h-16` |
| Action button | 36px × 36px | `h-9 w-9` |
| Action icon | 16px × 16px | `h-4 w-4` |
| Action column | 50px | `w-[50px]` |
| Primary text | 14px | `text-sm` |
| Secondary text | 12px | `text-xs` |
| Badge padding | 4px 8px | `px-2 py-1` |

---

## 🎨 Color Reference

### Text Colors
| Use | Color | Tailwind |
|-----|-------|----------|
| Primary text (names) | Ocean 800 | `text-ocean-800` |
| Secondary text | Gray 600 | `text-gray-600` |
| Data text | Gray 700 | `text-gray-700` |
| Muted/empty | Gray 400 | `text-gray-400` |
| Header text | Gray 700 | `text-gray-700` |

### Background Colors
| Use | Color | Tailwind |
|-----|-------|----------|
| Table background | White | `bg-white` |
| Header background | Gray 50 | `bg-gray-50` |
| Row hover | Gray 50 | `hover:bg-gray-50` |
| Selected row | Ocean 50 | `bg-ocean-50` |
| Bulk actions bar | Ocean 50 | `bg-ocean-50` |

### Action Button Colors
| Action | Normal | Hover |
|--------|--------|-------|
| Edit | Default | `hover:bg-gray-100` |
| Delete | `text-red-600` | `hover:text-red-700 hover:bg-red-50` |
| View | Default | `hover:bg-gray-100` |

---

## ♿ Accessibility Requirements

- [ ] All buttons have `aria-label` or visible text
- [ ] Checkboxes have `aria-label` describing what they select
- [ ] Table has `aria-label` describing its content
- [ ] Sortable columns have `aria-sort` attribute
- [ ] Focus indicators are visible (`focus:ring-2 focus:ring-ocean-500`)
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] Screen reader announces row selection changes

---

## 📊 Column Definition Quick Reference

### Standard Column Properties

| Property | Type | Description |
|----------|------|-------------|
| `id` | `string` | Unique column identifier (required) |
| `header` | `string \| ReactNode` | Column header text |
| `accessor` | `keyof T \| (row) => any` | Data accessor |
| `sortable` | `boolean` | Enable header click sorting |
| `resizable` | `boolean` | Enable drag-to-resize |
| `width` | `number` | Default width in px |
| `minWidth` | `number` | Minimum resize width |
| `maxWidth` | `number` | Maximum resize width |
| `dynamicWidth` | `boolean` | Auto-calculate from content |
| `align` | `'left' \| 'center' \| 'right'` | Text alignment |
| `sticky` | `'left' \| 'right'` | Pin column to edge |
| `render` | `(value, row) => ReactNode` | Custom cell renderer |

### Column Type Examples

```tsx
// Data column (sortable, resizable)
{
  id: 'name',
  header: 'Product Name',
  accessor: 'name',
  sortable: true,
  resizable: true,
  width: 180,
  minWidth: 120,
  maxWidth: 300,
  render: (value) => (
    <span className="font-semibold text-sm text-ocean-800 truncate" title={value}>
      {value}
    </span>
  )
}

// Action column (fixed, not sortable)
{
  id: 'edit',
  header: '',
  accessor: () => null,
  sortable: false,
  resizable: false,
  width: 50,
  minWidth: 50,
  align: 'center',
  sticky: 'left',
  render: (_, row) => <EditButton row={row} />
}

// Badge column (centered, sortable)
{
  id: 'status',
  header: 'Status',
  accessor: 'status',
  sortable: true,
  resizable: true,
  width: 120,
  minWidth: 100,
  align: 'center',
  render: (value) => <StatusBadge status={value} />
}

// Number column (right-aligned)
{
  id: 'price',
  header: 'Price',
  accessor: 'price',
  sortable: true,
  resizable: true,
  width: 100,
  minWidth: 80,
  align: 'right',
  type: 'currency',
  render: (value) => formatCurrency(value)
}
```

---

## 🔗 Related Files

- `src/shared/components/ui/advanced-table/` - Main table components
- `src/shared/components/ui/advanced-table/types/` - Type definitions

## 🔄 Enhanced Auto-Fixes

This command now automatically:

### 1. Column Definition Fixes
- Detects missing column properties (width, sortable, resizable)
- Adds proper column widths based on column type
- Sets correct alignment (right for numbers, center for status)
- Standardizes column definitions
- Uses patterns from `/fix-table-columns`

### 2. Status Badge Standardization
- Detects inconsistent status badge colors in tables
- Standardizes status color mappings
- Ensures badges use design tokens
- Fixes status labels
- Uses patterns from `/standardize-status-badges`

### 3. Spacing Fixes
- Detects spacing issues in table cells
- Fixes padding/margin in table components
- Standardizes gap values
- Uses patterns from `/fix-spacing-layout`

### 4. Code Cleanup
- Removes unused table-related imports
- Cleans up commented table code
- Removes unused column definitions
- Uses patterns from `/cleanup-unused-code`
- `src/shared/design-system/components/tables.md` - Full documentation
- `src/shared/design-system/components/compact-data-table.md` - Compact table docs
- `src/features/products/pages/ProductsPage.tsx` - Reference implementation

---

## 📋 Summary Checklist

### Component & Structure
- [ ] Uses `AdvancedDataTable` or `EnhancedDataTable`
- [ ] Has proper `rowDensity` setting
- [ ] Virtual scrolling for 100+ items
- [ ] Has unique `id` prop for persistence
- [ ] **CRITICAL: No duplicate selection columns** - If manual selection column exists, `enableSelection={false}`
- [ ] **CRITICAL: Table container has no padding** - CardContent uses `p-0`, wrapper uses only `overflow-x-auto`

### Action Buttons
- [ ] All buttons are `h-9 w-9 p-0`
- [ ] All icons are `h-4 w-4`
- [ ] All have tooltips with `theme="default"`
- [ ] All use `e.stopPropagation()`
- [ ] Delete buttons have red hover states

### Typography
- [ ] Primary text: `font-semibold text-sm text-ocean-800`
- [ ] Secondary text: `text-xs text-gray-600`
- [ ] All text has truncation and title attribute

### Badges
- [ ] Base: `inline-flex px-2 py-1 text-xs font-medium rounded-full`
- [ ] Correct color pairing (bg-*-100 text-*-800)

### Selection
- [ ] Checkbox in header row
- [ ] Checkbox in each data row
- [ ] Events properly isolated
- [ ] Bulk actions bar only when items selected

### Column Widths & Auto-Sizing
- [ ] Action columns: 50px fixed
- [ ] Proper min/max widths set
- [ ] Header text fully visible (not cut off)
- [ ] `dynamicWidth: true` or adequate explicit width
- [ ] Correct alignment (text left, numbers right, badges center)

### Column Resizing (User Can Widen)
- [ ] Data columns have `resizable: true`
- [ ] Action columns have `resizable: false`
- [ ] `minWidth` set to prevent too-narrow columns
- [ ] `maxWidth` set to prevent too-wide columns
- [ ] Resize handle visible on hover
- [ ] Resized widths persist after refresh

### Column Reordering (Drag & Drop)
- [ ] Drag handle visible on column headers
- [ ] Columns can be dragged to new positions
- [ ] Visual drop indicator during drag
- [ ] New order persists after refresh
- [ ] Action columns pinned (not reorderable)

### Column Sorting (Header Click)
- [ ] Data columns have `sortable: true`
- [ ] Action/selection columns have `sortable: false`
- [ ] Sort arrows visible (↑/↓) when sorted
- [ ] Neutral arrow shown on hover for sortable columns
- [ ] Click cycles: unsorted → asc → desc
- [ ] Multi-column sort supported (Shift+click)

### Persistence (Changes Saved)
- [ ] Table has unique `id` prop
- [ ] Column widths saved to localStorage
- [ ] Column order saved to localStorage
- [ ] Column visibility saved to localStorage
- [ ] "Reset Columns" option available

### Column Overflow & Scroll
- [ ] Container has `overflow-x-auto`
- [ ] Table has `min-w-max` or explicit min-width
- [ ] Columns NEVER cut off at edge (full or scroll)
- [ ] Horizontal scrollbar appears when needed
- [ ] Rightmost column fully visible or scrollable

### Views Button (Column Picker)
- [ ] If total column width > 1200px → Views button present
- [ ] If column count >= 7 → Views button present
- [ ] If horizontal scroll needed → Views button present
- [ ] Views button opens column picker modal
- [ ] Column visibility can be toggled
- [ ] Visibility settings persist after refresh

### States
- [ ] Loading skeleton present
- [ ] Empty state present
- [ ] Filtered empty state present

### Accessibility
- [ ] ARIA labels on interactive elements
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Column sort announced to screen readers

---

**Ready to fix data tables!** Run `/fix-data-table [path]` to standardize any table. 🚀

