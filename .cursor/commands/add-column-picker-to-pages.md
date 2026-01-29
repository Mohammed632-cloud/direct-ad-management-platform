# Add Column Picker to Pages Command

## Command Name
`add-column-picker-to-pages`

## Description
Automatically adds the standard **StandardColumnManager** (Views button) to data tables on specified pages. Implements the complete column visibility pattern including saved views, state management, and localStorage persistence.

## ⚠️ IMPORTANT: Standard Components
This command uses the **APPLICATION-WIDE STANDARD** column management system:
- **Component**: `StandardColumnManager` (side panel with saved views)
- **Hook**: `useColumnManager` from `@/features/subscription-reports/hooks/useColumnManager`
- **Pattern**: Column definitions file + hook + side panel

## Usage
```
/add-column-picker-to-pages <page-path-1> <page-path-2> ... <page-path-n>
```

## Examples

### Single Page
```
/add-column-picker-to-pages src/features/project-management/pages/ProjectListPage.tsx
```

### Multiple Pages
```
/add-column-picker-to-pages src/features/project-management/pages/ProjectListPage.tsx src/features/events/pages/EventListPage.tsx src/features/schedules/pages/ScheduleListPage.tsx
```

### From Audit Report
```
# First, find tables without column pickers
/find-tables-without-column-picker --fix-list

# Copy the generated command and run it
/add-column-picker-to-pages <list-of-pages>
```

## What This Command Does

### 1. Analyzes Each Page
For each specified page file:
- ✅ Verifies it contains a data table component
- ✅ Identifies table columns and structure
- ✅ **Analyzes data type/interface to find logical fields** ⭐ NEW
- ✅ **Compares data fields with existing columns** ⭐ NEW
- ✅ **Suggests and adds missing logical fields** ⭐ NEW
- ✅ Detects existing filter bar location
- ✅ Checks for existing column picker (skips if present)

### 2. Implements Standard Pattern
Adds the complete column picker implementation:

#### Step 1: Create Column Definitions File
```tsx
// src/features/[feature]/constants/[entity]ColumnDefinitions.ts
import { ColumnDefinition } from '@/shared/types/views';

export const ENTITY_COLUMN_DEFINITIONS: ColumnDefinition[] = [
  {
    key: 'identifier',
    title: 'ID',
    width: 120,
    locked: false,
    sortable: true,
    resizable: true,
    category: 'Basic Information',
    description: 'Entity identifier',
    dataType: 'string',
    required: true,
    usage: {
      frequency: 100,
      lastUsed: new Date(),
      importance: 'high'
    }
  },
  // ... more column definitions
];

export const DEFAULT_VISIBLE_ENTITY_COLUMNS = [
  'identifier',
  'title',
  'status',
];
```

#### Step 2: Import Required Dependencies
```tsx
import StandardColumnManager from '@/shared/components/ui/StandardColumnManager';
import { useColumnManager } from '@/features/subscription-reports/hooks/useColumnManager';
import { ENTITY_COLUMN_DEFINITIONS, DEFAULT_VISIBLE_ENTITY_COLUMNS } from '../constants/entityColumnDefinitions';
```

#### Step 3: Add Column Manager Hook
```tsx
// Add with other hooks
const columnManager = useColumnManager({
  allColumns: ENTITY_COLUMN_DEFINITIONS.map(col => col.key),
  defaultVisibleColumns: DEFAULT_VISIBLE_ENTITY_COLUMNS,
  storageKey: 'entity-columns',
});

// Convert visible column keys to ColumnDefinition objects
const visibleColumnDefinitions = useMemo(() => {
  return columnManager.visibleColumns
    .map(key => ENTITY_COLUMN_DEFINITIONS.find(col => col.key === key))
    .filter((col): col is NonNullable<typeof col> => col !== undefined);
}, [columnManager.visibleColumns]);
```

