import { useState, useMemo, useCallback } from 'react'

// Types for Rate Analyzer filters
export interface RateAnalyzerFilters {
  search: string
  rateCardGroup: string
  userSizeRange: string
  increaseCategory: string
}

export interface FilterOption {
  value: string
  label: string
}

export interface RateAnalyzerFilterDefinition {
  id: keyof RateAnalyzerFilters
  placeholder: string
  options: FilterOption[]
  type: 'select' | 'multi-select'
}

// Default filter options - will be overridden by dynamic options from data
export const RATE_CARD_GROUP_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All Rate Cards' }
]

export const USER_SIZE_RANGE_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All User Sizes' },
  { value: '1-10', label: '1-10 Users' },
  { value: '11-20', label: '11-20 Users' },
  { value: '21-30', label: '21-30 Users' },
  { value: '31-40', label: '31-40 Users' },
  { value: '41-50', label: '41-50 Users' },
  { value: '51-60', label: '51-60 Users' },
  { value: '61-70', label: '61-70 Users' },
  { value: '71-80', label: '71-80 Users' },
  { value: '81-90', label: '81-90 Users' },
  { value: '91-100', label: '91-100 Users' },
  { value: '101-200', label: '101-200 Users' },
  { value: '201-300', label: '201-300 Users' },
  { value: '301-400', label: '301-400 Users' },
  { value: '401-500', label: '401-500 Users' },
  { value: '500+', label: '500+ Users' }
]

export const INCREASE_CATEGORY_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All Increase Categories' },
  { value: 'Premium', label: 'Premium' },
  { value: 'Standard', label: 'Standard' },
  { value: 'Low', label: 'Low' },
  { value: 'Don\'t touch', label: 'Don\'t touch' }
]



// Filter definitions
export const RATE_ANALYZER_FILTER_DEFINITIONS: RateAnalyzerFilterDefinition[] = [
  {
    id: 'rateCardGroup',
    placeholder: 'Rate Card Group',
    options: RATE_CARD_GROUP_OPTIONS,
    type: 'select'
  },
  {
    id: 'userSizeRange',
    placeholder: 'User Size',
    options: USER_SIZE_RANGE_OPTIONS,
    type: 'select'
  },
  {
    id: 'increaseCategory',
    placeholder: 'Increase Category',
    options: INCREASE_CATEGORY_OPTIONS,
    type: 'select'
  }
]

interface UseRateAnalyzerFiltersProps {
  data: Array<Record<string, unknown>>
}

