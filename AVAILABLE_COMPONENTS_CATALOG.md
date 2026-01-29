# Available Components Catalog

**⚠️ CRITICAL: CHECK THIS FILE BEFORE CREATING ANY NEW COMPONENT**

This catalog lists all available shared components. Always use these instead of creating duplicates.

## 📊 Data Display Components

### Tables
- ✅ `CompactDataTable` - Compact table with sorting, filtering, pagination
- ✅ `advanced-table/` - Full-featured data table system
- ✅ `StandardFooter` - Standardized table footer with pagination
- ✅ `EnhancedTableFooter` - Enhanced table footer
- ✅ `CompactTableFooter` - Compact footer variant

### Table Features
- ✅ `ColumnSelector` - Column visibility management
- ✅ `CompactColumnSelector` - Compact column selector
- ✅ `StandardColumnManager/` - Complete column management system
- ✅ `ColumnHeaderDropdown` - Column header actions
- ✅ `ColumnTooltip` - Column header tooltips
- ✅ `ColumnVisibilityDialog` - Column visibility dialog
- ✅ `DateColumnHeader` - Date column headers
- ✅ `SortPresetsDropdown` - Sorting presets

### Cards & Lists
- ✅ `card` - Basic card component
- ✅ `ProductCard` - Product display card
- ✅ `accordion` - Accordion/collapse component
- ✅ `AccordionSectionHeader` - Accordion section headers
- ✅ `StandardAccordionView` - Standard accordion pattern

## 🎯 Form Components

### Input Fields
- ✅ `input` - Basic input component
- ✅ `FloatingLabelInput` - Input with floating label
- ✅ `FloatingLabelValidatedInput` - Validated floating label input
- ✅ `ValidatedInput` - Input with validation
- ✅ `SearchInput` - Search input component
- ✅ `EnhancedSearchInput` - Enhanced search with features
- ✅ `FloatingLabelSearchInput` - Search with floating label

### Select & Dropdowns
⚠️ **See [Dropdown Design Standards](src/shared/design-system/guides/DROPDOWN_DESIGN_STANDARDS.md) - NO text wrapping allowed**

- ✅ `select` - Basic select component (min-w: 180px)
- ✅ `SimpleSelect` - Simplified select (min-w: 180px)
- ✅ `FloatingLabelSelect` - Select with floating label (full-width)
- ✅ `FloatingSelect` - Floating select variant
- ✅ `SimpleFloatingSelect` - Simple floating select
- ✅ `EditableSelect` - Editable select field

### Multi-Select Components
⚠️ **See [Dropdown Design Standards](src/shared/design-system/guides/DROPDOWN_DESIGN_STANDARDS.md) - NO text wrapping allowed**

- ✅ `PowerMultiselect` - Full-featured multi-select
- ✅ `SimpleMultiSelect` - Basic multi-select (min-w: 180px for filter variant)
- ✅ `FloatingMultiSelect` - Multi-select with floating label
- ✅ `SafeMultiSelect` - Multi-select with error handling

### Text & Other Inputs
- ✅ `textarea` - Basic textarea
- ✅ `FloatingLabelTextarea` - Textarea with floating label
- ✅ `checkbox` - Checkbox component
- ✅ `switch` - Toggle switch
- ✅ `radio-group` - Radio button group
- ✅ `slider` - Slider input

### Date & Time Inputs
- ⭐ `BetterDatePicker` - **[STANDARD]** Professional date picker
  - ✅ Smart positioning (auto above/below)
  - ✅ Never gets cut off
  - ✅ Full design tokens integration
  - ✅ Ocean theme styling
  - ✅ Lightweight & fast
  - 📖 [Full Documentation](src/shared/components/ui/BetterDatePicker.md)
  - 🔧 `import { BetterDatePicker } from '@/shared/components/ui/BetterDatePicker'`
- ⚠️ `calendar` - **[DEPRECATED]** Use BetterDatePicker instead
- ⚠️ `date-picker` - **[DEPRECATED]** Use BetterDatePicker instead
- ⚠️ `HorizontalCalendar` - **[DEPRECATED]** Use BetterDatePicker instead
- ✅ `HorizontalMonthPicker` - Month picker (for special cases)

### Form Helpers
- ✅ `FormField` - Standard form field wrapper
- ✅ `SmartFormField` - Intelligent form field
- ✅ `AutoFormField` - Automatic form field generator
- ✅ `FormSection` - Form section grouping
- ✅ `label` - Form label component

## 🎬 Action Components

### Buttons
- ✅ `button` - Base button component
- ✅ `TriggerButton` - Trigger/action button
- ✅ `CalculateButton` - Calculate action button
- ✅ `CloseButton` - Close/dismiss button
- ✅ `ResetButton` - Reset action button
- ✅ `CopyButton` - Copy to clipboard button