#### Step 4: Add Views Button to Filter Bar
```tsx
<EnhancedFilterBar
  filters={legacyFilters}
  onSearch={handleSearch}
  searchQuery={filters.search || ''}
  onResetFilters={handleResetFilters}
  hasActiveFilters={hasActiveFilters}
  searchPlaceholder="Search..."
  total={total}
  page={1}
  perPage={items.length}
  activeView={viewMode}
  onViewChange={(view) => setViewMode(view as 'table' | 'card')}
  hideViewIcons={['accordion']}
  onViewsClick={columnManager.openColumnManager}  // ← Opens StandardColumnManager
/>
```

#### Step 5: Update Table Component to Filter Columns
```tsx
{viewMode === 'table' && items.length > 0 && (
  <EntityTableView 
    items={items} 
    onItemClick={handleItemClick}
    visibleColumns={columnManager.visibleColumns}  // ← Pass visible column keys
  />
)}
```

#### Step 6: Add StandardColumnManager Component
```tsx
{/* Column Manager - Add at end of page */}
<StandardColumnManager
  isOpen={columnManager.isColumnManagerOpen}
  onClose={columnManager.closeColumnManager}
  columns={ENTITY_COLUMN_DEFINITIONS}
  visibleColumns={visibleColumnDefinitions}
  savedViews={columnManager.savedViews}
  activeView={columnManager.activeView}
  onToggleColumn={columnManager.handleToggleColumn}
  onReorderColumns={columnManager.handleReorderColumns}
  onLoadView={columnManager.handleLoadView}
  onSaveView={columnManager.handleSaveView}
  onUpdateView={columnManager.handleUpdateView}
  onDeleteView={columnManager.handleDeleteView}
  onResetToDefault={columnManager.handleResetToDefault}
/>
```

#### Step 7: Update Table View Component
```tsx
// In EntityTableView.tsx
interface EntityTableViewProps {
  items: Entity[];
  onItemClick: (itemId: string) => void;
  visibleColumns?: string[];  // ← Add this prop
}

export const EntityTableView = ({ items, onItemClick, visibleColumns }: EntityTableViewProps) => {
  const allColumns = useMemo<ColumnDefinition<Entity>[]>(() => [
    { id: 'identifier', header: 'ID', ... },
    { id: 'title', header: 'Title', ... },
    // ... more columns
  ], []);

  // Filter columns based on visibility
  const columns = useMemo(() => {
    if (!visibleColumns) return allColumns;
    return allColumns.filter(col => visibleColumns.includes(col.id));
  }, [allColumns, visibleColumns]);

  return (
    <EnhancedDataTable
      data={items}
      columns={columns}  // ← Use filtered columns
      ...
    />
  );
};
```

### 3. Validates Implementation
After making changes:
- ✅ Runs TypeScript type checking
- ✅ Validates syntax
- ✅ Checks import paths
- ✅ Verifies hook usage
- ✅ Confirms filter bar structure

### 4. Generates Summary Report
```
✅ Successfully added column picker to 3 pages:

📄 src/features/project-management/pages/ProjectListPage.tsx
   ✅ Added imports
   ✅ Added column configuration (7 columns)
   ✅ Added useColumnVisibility hook
   ✅ Added ColumnSelector component
   ✅ Filtered table columns
   ✅ Positioned correctly in filter bar

📄 src/features/events/pages/EventListPage.tsx
   ✅ Added imports
   ✅ Added column configuration (5 columns)
   ✅ Added useColumnVisibility hook
   ✅ Added ColumnSelector component
   ✅ Filtered table columns
   ✅ Positioned correctly in filter bar

⚠️ WARNINGS:

📄 src/features/schedules/pages/ScheduleListPage.tsx
   ⚠️ Already has column picker - skipped
   
📊 SUMMARY:
─────────────────────────────────────────
Pages Processed: 3
✅ Successfully Updated: 2
⚠️ Skipped (Already Present): 1
❌ Failed: 0
```

## Standard Button Placement

### Correct Position in Filter Bar

