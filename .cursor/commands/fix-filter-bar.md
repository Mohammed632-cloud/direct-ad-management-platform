---
name: fix-filter-bar
description: Fix filter bar on a single page to follow standard layout
---

# 🔧 Fix Filter Bar - Standardize Filter Bar Layout (Page-Level)

## Purpose

Audit and fix filter bar layouts on a **single page** to ensure they fit on one line on a 14-inch screen. This command enforces a standard filter bar pattern that prioritizes essential elements while relocating secondary actions elsewhere on the page.

**Note:** This is a **page-level** command. For module-level fixes, use `/fix-filter-bar-module [module-path]`.

---

## 📋 Usage

```
/fix-filter-bar [path-to-component]
```

**Examples:**
```
/fix-filter-bar src/features/email-marketing/components/templates/TemplateList.tsx
/fix-filter-bar src/features/events/pages/EventsPage.tsx
/fix-filter-bar src/automation/ui/pages/automation-dashboard/sections/IntegrationsTab.tsx
```

---

## 🎯 Filter Bar Standard Layout

A properly designed filter bar MUST fit on one line on a 14-inch screen (~1280px width). The layout is divided into three sections:

### Left Section (Filters)
1. **Search Input** - `w-40` (160px)
2. **Connected Filter Dropdowns** - Up to 3 filters, each `w-[140px]`
3. **Reset Button** - Compact icon-only when filters active

### Center Section (Pagination)
- **Paging Info** - `1-25 of 150` with prev/next buttons

### Right Section (Actions)
1. **Refresh Button** - Icon only `h-9 w-9 p-0` with `size="sm"`
2. **View Toggle Group** - Table and Card icons (2 buttons, `h-9 w-9 p-0` each) with `size="sm"`
3. **Views Button** - Column manager `h-9 px-4` with `size="sm"` and `variant="outline"`
4. **Filter Button** - Advanced filter panel `h-9 px-4` with `size="sm"` and `variant="outline"` ⚠️ **MUST match Views button size**

### Total Width Calculation
```
Left:   160px (search) + 3×140px (filters) + 36px (reset) = 616px
Center: ~150px (pagination with arrows)
Right:  36px (refresh) + 72px (views) + 60px (Views) + 80px (Filter) = 248px
Total:  ~1050px ✅ Fits on 14" screen (1280px with padding)
```

### Button Sizing Requirements ⚠️ CRITICAL

All buttons in the filter bar **MUST** use consistent sizing:

**Icon-Only Buttons:**
```tsx
<Button
  variant="outline"
  size="sm"
  className="h-9 w-9 p-0"  // Fixed size for icon buttons
>
  <RefreshCw className="h-4 w-4" />
</Button>
```

**Text Buttons (Views & Filter):**
```tsx
// Views Button
<Button
  variant="outline"
  size="sm"
  className="h-9 px-4"  // Same height, padding for text
>
  Views
</Button>

// Filter Button - MUST match Views button size
<Button
  variant="outline"
  size="sm"
  className="h-9 px-4"  // ⚠️ Same as Views button
>
  <Filter className="h-4 w-4 mr-2" />
  Filter
</Button>
```

**View Toggle Buttons:**
```tsx
<Button
  variant={activeView === 'table' ? 'default' : 'ghost'}
  size="sm"
  className="h-9 w-9 p-0 rounded-none"  // Icon-only, no border radius
>
  <List className="h-4 w-4" />
</Button>
```

**Common Mistakes:**
- ❌ Filter button missing `size="sm"` prop
- ❌ Filter button missing `h-9` height constraint
- ❌ Filter button using different padding than Views button
- ❌ Filter button missing `variant="outline"`

---

## ❌ Elements That Do NOT Belong in the Filter Bar

These elements must be **removed from the filter bar** and placed elsewhere:

| Element | Where to Move |
|---------|---------------|
| **Sort Button** | ❌ REMOVE - Sorting is done via column headers |
| **Export Button** | Move to page header/action bar (top of page) |
| **Import Button** | Move to page header/action bar (top of page) |
| **Select Button** | Move to bulk actions (appears when items selected) |
| **Gallery Button** | Move to page header or as modal trigger |
| **Star/Favorites Toggle** | Move to filter panel or as filter option |
| **Create/New Button** | Move to page header (primary action) |

---

## ✅ Standard Filter Bar Implementation

