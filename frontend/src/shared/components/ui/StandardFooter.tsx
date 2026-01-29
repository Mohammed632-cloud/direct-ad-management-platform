import React from 'react'
import EnhancedTableFooter from './EnhancedTableFooter'

export interface StandardFooterProps {
  currentPage: number
  totalPages: number
  totalItems: number
  pageSize: number
  pageSizeOptions?: number[]
  onPageChange: (page: number) => void
  onPageSizeChange?: (pageSize: number) => void

  selectedCount?: number
  onClearSelection?: () => void

  hasActiveFilters?: boolean
  onResetFilters?: () => void

  onRefresh?: () => void
  onExport?: () => void
  isRefreshing?: boolean
  isExporting?: boolean

  showPageSizeSelector?: boolean
  showJumpToPage?: boolean
  showExportButton?: boolean
  showRefreshButton?: boolean
  showSelectionInfo?: boolean
  showFilterReset?: boolean
  resetLabel?: string

  className?: string
}

export const StandardFooter: React.FC<StandardFooterProps> = (props) => {
  return (
    <EnhancedTableFooter
      {...props}
      variant={undefined}
    />
  )
}

export default StandardFooter