The ColumnSelector (Views button) should be placed in this order:

```tsx
<div className="flex items-center gap-2">
  {/* 1. Filter Bar (left side) */}
  <div className="flex-1">
    <EnhancedFilterBar ... />
  </div>

  {/* 2. Action Buttons (right side) */}
  <div className="flex items-center gap-2 pr-4">
    
    {/* A. View Toggle (if table/card views exist) */}
    <Button variant="outline" size="sm">
      {viewIcon} {viewLabel}
    </Button>
    
    {/* B. Column Selector - "Views" button */}
    <ColumnSelector ... />
    
    {/* C. Advanced Filter button - MUST match Views button size */}
    <Button variant="outline" size="sm" className="h-9 px-4">
      <Filter className="h-4 w-4 mr-2" />
      Filter
    </Button>
    
  </div>
</div>
```

### Visual Layout
```
┌─────────────────────────────────────────────────────────────┐
│ [Search...] [Status ▼] [Priority ▼]  [🗂️ Cards] [⚙️ Views] [🔍 Filter] │
│ ← Filter Bar (left)                  → Action Buttons (right) │
└─────────────────────────────────────────────────────────────┘
```

## Column Configuration Detection

### Automatic Column Detection
The command analyzes the existing table to automatically generate column configuration:

#### From Column Definitions
```tsx
// If page has columns array like this:
const columns = [
  { accessorKey: 'name', header: 'Product Name' },
  { accessorKey: 'sku', header: 'SKU' },
  { accessorKey: 'price', header: 'Price' },
  { accessorKey: 'status', header: 'Status' },
]

// Auto-generates:
const defaultColumns: ColumnConfig[] = [
  { id: 'name', label: 'Product Name', visible: true, required: true }, // First column = required
  { id: 'sku', label: 'SKU', visible: true },
  { id: 'price', label: 'Price', visible: true },
  { id: 'status', label: 'Status', visible: true },
]
```

#### Automatic Logical Field Detection ⭐ NEW
The command automatically searches for and adds logical fields that should be part of the table but aren't currently displayed:

**Detection Process:**
1. **Analyzes Data Type/Interface** - Reads the TypeScript interface/type for the table data
2. **Compares with Existing Columns** - Identifies fields in the data type that aren't in column definitions
3. **Suggests Logical Fields** - Automatically adds common logical fields:
   - **Timestamps**: `createdAt`, `updatedAt`, `deletedAt`
   - **Identifiers**: `id`, `identifier`, `code`, `number`
   - **Status Fields**: `status`, `state`, `active`, `enabled`
   - **Audit Fields**: `createdBy`, `updatedBy`, `ownerId`
   - **Related Entities**: Fields ending in `Id` (e.g., `customerId`, `userId`) with resolved names
   - **Common Fields**: `name`, `title`, `description`, `email`, `phone`
   - **Metadata**: `tags`, `categories`, `notes`, `metadata`

**Example:**
```tsx
// Data type has these fields:
interface EmailContact {
  id: string
  email: string
  firstName: string
  lastName: string
  status: EmailContactStatus
  createdAt: Date
  updatedAt: Date
  leadScore: number
  openRate: number
  clickRate: number
  tags: string[]
  customerId?: string
  notes?: string
}

// Table currently only shows:
const columns = [
  { id: 'contact', header: 'Contact' },
  { id: 'email', header: 'Email' },
  { id: 'status', header: 'Status' },
]

// Command automatically adds missing logical fields:
const suggestedColumns = [
  // Existing columns (kept)
  { id: 'contact', title: 'Contact', visible: true, required: true },
  { id: 'email', title: 'Email', visible: true },
  { id: 'status', title: 'Status', visible: true },
  
  // Auto-detected logical fields (added)
  { id: 'id', title: 'ID', visible: false, category: 'System' },
  { id: 'leadScore', title: 'Lead Score', visible: false, category: 'Engagement' },
  { id: 'openRate', title: 'Open Rate', visible: false, category: 'Engagement' },
  { id: 'clickRate', title: 'Click Rate', visible: false, category: 'Engagement' },
  { id: 'tags', title: 'Tags', visible: false, category: 'Organization' },
  { id: 'createdAt', title: 'Created At', visible: false, category: 'Dates' },
  { id: 'updatedAt', title: 'Updated At', visible: false, category: 'Dates' },
  { id: 'notes', title: 'Notes', visible: false, category: 'Additional' },
]
```