### Step 1: Use EnhancedFilterBar or SimpleFilterBar

```tsx
import { EnhancedFilterBar } from '@/shared/components/ui/EnhancedFilterBar'
// OR
import { SimpleFilterBar } from '@/shared/components/ui/SimpleFilterBar'
```

### Step 2: Configure the Filter Bar

```tsx
<EnhancedFilterBar
  // Core filters (max 3)
  searchQuery={searchQuery}
  onSearch={setSearchQuery}
  searchPlaceholder="Search..."
  filters={[
    {
      id: 'status',
      placeholder: 'All Status',
      type: 'select',
      value: statusFilter,
      options: STATUS_OPTIONS,
      onChange: setStatusFilter,
    },
    {
      id: 'category',
      placeholder: 'All Categories',
      type: 'select',
      value: categoryFilter,
      options: CATEGORY_OPTIONS,
      onChange: setCategoryFilter,
    },
  ]}
  hasActiveFilters={hasActiveFilters}
  onResetFilters={resetFilters}
  
  // Pagination
  total={total}
  page={page}
  setPage={setPage}
  perPage={perPage}
  
  // View controls
  activeView={activeView}
  onViewChange={setActiveView}
  hideViewIcons={['kanban', 'split']} // Hide unused views
  
  // Buttons
  onRefresh={handleRefresh}
  onViewsClick={openColumnPicker}
  onFilterClick={openAdvancedFilter}
  
  // DO NOT INCLUDE:
  // - onCreate (move to page header)
  // - onExport (move to page header)
  // - Sort controls (use column headers)
/>
```

### Step 3: Create a Proper Page Header for Actions

```tsx
{/* Page Header with Actions */}
<div className="flex items-center justify-between mb-6">
  <div>
    <h1 className="text-2xl font-semibold text-ocean-800">Templates</h1>
    <p className="text-sm text-gray-500">Manage your email templates</p>
  </div>
  
  {/* Action Buttons - Export/Import/Create go here */}
  <div className="flex items-center gap-2">
    <Button variant="outline" size="sm" onClick={handleExport}>
      <Download className="h-4 w-4 mr-2" />
      Export
    </Button>
    <Button variant="outline" size="sm" onClick={handleImport}>
      <Upload className="h-4 w-4 mr-2" />
      Import
    </Button>
    <Button className="bg-ocean-600 hover:bg-ocean-700" onClick={handleCreate}>
      <Plus className="h-4 w-4 mr-2" />
      New Template
    </Button>
  </div>
</div>
```

---

## 🔍 Audit Checklist

When running this command, check for these issues:

### Issue 1: Too Many Filter Dropdowns
```tsx
// ❌ BAD - More than 3 filters
filters={[status, category, type, priority, assignee, dateRange]}

// ✅ GOOD - Max 3 filters, rest go to advanced filter panel
filters={[status, category, type]}
// Additional filters in onFilterClick panel
```

### Issue 1b: Case Sensitivity in Filter Values (CRITICAL)
The `EnhancedFilterBar` component uses **lowercase `'all'`** to determine if a filter is "active" (highlighted with blue background):

```tsx
// Inside EnhancedFilterBar.tsx:
const hasSelection = singleFilter.value && singleFilter.value !== '' && singleFilter.value !== 'all'
//                                                                                          ^^^^^ lowercase!
```

**If you use uppercase `'ALL'`, the filter will appear highlighted even when showing "All Status"!**

```tsx
// ❌ BAD - Uppercase 'ALL' causes unwanted highlighting
{
  id: 'status',
  value: filters.status,  // 'ALL' - will be highlighted!
  options: [
    { value: 'ALL', label: 'All Status' },  // ❌ Wrong case
    { value: 'ACTIVE', label: 'Active' },
  ],
}

// ✅ GOOD - Use lowercase 'all' for the "show all" option
{
  id: 'status',
  value: filters.status === 'ALL' ? 'all' : filters.status,  // Convert for display
  options: [
    { value: 'all', label: 'All Status' },  // ✅ Lowercase
    { value: 'ACTIVE', label: 'Active' },
  ],
  onChange: (v: string) => setFilters(prev => ({ 
    ...prev, 
    status: v === 'all' ? 'ALL' : v  // Convert back for storage
  })),
}
```

