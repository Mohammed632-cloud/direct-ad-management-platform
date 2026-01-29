import React from 'react'
import { Button } from './button'
import { ChevronLeft, ChevronRight, RotateCcw, Download, RefreshCw } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'

interface CompactTableFooterProps {
  // Pagination
  currentPage: number
  totalPages: number
  totalItems: number
  pageSize: number
  pageSizeOptions?: number[]
  onPageChange: (page: number) => void
  onPageSizeChange?: (pageSize: number) => void
  
  // Selection
  selectedCount?: number
  onClearSelection?: () => void
  
  // Filters
  hasActiveFilters?: boolean
  onResetFilters?: () => void
  
  // Actions
  onRefresh?: () => void
  onExport?: () => void
  isRefreshing?: boolean
  isExporting?: boolean
  
  // Styling
  className?: string
}

export const CompactTableFooter: React.FC<CompactTableFooterProps> = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  pageSizeOptions = [10, 25, 50, 100],
  onPageChange,
  onPageSizeChange,
  selectedCount = 0,
  onClearSelection,
  hasActiveFilters = false,
  onResetFilters,
  onRefresh,
  onExport,
  isRefreshing = false,
  isExporting = false,
  className = ''
}) => {
  const startItem = (currentPage - 1) * pageSize + 1
  const endItem = Math.min(currentPage * pageSize, totalItems)
  
  const hasNextPage = currentPage < totalPages
  const hasPreviousPage = currentPage > 1

  return (
    <div className={`flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50 text-sm ${className}`}>
      {/* Left - Items Count */}
      <div className="flex items-center gap-3">
        <span className="text-gray-700">
          {totalItems > 0 ? (
            `${startItem}-${endItem} of ${totalItems.toLocaleString()}`
          ) : (
            'No results'
          )}
        </span>
        
        {selectedCount > 0 && (
          <span className="text-blue-600 font-medium">
            ({selectedCount} selected)
          </span>
        )}
      </div>

      {/* Center - Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={!hasPreviousPage}
            className="h-7 w-7 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <span className="px-2 text-gray-700">
            {currentPage} of {totalPages}
          </span>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={!hasNextPage}
            className="h-7 w-7 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Right - Controls */}
      <div className="flex items-center gap-2">
        {/* Page Size */}
        {onPageSizeChange && (
          <Select value={pageSize.toString()} onValueChange={(value) => onPageSizeChange(Number(value))}>
            <SelectTrigger className="w-16 h-7 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {/* Action Buttons */}
        {hasActiveFilters && onResetFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetFilters}
            className="h-7 px-2 text-xs"
          >
            <RotateCcw className="h-3 w-3" />
          </Button>
        )}

        {onRefresh && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="h-7 px-2 text-xs"
          >
            <RefreshCw className={`h-3 w-3 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        )}

        {onExport && totalItems > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onExport}
            disabled={isExporting}
            className="h-7 px-2 text-xs"
          >
            <Download className={`h-3 w-3 ${isExporting ? 'animate-pulse' : ''}`} />
          </Button>
        )}
      </div>
    </div>
  )
}

export default CompactTableFooter
