# Find Tables Without Column Picker Command

## Command Name
`find-tables-without-column-picker`

## Description
Searches the codebase for data tables that do not have a column picker (Views button) implementation. This helps identify pages that need the standard column visibility controls added.

## Usage
```
/find-tables-without-column-picker
```

## What This Command Does

### 1. Scans for Table Components
Searches for pages containing these table components:
- `EnhancedDataTable`
- `AdvancedDataTable`
- `DataTable`

### 2. Checks for Column Picker Implementation
For each table found, verifies presence of:
- ❌ **Missing**: No `ColumnSelector` component
- ❌ **Missing**: No `Views` button
- ❌ **Missing**: No `onViewsClick` prop on FilterBar
- ❌ **Missing**: No column visibility state management

### 3. Generates Report
Produces a detailed report with:
- **File path** - Location of the table
- **Table type** - Component type (EnhancedDataTable, etc.)
- **Status** - Whether column picker is present or missing
- **Line number** - Where the table is located
- **Recommendation** - Suggested fix

## Output Format

### Console Report
```
🔍 Searching for tables without column pickers...

📊 TABLES WITHOUT COLUMN PICKER (MISSING):
═══════════════════════════════════════════════

📄 src/features/project-management/pages/ProjectListPage.tsx
   ├─ Table: EnhancedDataTable (Line 145)
   ├─ Status: ❌ Missing column picker
   ├─ Missing: ColumnSelector component
   ├─ Missing: Column visibility state
   └─ Recommendation: Add ColumnSelector to filter bar action buttons

📄 src/features/events/pages/EventListPage.tsx
   ├─ Table: EnhancedDataTable (Line 234)
   ├─ Status: ❌ Missing column picker
   ├─ Missing: Views button
   └─ Recommendation: Implement standard column picker pattern

✅ TABLES WITH COLUMN PICKER (CORRECT):
═══════════════════════════════════════════

📄 src/features/subscription-management/pages/ProductListPage.tsx
   └─ Status: ✅ Has ColumnSelector component (Line 386)

📄 src/features/subscription-management/pages/PlanListPage.tsx
   └─ Status: ✅ Has ColumnSelector component (Line 406)

📊 SUMMARY:
─────────────────────────────────────────
Total Tables Found: 12
✅ With Column Picker: 4
❌ Missing Column Picker: 8
Coverage: 33%
```

## Search Patterns

### Detection Logic
The command searches for these patterns:

#### 1. Table Usage (Required)
```tsx
<EnhancedDataTable
  data={data}
  columns={columns}
  ...
/>
```

#### 2. Column Picker Components (Checking For)
```tsx
// Pattern 1: ColumnSelector component
<ColumnSelector
  columns={columnConfig}
  onColumnVisibilityChange={toggleColumnVisibility}
  onResetToDefault={resetColumnsToDefault}
/>

// Pattern 2: Views button
<Button onClick={() => setIsColumnPickerOpen(true)}>
  <Settings /> Views
</Button>

// Pattern 3: FilterBar with Views callback
<EnhancedFilterBar
  onViewsClick={() => setIsColumnPickerOpen(true)}
  ...
/>
```

#### 3. State Management (Required)
```tsx
// Column visibility state
const { columnConfig, toggleColumnVisibility, resetColumnsToDefault } = useColumnVisibility(...)
```

## Files Searched

### Feature Modules
- `src/features/*/pages/*.tsx`
- `src/features/*/components/*Table*.tsx`

### Legacy Pages
- `src/pages/*.tsx`
- `src/components/*Table*.tsx`

### Excluded Patterns
- `*.test.tsx` - Test files
- `*.stories.tsx` - Storybook files
- `*Demo*.tsx` - Demo components
- `*Example*.tsx` - Example files

## Standard Column Picker Pattern

### What Should Be Present

