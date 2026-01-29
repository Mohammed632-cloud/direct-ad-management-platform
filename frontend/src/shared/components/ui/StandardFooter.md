# StandardFooter

A standardized data table footer used on the Products page. Provides items count, pagination, selection info, filter reset, and action buttons with correct justification.

## Import

```tsx
import { StandardFooter } from '@/shared/components/ui/StandardFooter'
```

## Usage

```tsx
<StandardFooter
  currentPage={currentPage}
  totalPages={totalPages}
  totalItems={totalItems}
  pageSize={pageSize}
  onPageChange={setCurrentPage}
  onPageSizeChange={setPageSize}
  selectedCount={selectedCount}
  onClearSelection={() => setSelectedCount(0)}
  hasActiveFilters={hasActiveFilters}
  onResetFilters={handleResetFilters}
  onRefresh={handleRefresh}
  onExport={handleExport}
  isRefreshing={isRefreshing}
  isExporting={isExporting}
  resetLabel="Column Reset"
/>
```

## Props

- **currentPage**: number (required)
- **totalPages**: number (required)
- **totalItems**: number (required)
- **pageSize**: number (required)
- **pageSizeOptions**: number[]
- **onPageChange**: (page: number) => void (required)
- **onPageSizeChange**: (pageSize: number) => void
- **selectedCount**: number
- **onClearSelection**: () => void
- **hasActiveFilters**: boolean
- **onResetFilters**: () => void
- **onRefresh**: () => void
- **onExport**: () => void
- **isRefreshing**: boolean
- **isExporting**: boolean
- **showPageSizeSelector**: boolean
- **showJumpToPage**: boolean
- **showExportButton**: boolean
- **showRefreshButton**: boolean
- **showSelectionInfo**: boolean
- **showFilterReset**: boolean
- **resetLabel**: string
- **className**: string

## Notes

- Mirrors the final Products page footer behavior and layout.
- Internally uses `EnhancedTableFooter` with the default variant and standardized defaults.

