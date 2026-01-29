import { useMemo, useEffect } from 'react'
import { SortConfig } from '../types/table.types'
import { usePagination } from './usePagination'

interface UseTableDataProps<T> {
  data: T[]
  columns: any[]
  sortConfig: SortConfig[]
  enablePagination: boolean
  initialPageSize: number
  serverSideSorting?: boolean // When true, skip client-side sorting (data is already sorted by API)
}

interface UseTableDataReturn<T> {
  sortedData: T[]
  displayData: T[]
  pagination: any
}

/**
 * Custom hook for managing table data processing, sorting, and pagination
 * Extracted from EnhancedDataTable for better separation of concerns
 */
export const useTableData = <T extends Record<string, any>>({
  data,
  columns,
  sortConfig,
  enablePagination,
  initialPageSize,
  serverSideSorting = false
}: UseTableDataProps<T>): UseTableDataReturn<T> => {
  // Apply sorting to data
  // If serverSideSorting is true, skip client-side sorting (data is already sorted by API)
  const sortedData = useMemo(() => {
    // If server-side sorting is enabled, return data as-is (already sorted by API)
    if (serverSideSorting) {
      return data
    }

    // Client-side sorting (for uncontrolled tables)
    if (sortConfig.length === 0) return data

    // Sort the sort config by priority
    const sortedSortConfig = [...sortConfig].sort((a, b) => a.priority - b.priority)

    return [...data].sort((a, b) => {
      for (const sort of sortedSortConfig) {
        const column = columns.find(col => col.id === sort.columnId)
        if (!column) continue

        let aValue = column.accessor ? 
          (typeof column.accessor === 'function' ? column.accessor(a) : a[column.accessor]) : 
          a[column.id]
        let bValue = column.accessor ? 
          (typeof column.accessor === 'function' ? column.accessor(b) : b[column.accessor]) : 
          b[column.id]

        // Handle null/undefined values
        if (aValue == null && bValue == null) continue
        if (aValue == null) return sort.direction === 'asc' ? 1 : -1
        if (bValue == null) return sort.direction === 'asc' ? -1 : 1

        // Convert to comparable values
        if (typeof aValue === 'string') aValue = aValue.toLowerCase()
        if (typeof bValue === 'string') bValue = bValue.toLowerCase()

        let comparison = 0
        if (aValue < bValue) comparison = -1
        if (aValue > bValue) comparison = 1

        if (comparison !== 0) {
          return sort.direction === 'asc' ? comparison : -comparison
        }
      }
      return 0
    })
  }, [data, sortConfig, columns, serverSideSorting])

  // Initialize pagination with sorted data
  const pagination = usePagination<T>({
    data: sortedData,
    initialPageSize: initialPageSize,
    initialPage: 1
  })

  // Memoize the serialized sort config to avoid unnecessary effect runs
  const sortConfigKey = useMemo(() => {
    return sortConfig.map(s => `${s.columnId}-${s.direction}`).join(',')
  }, [sortConfig])

  // Reset to first page when sorting changes (only if not server-side sorting)
  useEffect(() => {
    if (enablePagination && sortConfig.length > 0 && !serverSideSorting) {
      pagination.setPage(1)
    }
  }, [sortConfigKey, enablePagination, serverSideSorting]) // eslint-disable-line react-hooks/exhaustive-deps

  // Use paginated data or full sorted data based on enablePagination
  const displayData = enablePagination ? pagination.paginatedData : sortedData

  return {
    sortedData,
    displayData,
    pagination
  }
}