**Quick Fix Pattern:**
```tsx
// When building filter options, always convert 'ALL' ↔ 'all':
const filterOptions = useMemo(() => [
  {
    id: 'status',
    placeholder: 'All Status',
    value: filters.status === 'ALL' ? 'all' : filters.status,
    options: [
      { value: 'all', label: 'All Status' },
      { value: 'DRAFT', label: 'Draft' },
      { value: 'ACTIVE', label: 'Active' },
    ],
    onChange: (v: string) => setFilters(prev => ({ 
      ...prev, 
      status: (v === 'all' ? 'ALL' : v) as StatusType 
    })),
  },
], [filters.status])
```

### Issue 2: Action Buttons in Filter Bar
```tsx
// ❌ BAD - Action buttons mixed with filters
<div className="filter-bar">
  <Search />
  <FilterDropdowns />
  <Button>Sort</Button>        {/* Move to column headers */}
  <Button>Select</Button>      {/* Move to bulk actions */}
  <Button>Export</Button>      {/* Move to page header */}
  <Button>Gallery</Button>     {/* Move to page header */}
  <Button>New Template</Button>{/* Move to page header */}
</div>

// ✅ GOOD - Only filter-related controls
<EnhancedFilterBar
  searchQuery={...}
  filters={...}
  activeView={...}
  onViewChange={...}
  onViewsClick={...}
  onFilterClick={...}
/>
```

### Issue 3: Custom Filter Bar Instead of Standard Component
```tsx
// ❌ BAD - Custom implementation with too many elements
<div className="flex items-center justify-between">
  <div className="flex items-center gap-3">
    <Search />
    <StatusFilter />
    <CategoryFilter />
    <SortDropdown />
    <FavoritesToggle />
  </div>
  <div className="flex items-center gap-2">
    <ViewModeToggle />
    <SelectButton />
    <ExportButton />
    <GalleryButton />
    <NewButton />
  </div>
</div>

// ✅ GOOD - Use standard component
<EnhancedFilterBar {...standardProps} />
```

### Issue 4: Duplicate View Controls
```tsx
// ❌ BAD - View icons appear in both SimpleFilterBar AND custom section
<SimpleFilterBar activeView={view} onViewChange={setView} />
<div className="mt-2">
  <Button onClick={() => setView('grid')}>Grid</Button>
  <Button onClick={() => setView('list')}>List</Button>
</div>

// ✅ GOOD - View icons only in filter bar
<EnhancedFilterBar activeView={view} onViewChange={setView} />
```

### Issue 4b: Missing Table or Card Views (CRITICAL)

**RULE:** Every page with a filter bar MUST implement BOTH table view and card view. The filter bar command MUST verify both views exist.

**How to verify:**
1. Check if `onViewChange` is provided to filter bar → Views are required
2. Search for conditional rendering: `activeView === 'table'` or `viewMode === 'table'`
3. Search for conditional rendering: `activeView === 'cards'` or `viewMode === 'cards'`
4. Verify table view uses `EnhancedDataTable` or proper table component
5. Verify card view uses grid/card layout component

```tsx
// ❌ BAD - Only one view implemented
const [viewMode, setViewMode] = useState<'cards'>('cards')
<EnhancedFilterBar 
  activeView="cards"
  onViewChange={setViewMode}  // View change provided but only one view exists!
/>
{viewMode === 'cards' && <CardView data={data} />}
// Missing table view!

// ❌ BAD - No view toggle at all
<SimpleFilterBar />  // No onViewChange = no views needed
// But page should have views for better UX

// ✅ GOOD - Both table and card views implemented
const [viewMode, setViewMode] = useState<'table' | 'cards'>('table')
<EnhancedFilterBar 
  activeView={viewMode}
  onViewChange={setViewMode}
  hideViewIcons={['kanban', 'split']}  // Only table and cards
/>
{viewMode === 'table' && (
  <EnhancedDataTable data={data} columns={columns} />
)}
{viewMode === 'cards' && (
  <CardGrid data={data} />
)}
```

**Automatic Detection Checklist:**
- [ ] Filter bar has `onViewChange` prop → MUST have both views
- [ ] Table view exists (`activeView === 'table'` conditional rendering)
- [ ] Card view exists (`activeView === 'cards'` conditional rendering)
- [ ] Both views display same data with full functionality
- [ ] NO accordion view (remove if present)

### Issue 5: Missing "Views" Button (Column Manager)

**RULE:** If the table has more columns than can fit on screen (requires horizontal scrolling), you MUST add a "Views" button to let users show/hide columns.

