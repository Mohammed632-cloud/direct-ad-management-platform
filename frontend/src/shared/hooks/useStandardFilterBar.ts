import { useState, useMemo } from 'react'
import { TIME_CONSTANTS } from '../constants/ui'

export interface FilterOption {
  value: string
  label: string
}

export interface FilterDefinition {
  id: string
  label: string
  placeholder: string
  options: FilterOption[]
  type?: 'select' | 'multi-select'
}

export interface FilterBarConfig<T = Record<string, unknown>> {
  data: T[]
  searchFields: string[]
  filters: FilterDefinition[]
  initialFilters?: Record<string, unknown>
}

/**
 * Hook for managing filter bar state and data filtering logic
 * @param config - Configuration object containing data, filters, and search fields
 * @returns Object with filtered data, filter state, and handler functions
 * @example
 * ```typescript
 * const filterBar = useStandardFilterBar({
 *   data: products,
 *   searchFields: ['name', 'description'],
 *   filters: [
 *     { id: 'category', placeholder: 'All Categories', options: categoryOptions }
 *   ]
 * })
 * ```
 */
export const useStandardFilterBar = <T = Record<string, unknown>>(config: FilterBarConfig<T>): {
  searchTerm: string
  filters: Record<string, unknown>
  filteredData: T[]
  hasActiveFilters: boolean
  handleFilterChange: (key: string, value: unknown) => void
  resetFilters: () => void
  filterBarProps: {
    searchQuery: string
    onSearch: (query: string) => void
    filters: Array<FilterOption & { value: any; onChange: (value: unknown) => void }>
    hasActiveFilters: boolean
    onResetFilters: () => void
  }
} => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState(() => {
    const initial: Record<string, unknown> = {}
    // Safety check to prevent forEach on undefined
    if (config.filters && Array.isArray(config.filters)) {
      config.filters.forEach(filter => {
        initial[filter.id] = config.initialFilters?.[filter.id] || 'all'
      })
    }
    return initial
  })

  const handleFilterChange = (key: string, value: any) => {
    if (key === 'search') {
      setSearchTerm(value)
    } else {
      setFilters(prev => ({ ...prev, [key]: value }))
    }
  }

  const filteredData = useMemo(() => {
    let filtered = config.data

    // Apply search filter
    if (searchTerm && config.searchFields.length > 0) {
      const searchLower = searchTerm.toLowerCase()
      filtered = filtered.filter(item => 
        config.searchFields.some(field => {
          const fieldValue = (item as any)[field]
          return fieldValue && String(fieldValue).toLowerCase().includes(searchLower)
        })
      )
    }

    // Apply other filters
    Object.entries(filters).forEach(([filterId, filterValue]) => {
      if (filterValue && filterValue !== 'all' && filterValue !== '') {
        // For now, do simple string matching - can be enhanced later
        filtered = filtered.filter(item => {
          const itemValue = (item as any)[filterId]
          if (Array.isArray(filterValue)) {
            return filterValue.includes(itemValue)
          }
          // For schedule-specific logic, check if the filter value appears in relevant fields
          if (filterId === 'frequency') {
            const schedule = (item as any).schedule
            return schedule && typeof schedule === 'string' && typeof filterValue === 'string' && schedule.toLowerCase().includes(filterValue.toLowerCase())
          }
          if (filterId === 'productType') {
            const _description = (item as any).description
            return description && typeof description === 'string' && typeof filterValue === 'string' && description.toLowerCase().includes(filterValue.toLowerCase())
          }
          if (filterId === 'status') {
            // Prefer explicit isActive flag when available
            const hasExplicitStatus = Object.prototype.hasOwnProperty.call(item, 'isActive')
            if (hasExplicitStatus) {
              if (filterValue === 'active') return Boolean((item as any).isActive) === true
              if (filterValue === 'inactive') return Boolean((item as any).isActive) === false
              return true
            }
            // Fallback heuristic by createdAt age
            const now = new Date()
            const thirtyDaysAgo = new Date(now.getTime() - TIME_CONSTANTS.THIRTY_DAYS_MS)
            const createdDate = new Date((item as any).createdAt)
            if (filterValue === 'active') return createdDate > thirtyDaysAgo
            if (filterValue === 'inactive') return createdDate <= thirtyDaysAgo
            return true
          }
          return String(itemValue).toLowerCase() === String(filterValue).toLowerCase()
        })
      }
    })

    return filtered
  }, [config.data, searchTerm, filters, config.searchFields])

  const hasActiveFilters = searchTerm !== '' || 
    Object.values(filters).some(value => value !== 'all' && value !== '')

  const resetFilters = () => {
    setSearchTerm('')
    const resetFilters: Record<string, unknown> = {}
    // Safety check to prevent forEach on undefined
    if (config.filters && Array.isArray(config.filters)) {
      config.filters.forEach(filter => {
        resetFilters[filter.id] = 'all'
      })
    }
    setFilters(resetFilters)
  }

  const filterBarProps = {
    searchQuery: searchTerm,
    onSearch: (query: string) => handleFilterChange('search', query),
    filters: (config.filters && Array.isArray(config.filters) ? config.filters : []).map(filter => ({
      ...filter,
      value: filters[filter.id] !== undefined ? filters[filter.id] : 'all',
      onChange: (value: unknown) => handleFilterChange(filter.id, value)
    })),
    hasActiveFilters,
    onResetFilters: resetFilters
  }

  return {
    searchTerm,
    filters,
    filteredData,
    hasActiveFilters,
    handleFilterChange,
    resetFilters,
    filterBarProps: filterBarProps as any
  }
}