export const useRateAnalyzerFilters = ({ data }: UseRateAnalyzerFiltersProps) => {
  // Filter state
  const [filters, setFilters] = useState<RateAnalyzerFilters>({
    search: '',
    rateCardGroup: 'all',
    userSizeRange: 'all',
    increaseCategory: 'all'
  })

  // Generate dynamic rate card options from data
  const rateCardOptions = useMemo(() => {
    if (!data || data.length === 0) return RATE_CARD_GROUP_OPTIONS
    
    const rateCards = new Set<string>()
    data.forEach(item => {
      const rateCard = item.rateCard || item.rateCardGroup
      if (rateCard && typeof rateCard === 'string' && rateCard.trim()) {
        rateCards.add(rateCard.trim())
      }
    })
    
    return [
      { value: 'all', label: 'All Rate Cards' },
      ...Array.from(rateCards).sort().map(rateCard => ({
        value: rateCard,
        label: rateCard
      }))
    ]
  }, [data])

  // Update individual filter
  const updateFilter = useCallback((filterId: keyof RateAnalyzerFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterId]: value
    }))
  }, [])

  // Reset all filters
  const resetFilters = useCallback(() => {
    setFilters({
      search: '',
      rateCardGroup: 'all',
      userSizeRange: 'all',
      increaseCategory: 'all'
    })
  }, [])

  // Check if filters are active
  const hasActiveFilters = useMemo(() => {
    return filters.search !== '' ||
           filters.rateCardGroup !== 'all' ||
           filters.userSizeRange !== 'all' ||
           filters.increaseCategory !== 'all'
  }, [filters])

  // Helper function to check user size range
  const isInUserSizeRange = useCallback((userCount: number, range: string): boolean => {
    switch (range) {
      case '1-10':
        return userCount >= 1 && userCount <= 10
      case '11-20':
        return userCount >= 11 && userCount <= 20
      case '21-30':
        return userCount >= 21 && userCount <= 30
      case '31-40':
        return userCount >= 31 && userCount <= 40
      case '41-50':
        return userCount >= 41 && userCount <= 50
      case '51-60':
        return userCount >= 51 && userCount <= 60
      case '61-70':
        return userCount >= 61 && userCount <= 70
      case '71-80':
        return userCount >= 71 && userCount <= 80
      case '81-90':
        return userCount >= 81 && userCount <= 90
      case '91-100':
        return userCount >= 91 && userCount <= 100
      case '101-200':
        return userCount >= 101 && userCount <= 200
      case '201-300':
        return userCount >= 201 && userCount <= 300
      case '301-400':
        return userCount >= 301 && userCount <= 400
      case '401-500':
        return userCount >= 401 && userCount <= 500
      case '500+':
        return userCount > 500
      default:
        return true
    }
  }, [])

  // Helper function to check increase category
  const isInIncreaseCategory = useCallback((increaseType: string, category: string): boolean => {
    if (category === 'all') return true
    
    // Map increase types to categories
    switch (increaseType) {
      case 'premium_increase':
        return category === 'Premium'
      case 'standard_increase':
        return category === 'Standard'
      case 'no_increase':
        return category === 'Don\'t touch'
      default:
        return category === 'Low' // Default to Low for any other increase types
    }
  }, [])



  // Apply filters to data
  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return []

    return data.filter(item => {
      // Search filter - check multiple fields
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        const searchableFields = [
          item.clientName,
          item.rateCard || item.rateCardGroup,
          item.suggestedRateCard,
          item.increaseType
        ].filter(Boolean)

        const matchesSearch = searchableFields.some(field => 
          String(field).toLowerCase().includes(searchTerm)
        )
        if (!matchesSearch) return false
      }

      // Rate card group filter
      if (filters.rateCardGroup !== 'all') {
        // Check both rateCard and rateCardGroup fields for compatibility
        const rateCardValue = item.rateCard || item.rateCardGroup
        if (rateCardValue !== filters.rateCardGroup) return false
      }

      // User size range filter
      if (filters.userSizeRange !== 'all') {
        const userCount = typeof item.userCount === 'number' ? item.userCount : 0
        if (!isInUserSizeRange(userCount, filters.userSizeRange)) return false
      }

      // Increase category filter
      if (filters.increaseCategory !== 'all') {
        const increaseType = typeof item.increaseType === 'string' ? item.increaseType : ''
        if (!isInIncreaseCategory(increaseType, filters.increaseCategory)) return false
      }



      return true
    })
  }, [data, filters, isInUserSizeRange, isInIncreaseCategory])

  // Get filter display values
  const getFilterDisplayValue = useCallback((filterId: keyof RateAnalyzerFilters): string => {
    const filterDef = RATE_ANALYZER_FILTER_DEFINITIONS.find(f => f.id === filterId)
    const value = filters[filterId]
    
    if (!filterDef || value === 'all') return filterDef?.placeholder || 'Select...'
    
    const option = filterDef.options.find(opt => opt.value === value)
    return option?.label || value
  }, [filters])

  // Get active filter count
  const getActiveFilterCount = useCallback((filterId: keyof RateAnalyzerFilters): number => {
    const value = filters[filterId]
    return (value && value !== 'all') ? 1 : 0
  }, [filters])

  // Filter bar props for easy integration
  const rateAnalyzerFilterProps = useMemo(() => ({
    searchQuery: filters.search,
    onSearch: (query: string) => updateFilter('search', query),
    filters: RATE_ANALYZER_FILTER_DEFINITIONS.map(filterDef => {
      // Use dynamic options for rate card filter
      const options = filterDef.id === 'rateCardGroup' ? rateCardOptions : filterDef.options
      
      return {
        id: filterDef.id,
        placeholder: filterDef.placeholder,
        options: options,
        type: filterDef.type,
        value: filters[filterDef.id],
        hasSelection: filters[filterDef.id] !== 'all',
        selectionCount: getActiveFilterCount(filterDef.id),
        displayValue: getFilterDisplayValue(filterDef.id),
        onChange: (value: string) => updateFilter(filterDef.id, value)
      }
    }),
    hasActiveFilters,
    onResetFilters: resetFilters,
    activeFilterCount: Object.values(filters).filter(value => value !== 'all' && value !== '').length
  }), [filters, hasActiveFilters, updateFilter, resetFilters, getActiveFilterCount, getFilterDisplayValue, rateCardOptions])

  return {
    filters,
    filteredData,
    hasActiveFilters,
    updateFilter,
    resetFilters,
    rateAnalyzerFilterProps,
    getFilterDisplayValue,
    getActiveFilterCount
  }
}