## 🎨 UI Components

### Navigation
- ✅ `tabs` - Tab navigation
- ✅ `ComponentCategoryTabBar` - Category tabs
- ✅ `GradientTabBar` - Gradient-styled tabs
- ✅ `Breadcrumb` - Breadcrumb navigation
- ✅ `Pagination` - Pagination component

### Overlays & Dialogs
- ✅ `dialog` - Base dialog component
- ✅ `ConfirmDialog` - Confirmation dialog
- ✅ `ConfirmationDialog` - Alternative confirmation
- ✅ `sheet` - Side sheet/panel
- ✅ `popover` - Popover component
- ✅ `dropdown-menu` - Dropdown menu

### Specialized Dialogs
- ✅ `AdvancedBulkUpdateDialog/` - Advanced bulk update system
- ✅ `ProductBulkUpdateDialog/` - Product bulk updates
- ✅ `SimpleBatchUpdateDialog` - Simple batch updates
- ✅ `ProductScheduleBulkUpdateDialog` - Schedule bulk updates
- ✅ `ProductScheduleAssignmentDialog` - Schedule assignment
- ✅ `ScheduleCascadeDialog` - Cascade scheduling
- ✅ `ImpactPreviewDialog` - Impact preview
- ✅ `ExportDialog` - Export functionality
- ✅ `ImportDialog` - Import functionality
- ✅ `ColumnVisibilityDialog` - Column visibility

### Feedback & Status
- ✅ `toast` / `toaster` - Toast notifications
- ✅ `alert` - Alert component
- ✅ `badge` - Badge/chip component
- ✅ `SelectedChipsList` - Selected items chips
- ✅ `SortableChip` - Sortable chip component
- ✅ `progress` - Progress bar
- ✅ `Spinner` - Loading spinner
- ✅ `NewLoader` - Full-page loading spinner
- ✅ `skeleton` - Skeleton loader
- ✅ `SkeletonLoader` - Enhanced skeleton loader
- ✅ `BulkOperationFeedback` - Bulk operation feedback

### Empty States
- ⭐ `EmptyState` - **[NEW]** Base empty state component
  - ✅ Customizable icon, title, description
  - ✅ Primary and secondary actions
  - ✅ Follows design tokens
  - 🔧 `import { EmptyState } from '@/shared/components/ui/EmptyState'`
- ✅ `EmptySearchResults` - No search results state
- ✅ `EmptyFilteredResults` - No filter matches state
- ✅ `EmptyData` - Generic no data state
- ✅ `EmptyInbox` - All caught up state
- ✅ `EmptyStateWithIllustration` - Empty state with custom illustration
- ✅ `CompactEmptyState` - Minimal empty state

### Tooltips & Info
- ✅ `tooltip` - Full-featured tooltip
- ✅ `simple-tooltip` - Basic tooltip
- ✅ `AutoTooltip` - Automatic tooltip

## 🔍 Filter & Search Components

### Filter Systems
- ✅ `EnhancedFilterBar` - Full-featured filter bar
- ✅ `StandardFilterBar` - Standard filter bar
- ✅ `SimpleFilterBar` - Simple filter bar
- ✅ `RateAnalyzerFilterBar` - Rate analyzer filters
- ✅ `FilterDropdown` - Filter dropdown component

### Search Components
- ✅ `SearchInput` - Standard search
- ✅ `EnhancedSearchInput` - Enhanced search
- ✅ `FloatingLabelSearchInput` - Floating label search

## 🧩 Specialized Components

### Product Management
- ✅ `ProductSelector` - Product selection component
- ✅ `ProductCard` - Product card display
- ✅ `ProductScheduleAssignmentDialog` - Schedule assignment

### Asset & Schedule Management
- ✅ `AssetScheduleLinker` - Link assets to schedules
- ✅ `SharedScheduleIndicator` - Shared schedule indicator
- ✅ `DateTypeIndicator` - Date type indicator

### Dual Panel & Selection
- ✅ `DualPanelSelector` - Dual panel selection UI
- ✅ `UndoRedoPanel` - Undo/redo functionality

### Image Components
- ⭐ `OptimizedImage` - **[STANDARD]** Optimized image loading with lazy loading, responsive srcset, placeholders, error handling
  - 📦 **Variants:** `OptimizedImage`, `AvatarImage`, `AdImage`, `ThumbnailImage`, `HeroImage`, `ImageGrid`
  - 🔧 `import { OptimizedImage, AvatarImage } from '@/shared/components/ui/OptimizedImage'`

### File Operations
- ✅ `FileUpload` - File upload component

### Documentation & Help
- ✅ `DocumentationLink` - Documentation links