#### 1. Column Configuration
```tsx
const defaultColumns: ColumnConfig[] = [
  { id: 'name', label: 'Name', visible: true, required: true },
  { id: 'email', label: 'Email', visible: true },
  { id: 'status', label: 'Status', visible: true },
  { id: 'created', label: 'Created', visible: false },
]
```

#### 2. Column Visibility Hook
```tsx
const {
  columnConfig,
  visibleColumns,
  toggleColumnVisibility,
  resetColumnsToDefault
} = useColumnVisibility(defaultColumns, 'page-name-columns')
```

#### 3. ColumnSelector Component
```tsx
<div className="flex items-center gap-2 pr-4">
  {/* Other buttons */}
  <ColumnSelector
    columns={columnConfig}
    onColumnVisibilityChange={toggleColumnVisibility}
    onResetToDefault={resetColumnsToDefault}
  />
  {/* Filter button */}
</div>
```

#### 4. Filter Columns for Table
```tsx
const visibleTableColumns = columns.filter(col => 
  visibleColumns.includes(col.accessorKey)
)

<EnhancedDataTable
  columns={visibleTableColumns}
  ...
/>
```

## Related Commands
- `/add-column-picker-to-pages` - Add column picker to specific pages
- `/make-page-full-width` - Make page use full screen width for wide tables

## Reference Examples

### ✅ Correct Implementation
See these files as reference:
- `src/features/subscription-management/pages/ProductListPage.tsx`
- `src/features/subscription-management/pages/PlanListPage.tsx`
- `src/features/subscription-management/pages/CustomerListPage.tsx`
- `src/features/subscription-management/components/ColumnSelector.tsx`

### Documentation
- `SUBSCRIPTION_MODULE_FILTER_STANDARDIZATION.md` - Standard pattern
- `CUSTOMER_LIST_VIEWS_BUTTON_UPDATE.md` - Views button details
- `COLUMN_SELECTOR_DROPDOWN_FIX.md` - Implementation notes

## Output Files

### JSON Report (Optional)
```bash
# Generate JSON report
/find-tables-without-column-picker --json > table-audit.json
```

### CSV Report (Optional)
```bash
# Generate CSV report for tracking
/find-tables-without-column-picker --csv > table-audit.csv
```

## Next Steps

After running this command:

1. **Review the Report** - Identify tables missing column pickers
2. **Prioritize Pages** - Focus on frequently used pages first
3. **Use Batch Command** - Run `/add-column-picker-to-pages` with the list
4. **Test Changes** - Verify column picker functionality
5. **Commit Changes** - Commit each page update separately for easier review

## Success Criteria

A table has proper column picker if:
- [x] Has `ColumnSelector` component OR Views button
- [x] Has column visibility state management
- [x] Has column configuration with visible/required flags
- [x] Column visibility persists via localStorage
- [x] Reset to default functionality works
- [x] Placed in correct position (before Filter button, after View toggles)

## Troubleshooting

### False Positives
Some tables may intentionally not have column pickers:
- **Static tables** - Fixed columns that shouldn't change
- **Small tables** - 3-4 columns don't need column management
- **Report tables** - Specific column sets for reports
- **Embedded tables** - Tables within cards or modals

### False Negatives
The command might miss:
- Custom column picker implementations
- Views button with different text/icon
- Column management via different UI patterns

## Command Flags

### `--verbose`
Show detailed scanning progress:
```
/find-tables-without-column-picker --verbose
```

### `--feature <name>`
Scan only specific feature:
```
/find-tables-without-column-picker --feature project-management
```

### `--json`
Output JSON format for processing:
```
/find-tables-without-column-picker --json
```

### `--fix-list`
Generate ready-to-use list for batch fix command:
```
/find-tables-without-column-picker --fix-list
```

Output:
```
📋 Ready for batch fix:
/add-column-picker-to-pages src/features/project-management/pages/ProjectListPage.tsx src/features/events/pages/EventListPage.tsx
```

---

**Created**: 2025-11-06  
**Purpose**: Quality audit for column picker consistency  
**Related**: `/add-column-picker-to-pages` command