**How to detect:**
1. Check if the table component uses `overflow-x-auto` or `overflow-x-scroll`
2. Count the number of visible columns - if more than 6-7, likely needs column management
3. Look for fixed-width columns that add up to > 1200px

```tsx
// ❌ BAD - Table with many columns but no column manager
<div className="overflow-x-auto">
  <Table>
    {/* 10+ columns = horizontal scroll = needs Views button */}
  </Table>
</div>
<EnhancedFilterBar 
  /* ... no onViewsClick */
/>

// ✅ GOOD - Add Views button for column management
<EnhancedFilterBar 
  onViewsClick={() => setShowColumnPicker(true)}  // Opens column picker
/>

// And implement the column picker:
const [visibleColumns, setVisibleColumns] = useState<string[]>([...])
const [showColumnPicker, setShowColumnPicker] = useState(false)

{showColumnPicker && (
  <ColumnPickerModal
    columns={allColumns}
    visibleColumns={visibleColumns}
    onColumnsChange={setVisibleColumns}
    onClose={() => setShowColumnPicker(false)}
  />
)}
```

**Automatic Detection Checklist:**
- [ ] Table uses `overflow-x-auto` or similar → Add Views button
- [ ] Table has 7+ columns → Add Views button
- [ ] Total column width > 1200px → Add Views button
- [ ] Any column uses `min-w-[200px]` or wider → Likely needs Views button

### Issue 6: Missing "Filter" Button (Advanced Filters)

**RULE:** If a page has more than 3 filterable data fields, you MUST add a "Filter" button to open an advanced filter panel for the additional filters.

**How to detect:**
1. Look at the data model/type being displayed
2. Count all fields that could reasonably be filtered
3. If > 3, move extras to advanced filter panel

```tsx
// ❌ BAD - Data has many filterable fields but only inline filters
interface Template {
  status: string       // ✓ Inline filter
  category: string     // ✓ Inline filter  
  priority: string     // ✓ Inline filter (max 3)
  assignee: string     // ← Needs advanced filter panel
  createdDate: Date    // ← Needs advanced filter panel
  tags: string[]       // ← Needs advanced filter panel
  folder: string       // ← Needs advanced filter panel
}

<EnhancedFilterBar 
  filters={[status, category, priority]}  // Only 3 inline
  /* ❌ No onFilterClick = user can't filter by assignee, date, etc. */
/>

// ✅ GOOD - Add Filter button for advanced filtering
<EnhancedFilterBar 
  filters={[status, category, priority]}  // 3 inline
  onFilterClick={() => setShowAdvancedFilters(true)}  // Opens panel
/>

// Advanced filter panel with remaining fields:
{showAdvancedFilters && (
  <AdvancedFilterPanel
    filters={{
      assignee: advancedFilters.assignee,
      dateRange: advancedFilters.dateRange,
      tags: advancedFilters.tags,
      folder: advancedFilters.folder,
    }}
    onApply={(filters) => {
      setAdvancedFilters(filters)
      setShowAdvancedFilters(false)
    }}
    onClose={() => setShowAdvancedFilters(false)}
  />
)}
```

**Automatic Detection Checklist:**
Look at the entity/data model and count filterable fields:

| Field Type | Filterable? |
|------------|-------------|
| Status/State enum | ✓ Yes |
| Category/Type enum | ✓ Yes |
| Priority enum | ✓ Yes |
| Assignee/Owner (user) | ✓ Yes |
| Created/Updated date | ✓ Yes |
| Tags/Labels | ✓ Yes |
| Folder/Parent | ✓ Yes |
| Amount/Number ranges | ✓ Yes |
| Boolean flags (active, archived) | ✓ Yes |
| Free text (name, title) | Via Search |
| Description/Notes | Via Search |
| IDs, URLs | Usually No |

**Decision Matrix:**

| Filterable Fields | Action |
|-------------------|--------|
| 1-3 fields | All go inline in filter bar |
| 4-6 fields | 3 inline + Filter button for rest |
| 7+ fields | 3 inline + Filter button + consider saved views |

---

## 🛠️ Refactoring Guide

### Before: Overcrowded Filter Bar