## 🔐 Security & Routing Components

### Route Protection
- ⭐ `ProtectedRoute` - **[STANDARD]** Route guard with auth and permission checks
  - ✅ Authentication check
  - ✅ Permission-based access control
  - ✅ Role-based access control
  - ✅ Custom fallback UI with design tokens
  - ✅ Automatic redirect
  - 🔧 `import { ProtectedRoute } from '@/shared/components/routing/ProtectedRoute'`
  - 📖 Usage: Wrap routes that require authentication or specific permissions

## 🎯 Layout Components

### Headers
- ✅ `PageHeader` - Standard page header
- ✅ `PageContextHeader` - Page with context header
- ✅ `ModalContextHeader` - Modal context header
- ✅ `SideContextHeader` - Side panel header

### Other Layout
- ✅ `DropdownSection` - Dropdown section divider
- ✅ `WizardProgressIndicator` - Wizard step progress
- ✅ `ToggleRow` - Toggle row component

## 🛡️ Error Handling

### Error Boundaries
- ⭐ `FeatureErrorBoundary` - **[STANDARD]** Feature-level error boundary
  - ✅ Error isolation at feature level
  - ✅ Retry mechanism with exponential backoff
  - ✅ Analytics integration support
  - ✅ Security-aware error handling
  - ✅ Full design tokens integration
  - ✅ Multiple fallback variants
  - 🔧 `import { FeatureErrorBoundary } from '@/shared/components/error-boundaries'`
  - 📖 Location: `src/shared/components/error-boundaries/`
- ✅ `MinimalErrorFallback` - Compact error display
- ✅ `DetailedErrorFallback` - Full-page error display
- ⚠️ `ErrorBoundary` - Legacy error boundary (use FeatureErrorBoundary instead)

### Error Display Components
- ⭐ `ErrorDisplay` - **[NEW]** Error display with actions
  - ✅ Retry, Go Back, Go Home actions
  - ✅ Show/hide technical details
  - ✅ User-friendly error messages by type
  - 🔧 `import { ErrorDisplay } from '@/shared/components/ui/ErrorDisplay'`
- ✅ `InlineError` - Compact inline error message
- ✅ `FieldError` - Form field error display
- ✅ `FullPageError` - Full-page error display
- ✅ `ToastError` - Toast-style error notification

## ⚡ Performance Components

### Virtual Scrolling
- ⭐ `VirtualScrollTable` - **[NEW]** Virtual scrolling for large lists
  - ✅ Renders only visible items for optimal performance
  - ✅ Configurable item height, overscan, threshold
  - ✅ Automatic fallback for small lists
  - ✅ Maintains 60fps with 1000+ items
  - 🔧 `import { VirtualScrollTable } from '@/shared/components/ui/VirtualScrollTable'`
- ✅ `useVirtualScroll` - Hook for custom virtual scroll implementations
- ✅ `VirtualScrollWrapper` - Wrapper for existing tables
- ✅ `VirtualScrollStats` - Debug stats (development only)

## 📖 Documentation Files

Several components have documentation:
- 📄 `DualPanelSelector.md` - Dual panel selector guide
- 📄 `ProductSelector.md` - Product selector guide
- 📄 `StandardFooter.md` - Standard footer guide

---

## ⭐ Featured Standard Components

### BetterDatePicker - The Standard Date Picker

**Why it's the standard:**
- ✅ Built from scratch - no external library complexity
- ✅ Smart auto-positioning - never cuts off
- ✅ 100% design tokens - perfect ocean theme integration
- ✅ Lightweight & maintainable
- ✅ Works everywhere - guaranteed positioning

**Migration from old components:**
```tsx
// ❌ OLD (deprecated)
import { DatePicker } from '@/shared/components/ui/date-picker'

// ✅ NEW (standard)
import { BetterDatePicker } from '@/shared/components/ui/BetterDatePicker'
```

**Used in:**
- CreateSubscriptionPage (4 instances)
- ProductionJobDetailPage
- Growing across the app...

---

## ⚡ Usage Guidelines

### Before Creating a Component:

1. **Search this catalog** for existing components
2. **Check the actual files** in `src/shared/components/ui/`
3. **Review similar patterns** in existing components
4. **Consider composition** - combine existing components
5. **Only create new** if absolutely necessary

### Finding Components:

```bash
# Search for a component
ls src/shared/components/ui/ | grep -i "keyword"

# View component code
cat src/shared/components/ui/ComponentName.tsx
```

### Import Pattern:

```tsx
// Import from shared UI
import { Button, Input, Card } from '@/shared/components/ui';

// Or specific imports
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
```

---

**🚨 REMEMBER: If it's not in this catalog, check the actual directory before creating. This list may not be complete but should cover 90% of needs.**