**Field Categorization:**
- **System**: IDs, timestamps, audit fields
- **Basic Information**: Name, email, phone, address
- **Status**: Status, state, active flags
- **Engagement**: Metrics, scores, rates
- **Organization**: Tags, categories, lists
- **Dates**: Created, updated, deleted dates
- **Relations**: Related entity fields (customerId → Customer Name)
- **Additional**: Notes, metadata, custom fields

**Smart Field Naming:**
- Converts camelCase to Title Case: `leadScore` → `Lead Score`
- Handles abbreviations: `id` → `ID`, `sku` → `SKU`
- Resolves related entities: `customerId` → `Customer` (if customer data available)

#### Column Visibility Defaults
- **First column**: `required: true` (always visible, can't be hidden)
- **First 3-5 columns**: `visible: true` (shown by default)
- **Auto-detected fields**: `visible: false` (hidden by default, user can enable)
- **System fields** (id, timestamps): `visible: false` (hidden by default)

### Manual Column Configuration
You can override auto-detection by providing a configuration file:

```bash
/add-column-picker-to-pages src/features/projects/pages/ProjectListPage.tsx --config column-config.json
```

`column-config.json`:
```json
{
  "ProjectListPage": [
    { "id": "name", "label": "Project Name", "visible": true, "required": true },
    { "id": "status", "label": "Status", "visible": true },
    { "id": "owner", "label": "Owner", "visible": true },
    { "id": "dueDate", "label": "Due Date", "visible": true },
    { "id": "budget", "label": "Budget", "visible": false },
    { "id": "progress", "label": "Progress", "visible": false }
  ]
}
```

## LocalStorage Key Generation

The command automatically generates unique localStorage keys:

### Pattern
```
{feature-name}-{page-name}-columns
```

### Examples
- `project-management-project-list-columns`
- `subscription-management-customer-list-columns`
- `events-event-list-columns`
- `schedules-schedule-list-columns`

### Why Unique Keys Matter
- ✅ Each page maintains its own column preferences
- ✅ No conflicts between different tables
- ✅ User preferences persist across sessions
- ✅ Reset affects only that specific table

## Component Dependencies

### Required Components
The command ensures these components exist:

#### StandardColumnManager Component
```tsx
// Location:
src/shared/components/ui/StandardColumnManager.tsx

// This is the application-wide standard - DO NOT create feature-local copies
```

#### useColumnManager Hook
```tsx
// Location:
src/features/subscription-reports/hooks/useColumnManager.ts

// This is the application-wide standard hook
```

### Standard Components Only
⚠️ **IMPORTANT**: This command ONLY uses the application-wide standard components:
- `StandardColumnManager` - Side panel with saved views, global/personal views, and advanced column management
- `useColumnManager` - Hook for managing column visibility and saved views
- Column definitions file pattern - Centralized column metadata

**DO NOT** create feature-local copies or use alternative column management systems.

## Safety Features

### 1. Backup Before Modification
```
📦 Creating backup...
✅ Backed up to: .backups/2025-11-06-143022/ProjectListPage.tsx
```

### 2. Dry Run Mode
Preview changes without modifying files:
```
/add-column-picker-to-pages --dry-run <page-paths>
```

### 3. Skip Existing
Automatically skips pages that already have column pickers:
```
⚠️ src/features/products/pages/ProductListPage.tsx
   Already has ColumnSelector - skipping
```

### 4. Validation Checks
Before making changes:
- ✅ File exists
- ✅ Contains table component
- ✅ Has filter bar or can add one
- ✅ Valid TypeScript syntax
- ✅ Not already implemented

### 5. Rollback Support
If something goes wrong:
```bash
# Automatic rollback on error
❌ Error updating ProjectListPage.tsx
🔄 Rolling back from backup...
✅ Rollback complete
```

## Post-Implementation Checklist

After the command completes, verify:

### For Each Updated Page
- [ ] Page loads without errors
- [ ] Table displays correctly
- [ ] Views button appears in filter bar (blue button on the right)
- [ ] Clicking Views button opens **side panel** (not dropdown)
- [ ] Side panel has two tabs: "Saved Views" and "Add View"
- [ ] Can toggle column visibility in Add View tab
- [ ] Can reorder columns via drag-and-drop
- [ ] Can save custom views with names
- [ ] Can load saved views
- [ ] Can delete personal views (not global views)
- [ ] Column preferences persist after page refresh
- [ ] No TypeScript errors
- [ ] No console warnings

### Manual Testing Steps
1. **Open the page** - Verify it loads
2. **Click Views button** - Side panel should slide in from right
3. **Add View tab** - Use PowerMultiselect to toggle columns
4. **Drag to reorder** - Columns should reorder in real-time
5. **Save a view** - Enter name and description, save successfully
6. **Switch to Saved Views tab** - Your view should appear under "Personal Views"
7. **Load the saved view** - Columns should change to match the view
8. **Refresh page** - Column visibility should persist
9. **Click Reset to Default** - Columns should return to defaults

## Command Flags

### `--dry-run`
Preview changes without modifying files:
```
/add-column-picker-to-pages --dry-run <page-paths>
```

### `--feature-local`
Create feature-local copies instead of using shared components:
```
/add-column-picker-to-pages --feature-local <page-paths>
```

### `--config <file>`
Use custom column configuration:
```
/add-column-picker-to-pages --config column-config.json <page-paths>
```

### `--no-backup`
Skip backup creation (not recommended):
```
/add-column-picker-to-pages --no-backup <page-paths>
```

### `--force`
Force update even if column picker exists:
```
/add-column-picker-to-pages --force <page-paths>
```

### `--verbose`
Show detailed progress:
```
/add-column-picker-to-pages --verbose <page-paths>
```

### `--type <type-name>`
Manually specify the data type to analyze for logical fields:
```
/add-column-picker-to-pages --type EmailContact src/features/email-marketing/pages/ContactsPage.tsx
```

### `--no-auto-fields`
Skip automatic logical field detection:
```
/add-column-picker-to-pages --no-auto-fields <page-paths>
```

### `--suggest-only`
Show suggested logical fields without automatically adding them:
```
/add-column-picker-to-pages --suggest-only <page-paths>
```

Output:
```
📋 Suggested logical fields for ContactsPage:
   ✅ createdAt - Created At (Dates)
   ✅ updatedAt - Updated At (Dates)
   ✅ leadScore - Lead Score (Engagement)
   ✅ openRate - Open Rate (Engagement)
   ✅ clickRate - Click Rate (Engagement)
   ✅ tags - Tags (Organization)
   
❓ Add these fields? (y/n)
```

## Troubleshooting

### Page Doesn't Have Filter Bar
If the page doesn't have a filter bar:

```
⚠️ No filter bar found in ProjectListPage.tsx
❓ Would you like to add a standard filter bar? (y/n)
```

If yes, adds:
```tsx
<div className="bg-white rounded-lg border border-gray-200">
  <div className="flex items-center gap-2">
    <div className="flex-1">
      <EnhancedFilterBar
        total={data.length}
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        searchPlaceholder="Search..."
        onRefresh={refetch}
      />
    </div>
    <div className="flex items-center gap-2 pr-4">
      <ColumnSelector ... />
    </div>
  </div>
</div>
```

### Can't Detect Table Columns
If automatic detection fails:

```
⚠️ Could not auto-detect columns in ProjectListPage.tsx
📝 Please provide column configuration manually
```

Prompts for column information or uses generic default.

### Logical Fields Not Detected
If logical field detection doesn't find expected fields:

```
⚠️ Could not detect data type for ProjectListPage.tsx
💡 Tried to analyze: Project[] type
❓ Would you like to manually specify the data type? (y/n)
```

**Common reasons:**
- Data type is imported from external module
- Type is defined inline or inferred
- Complex generic types

**Workaround:**
- Manually specify data type with `--type` flag
- Or provide column config file with `--config`

### TypeScript Errors After Update
If TypeScript errors occur:

```
❌ TypeScript errors in ProjectListPage.tsx:
   Line 45: 'columnConfig' is used before being defined

🔄 Attempting to fix...
✅ Fixed: Moved columnConfig definition before usage
```

### Import Path Issues
If import paths are incorrect:

```
⚠️ Could not resolve import path for ColumnSelector
❓ Use relative or absolute import?
  1) Relative: ../../../shared/components/...
  2) Absolute: @/features/subscription-management/...
```

## Related Commands
- `/find-tables-without-column-picker` - Find tables that need column pickers
- `/make-page-full-width` - Make page use full screen width
- `/test-page-quick` - Quick smoke test after changes

## Reference Documentation
- `src/shared/design-system/components/standard-column-manager.md` - StandardColumnManager documentation
- `.kiro/steering/advanced-table-management.md` - Table management standards
- `src/features/project-management/pages/TasksPage.tsx` - Reference implementation (Tasks page)
- `src/features/project-management/constants/taskColumnDefinitions.ts` - Column definitions example
- `src/shared/components/ui/StandardColumnManager.tsx` - Component source
- `src/features/subscription-reports/hooks/useColumnManager.ts` - Hook source

## Success Criteria

A successful implementation includes:
- [x] Column definitions file created with proper metadata
- [x] **Logical fields automatically detected and added** ⭐ NEW
- [x] StandardColumnManager component added at end of page
- [x] useColumnManager hook integrated
- [x] Views button added to EnhancedFilterBar (onViewsClick prop)
- [x] Table component updated to accept visibleColumns prop
- [x] Table columns filtered based on visibility
- [x] LocalStorage persistence with unique key
- [x] Saved views functionality working
- [x] Column reordering via drag-and-drop
- [x] No TypeScript errors
- [x] No console warnings
- [x] Page loads and functions correctly

## Logical Field Detection Examples

### Example 1: Contact Table
**Data Type:**
```typescript
interface EmailContact {
  id: string
  email: string
  firstName: string
  lastName: string
  status: EmailContactStatus
  createdAt: Date
  updatedAt: Date
  leadScore: number
  openRate: number
  clickRate: number
  tags: string[]
  customerId?: string
}
```

**Existing Columns:** `contact`, `email`, `status`

**Auto-Detected Fields Added:**
- `id` (System)
- `leadScore` (Engagement)
- `openRate` (Engagement)
- `clickRate` (Engagement)
- `tags` (Organization)
- `createdAt` (Dates)
- `updatedAt` (Dates)
- `customerId` → `Customer` (Relations)

### Example 2: Product Table
**Data Type:**
```typescript
interface Product {
  id: string
  name: string
  sku: string
  price: number
  status: ProductStatus
  category: string
  createdAt: Date
  updatedAt: Date
  inventoryCount: number
  supplierId: string
}
```

**Existing Columns:** `name`, `sku`, `price`, `status`

**Auto-Detected Fields Added:**
- `id` (System)
- `category` (Organization)
- `inventoryCount` (Metrics)
- `createdAt` (Dates)
- `updatedAt` (Dates)
- `supplierId` → `Supplier` (Relations)

---

**Created**: 2025-11-06  
**Purpose**: Batch add column pickers to maintain consistency  
**Related**: `/find-tables-without-column-picker` command  
**Pattern**: Based on subscription module standardization