```tsx
// ❌ PROBLEMATIC CODE
<div className="bg-white rounded-lg border border-gray-200">
  <div className="flex items-center gap-2">
    <div className="flex-1">
      <SimpleFilterBar
        searchQuery={filters.search}
        onSearch={(query) => setFilters(prev => ({ ...prev, search: query }))}
        filters={filterOptions}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        activeView={viewMode === 'grid' ? 'card' : 'table'}
        onViewChange={(view) => setViewMode(view === 'card' ? 'grid' : 'list')}
      />
    </div>

    {/* ❌ TOO MANY BUTTONS */}
    <div className="flex items-center gap-2 pr-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <ArrowUpDown className="h-4 w-4 mr-2" />
            Sort
          </Button>
        </DropdownMenuTrigger>
        {/* ... */}
      </DropdownMenu>

      <Button variant="outline" size="sm" onClick={() => setFilters(prev => ({ ...prev, showFavorites: !prev.showFavorites }))}>
        <Star className="h-4 w-4" />
      </Button>

      <div className="flex border border-gray-300 rounded-md">
        <Button variant={viewMode === 'grid' ? 'default' : 'ghost'} size="sm">
          <Grid className="h-4 w-4" />
        </Button>
        <Button variant={viewMode === 'list' ? 'default' : 'ghost'} size="sm">
          <List className="h-4 w-4" />
        </Button>
      </div>

      <Button variant="outline" size="sm" onClick={() => setIsSelectionMode(!isSelectionMode)}>
        <Check className="h-4 w-4 mr-1" />
        Select
      </Button>

      <Button variant="outline" size="sm" onClick={() => setShowExportImport(true)}>
        <Download className="h-4 w-4 mr-1" />
        Export
      </Button>

      <Button variant="outline" size="sm" onClick={() => setShowGallery(true)}>
        <Layout className="h-4 w-4 mr-1" />
        Gallery
      </Button>

      <Button className="bg-ocean-600 hover:bg-ocean-700" onClick={onCreate}>
        <Plus className="h-4 w-4 mr-1" />
        New Template
      </Button>
    </div>
  </div>
</div>
```

### After: Properly Structured Layout

```tsx
// ✅ REFACTORED CODE

{/* Page Header with Primary Actions */}
<div className="flex items-center justify-between mb-4">
  <div>
    <h1 className="text-2xl font-semibold text-ocean-800">Templates</h1>
    <p className="text-sm text-gray-500 mt-1">
      {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''}
      {hasActiveFilters && ` (filtered from ${templates.length})`}
    </p>
  </div>
  
  {/* Primary Actions - Export, Import, Create */}
  <div className="flex items-center gap-2">
    <Button 
      variant="outline" 
      size="sm" 
      onClick={() => setShowExportImport(true)}
    >
      <Download className="h-4 w-4 mr-2" />
      Export
    </Button>
    <Button 
      variant="outline" 
      size="sm" 
      onClick={() => setShowGallery(true)}
    >
      <Layout className="h-4 w-4 mr-2" />
      Gallery
    </Button>
    <Button 
      className="bg-ocean-600 hover:bg-ocean-700" 
      onClick={onCreate}
    >
      <Plus className="h-4 w-4 mr-2" />
      New Template
    </Button>
  </div>
</div>

{/* Compact Filter Bar - Fits on One Line */}
<EnhancedFilterBar
  // Search
  searchQuery={filters.search}
  onSearch={(query) => setFilters(prev => ({ ...prev, search: query }))}
  searchPlaceholder="Search templates..."
  
  // Filters (max 3)
  filters={[
    {
      id: 'status',
      placeholder: 'All Status',
      value: filters.status,
      options: STATUS_OPTIONS,
      onChange: (v) => setFilters(prev => ({ ...prev, status: v })),
    },
    {
      id: 'category',
      placeholder: 'All Categories',
      value: filters.category,
      options: CATEGORY_OPTIONS,
      onChange: (v) => setFilters(prev => ({ ...prev, category: v })),
    },
  ]}
  hasActiveFilters={hasActiveFilters}
  onResetFilters={resetFilters}
  compactResetButton={true}
  
  // Pagination
  total={templates.length}
  page={page}
  setPage={setPage}
  perPage={perPage}
  
  // View controls (table and cards only - no kanban/split/accordion)
  activeView={viewMode === 'grid' ? 'cards' : 'table'}
  onViewChange={(view) => setViewMode(view === 'cards' ? 'grid' : 'list')}
  hideViewIcons={['kanban', 'split']}
  
  // Standard buttons
  onRefresh={handleRefresh}
  onViewsClick={openColumnPicker}
  onFilterClick={() => setShowAdvancedFilters(true)}
/>

{/* Bulk Actions Bar - Only appears when items ARE selected */}
{selectedIds.size > 0 && (
  <div className="flex items-center justify-between p-3 bg-ocean-50 border border-ocean-200 rounded-lg">
    <div className="flex items-center gap-3">
      <Checkbox
        checked={selectedIds.size === filteredTemplates.length}
        onCheckedChange={toggleSelectAll}
      />
      <span className="text-sm font-medium text-ocean-800">
        {selectedIds.size} selected
      </span>
    </div>
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={handleBulkDuplicate}>
        <Copy className="h-4 w-4 mr-2" />
        Duplicate
      </Button>
      <Button variant="outline" size="sm" onClick={handleBulkArchive}>
        <Archive className="h-4 w-4 mr-2" />
        Archive
      </Button>
      <Button variant="outline" size="sm" className="text-error-600" onClick={handleBulkDelete}>
        <Trash2 className="h-4 w-4 mr-2" />
        Delete
      </Button>
      <Button variant="ghost" size="sm" onClick={clearSelection}>
        Cancel
      </Button>
    </div>
  </div>
)}
```

