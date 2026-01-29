import { useCallback, useRef } from 'react'
import { SortConfig } from '../types/table.types'

interface UseTableEventsProps<T> {
  enableSelection: boolean
  onRowClick?: (row: T) => void
  onRowDoubleClick?: (row: T) => void
  onRowSelect?: (selectedData: T[]) => void
  onBulkAction?: (actionId: string, selectedData: T[], inputValue?: string) => void
  onSort?: (sortConfig: SortConfig[]) => void
  selection: {
    selectedRows: Set<string | number>
    setSelectedRows: (rows: Set<string | number>) => void
  }
  setSortConfig: (config: SortConfig[] | ((prev: SortConfig[]) => SortConfig[])) => void
}

interface UseTableEventsReturn<T> {
  handleRowClick: (row: T, index: number, event?: React.MouseEvent) => void
  handleRowDoubleClick: (row: T, index: number, event?: React.MouseEvent) => void
  handleSelectAll: () => void
  handleBulkAction: (actionId: string, selectedData: T[], inputValue?: string) => void
  handleSort: (columnId: string) => void
}

/**
 * Custom hook for managing table event handlers
 * Extracted from EnhancedDataTable for better separation of concerns
 */
export const useTableEvents = <T extends Record<string, unknown>>({
  enableSelection,
  onRowClick,
  onRowDoubleClick,
  onRowSelect,
  onBulkAction,
  onSort,
  selection,
  setSortConfig
}: UseTableEventsProps<T>): UseTableEventsReturn<T> => {
  
  // Timer ref to handle click delay (for double-click detection)
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null)
  
  // Handle row click with keyboard support
  const handleRowClick = useCallback((row: T, index: number, event?: React.MouseEvent) => {
    // Check if click was on an interactive element (including checkboxes)
    const target = event?.target as HTMLElement
    if (target?.closest('button') || target?.closest('input') || target?.closest('select')) {
      return // Don't handle row actions if clicking on interactive elements
    }
    
    // If double-click handler exists, delay single-click to allow double-click detection
    if (onRowDoubleClick) {
      // Clear any existing timer
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current)
      }
      
      // Delay single-click by 250ms to allow for double-click
      clickTimerRef.current = setTimeout(() => {
        onRowClick?.(row)
        clickTimerRef.current = null
      }, 250)
    } else {
      // No double-click handler, execute immediately
      onRowClick?.(row)
    }
  }, [onRowClick, onRowDoubleClick])

  // Handle row double-click
  const handleRowDoubleClick = useCallback((row: T, index: number, event?: React.MouseEvent) => {
    // Check if double-click was on an interactive element
    const target = event?.target as HTMLElement
    if (target?.closest('button') || target?.closest('input') || target?.closest('select')) {
      return // Don't handle row actions if double-clicking on interactive elements
    }
    
    // Cancel the pending single-click
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current)
      clickTimerRef.current = null
    }
    
    // Call parent onRowDoubleClick handler
    onRowDoubleClick?.(row)
  }, [onRowDoubleClick])

  // Handle select all
  const handleSelectAll = useCallback(() => {
    if (!enableSelection) return
    
    selection.toggleSelectAll()
    
    // Notify parent component
    if (onRowSelect) {
      onRowSelect(selection.selectedRowData)
    }
  }, [enableSelection, onRowSelect, selection])

  // Handle bulk actions
  const handleBulkAction = useCallback((actionId: string, selectedData: T[], inputValue?: string) => {
    if (actionId === 'clear-selection') {
      selection.deselectAll()
      return
    }
    
    // Call parent bulk action handler
    onBulkAction?.(actionId, selectedData, inputValue)
  }, [onBulkAction, selection])

  // Handle sorting - enforce single-column sorting (no clear functionality)
  const handleSort = useCallback((columnId: string) => {
    setSortConfig(prevSort => {
      // For single-column sorting, only keep one sort at a time
      const existingSort = prevSort.length > 0 ? prevSort[0] : null
      let newSortConfig: SortConfig[]
      
      if (existingSort && existingSort.columnId === columnId) {
        // Same column - toggle sort direction (ASC <-> DESC, never clear)
        if (existingSort.direction === 'asc') {
          newSortConfig = [{ columnId, direction: 'desc' as const, priority: 0 }]
        } else {
          // Toggle back to ASC (no clear functionality)
          newSortConfig = [{ columnId, direction: 'asc' as const, priority: 0 }]
        }
      } else {
        // Different column or no existing sort - start with ascending
        newSortConfig = [{ columnId, direction: 'asc' as const, priority: 0 }]
      }
      
      // Call onSort callback if provided
      if (onSort) {
        onSort(newSortConfig)
      }
      
      return newSortConfig
    })
  }, [onSort, setSortConfig])

  return {
    handleRowClick,
    handleRowDoubleClick,
    handleSelectAll,
    handleBulkAction,
    handleSort
  }
}