---

## 📦 Bulk Selection Pattern

### Table View
- Checkbox in **table header row** (first column) for "Select All"
- Checkbox in each **table row** for individual selection
- Bulk actions bar appears **only when items are selected**

### Card/Grid View
- Checkbox appears on **hover** (top-left corner of card)
- Checkbox stays visible when card is **selected**
- Clicking checkbox enables selection mode automatically
- NO standalone "Select All" bar - that goes in the bulk actions bar
- Bulk actions bar appears **only when items are selected**

```tsx
// ❌ WRONG - Always-visible "Select all" bar
<div className="p-3 bg-gray-50 border rounded-lg">
  <Checkbox /> Select all
</div>

// ✅ CORRECT - Bulk actions only when items selected
{selectedIds.size > 0 && (
  <div className="p-3 bg-ocean-50 border-ocean-200 rounded-lg">
    <Checkbox /> {selectedIds.size} selected
    <Button>Delete</Button>
    <Button>Cancel</Button>
  </div>
)}
```

### Card Checkbox Pattern
```tsx
// Checkbox visible on hover OR when selected
<div className={`absolute top-3 left-3 transition-opacity ${
  isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
}`}>
  <Checkbox
    checked={isSelected}
    onCheckedChange={() => {
      toggleSelect(item.id)
      setIsSelectionMode(true)  // Auto-enable selection mode
    }}
  />
</div>
```

---

## 📐 Width Reference for 14" Screen

| Element | Width | Notes |
|---------|-------|-------|
| Search Input | 160px | `w-40` |
| Filter Dropdown | 140px | `w-[140px]` or `min-w-[140px]` |
| Reset Button | 36px | Icon only `w-9` |
| Pagination | ~150px | With arrows |
| Refresh Button | 36px | `h-9 w-9 p-0` with `size="sm"` |
| View Toggle (3 icons) | 108px | 3 × 36px (`h-9 w-9 p-0` each) |
| Views Button | ~80px | `h-9 px-4` with `size="sm"` and `variant="outline"` |
| Filter Button | ~80px | `h-9 px-4` with `size="sm"` and `variant="outline"` ⚠️ **Same size as Views button** |
| **Available Width** | **~1050px** | Fits 1280px screen |

### If You Need More Filters

If a page genuinely needs more than 3 filters:

1. **Use Advanced Filter Panel** - Move extra filters to `onFilterClick` panel
2. **Use Multi-select** - Combine related filters into one multi-select
3. **Use Saved Views** - Let users save filter combinations

```tsx
// Example: Combining filters
// Instead of: Status + Priority + Type (3 filters)
// Use: Status + "Type & Priority" combined multi-select (2 filters)
```

---

## 🔗 Related Files

- `src/shared/components/ui/EnhancedFilterBar.tsx` - Primary filter bar component
- `src/shared/components/ui/SimpleFilterBar.tsx` - Lightweight alternative
- `src/shared/components/ui/SearchInput.tsx` - Search component
- `src/shared/components/ui/PowerMultiselect.tsx` - Multi-select filter

## 🔄 Enhanced Auto-Fixes

This command now automatically:

### 1. Spacing Fixes
- Detects and fixes spacing issues in filter bars
- Converts hardcoded padding/margin to design tokens
- Standardizes gap values
- Uses patterns from `/fix-spacing-layout`

### 2. "All" Option Detection
- Detects filters missing "All" option
- Adds "All" option automatically
- Handles case sensitivity ('all' vs 'ALL')
- Updates default filter values
- Uses patterns from `/add-filter-all-option`

### 3. Import Path Fixes
- Fixes broken import paths for filter components
- Updates relative to absolute imports
- Removes unused imports
- Uses patterns from `/fix-import-paths`

### 4. View Mode Integration
- Verifies both table and card views exist
- Adds missing view implementations
- Ensures view toggle is in filter bar
- Uses patterns from `/implement-view-modes`

---

## 📋 Summary Checklist

When fixing a filter bar, verify:

### Core Filter Bar Structure
- [ ] Uses `EnhancedFilterBar` or `SimpleFilterBar` component
- [ ] Maximum 3 filter dropdowns inline
- [ ] Search input is present
- [ ] Pagination with prev/next buttons
- [ ] View toggle (table and card views - both MUST exist)
- [ ] Total width under 1050px

### View Implementation (CRITICAL)
- [ ] **Table view MUST exist** - Verify `activeView === 'table'` renders a proper table (EnhancedDataTable or similar)
- [ ] **Card view MUST exist** - Verify `activeView === 'cards'` renders a card/grid layout
- [ ] Both views display the same data with full functionality (selection, actions, etc.)
- [ ] View state is managed properly (useState with 'table' | 'cards')
- [ ] View toggle buttons are present in filter bar when onViewChange is provided
- [ ] NO accordion view - Remove any accordion view implementations

### Case Sensitivity (CRITICAL)
- [ ] Filter "all" values use **lowercase `'all'`** not `'ALL'`
- [ ] If storing as uppercase, convert: `value === 'ALL' ? 'all' : value`
- [ ] On change, convert back: `v === 'all' ? 'ALL' : v`
- [ ] Verify no unwanted blue highlighting on default filter state

### Views Button (Column Manager)
- [ ] If table has 7+ columns → Add `onViewsClick`
- [ ] If table requires horizontal scroll → Add `onViewsClick`
- [ ] If total column width > 1200px → Add `onViewsClick`
- [ ] Column picker modal implemented if Views button present

### Filter Button (Advanced Filters)
- [ ] Count all filterable fields in data model
- [ ] If 4+ filterable fields → Add `onFilterClick`
- [ ] Advanced filter panel implemented for extra filters
- [ ] Consider saved views for 7+ filterable fields
- [ ] **Filter button size matches Views button** - Both use `size="sm"`, `h-9 px-4`, `variant="outline"` ⚠️ **CRITICAL**

### Removed/Relocated Elements
- [ ] NO Sort button (sorting via column headers)
- [ ] NO Select button in filter bar (use bulk actions bar)
- [ ] NO Export/Import buttons (move to page header)
- [ ] NO Gallery button (move to page header)
- [ ] NO Create/New button (move to page header)

### Enhanced Features (Auto-Fix)
- [ ] **Spacing issues detected and fixed** - Uses `/fix-spacing-layout` patterns
- [ ] **"All" option added if missing** - Uses `/add-filter-all-option` patterns
- [ ] **Import paths fixed** - Uses `/fix-import-paths` patterns
- [ ] **View modes verified** - Integrates with `/implement-view-modes` checks

---

## 🔄 Quick Decision Flow

```
START
  │
  ├─ Does table have 7+ columns or horizontal scroll?
  │    └─ YES → Add onViewsClick (Views button)
  │
  ├─ Count filterable fields in data model:
  │    ├─ 1-3 fields → All inline, no Filter button needed
  │    ├─ 4-6 fields → 3 inline + Add onFilterClick (Filter button)
  │    └─ 7+ fields → 3 inline + Filter button + consider saved views
  │
  ├─ Check filter values:
  │    └─ Using 'ALL'? → Convert to lowercase 'all' for EnhancedFilterBar
  │
  └─ Verify no action buttons in filter bar
       └─ Move Export/Import/Create/Gallery to page header
```

---

**Ready to fix filter bars!** Run `/fix-filter-bar [path]` to standardize any page's filter bar. 🚀

