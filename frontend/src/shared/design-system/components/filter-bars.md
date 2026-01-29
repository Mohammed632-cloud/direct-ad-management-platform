# Filter Bar Design Patterns

**Component Name:** 📦 **FilterBar**

Design patterns for the standard filter bar component used across the application, featuring connected filter dropdowns, search functionality, and integrated view controls.

## Design Principles

### Layout Structure
- **Left Section**: Search input, connected filter dropdowns, reset button, pagination info
- **Right Section**: Refresh button, sort presets, view toggle buttons, views button, filter button
- **Connected Filters**: Unified border design with segments for each filter
- **Visual Hierarchy**: Clear separation between filter controls and action buttons

### Visual Design
- **Connected Dropdowns**: Filters appear as connected segments with shared border
- **Active State Indicators**: Blue background (bg-blue-50) and badges for active filters
- **Consistent Heights**: All controls use h-9 (36px) for uniform appearance
- **Blue Badges**: Selection counts shown in blue badges (bg-blue-600)

## Core Components

### FilterBar Component
The main filter bar component used in ProductsPage with connected filter dropdowns and integrated controls.

```tsx
interface FilterBarProps {
  // Data and pagination
  total?: number
  page?: number
  perPage?: number
  
  // View controls
  activeView?: 'table' | 'card' | 'accordion'
  onViewChange?: (view: 'table' | 'card' | 'accordion') => void
  loading?: boolean
  activeSavedView?: { name: string; columns: string[] } | null
  
  // Filter system
  filters?: (Filter | MultiSelectFilter)[]
  onSearch?: (query: string) => void
  searchQuery?: string
  onResetFilters?: () => void
  hasActiveFilters?: boolean
  
  // Actions
  onRefresh?: () => void
  onViewsClick?: () => void
  onFilterClick?: () => void
  onSortPresetChange?: (preset: SortPreset | null) => void
  activeSortPreset?: string | null
  searchPlaceholder?: string
}
```

### Connected Filter Dropdowns
Visually connected filter controls that appear as a unified component.

```tsx
interface ConnectedFilterProps {
  filters: FilterDefinition[]
  activeFilters: Record<string, any>
  onFilterChange: (filterId: string, value: any) => void
  onResetFilters: () => void
  hasActiveFilters: boolean
}
```

### Filter State Manager
Centralized state management for complex filtering scenarios.

```tsx
interface FilterStateManager {
  filters: FilterDefinition[]
  hasActiveFilters: boolean
  setFilterValue: (filterId: string, value: any) => void
  clearAllFilters: () => void
  getFilterDisplayValue: (filterId: string) => string
  getActiveFilterCount: (filterId: string) => number
}
```

## Visual Design Specifications

### Filter Bar Layout
```css
.enhanced-filter-bar {
  /* Container */
  width: 100%;
  background: white;
  padding: 1rem;
  min-height: 68px;
  
  /* Layout */
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  
  /* Border */
  border-bottom: 1px solid rgb(229, 231, 235); /* gray-200 */
}
```

### Connected Filter Styling
```css
.connected-filters {
  /* Container */
  display: inline-flex;
  border: 1px solid rgb(209, 213, 219); /* gray-300 */
  border-radius: 0.375rem;
  background: white;
  overflow: hidden;
  
  /* Shadow */
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

.filter-segment {
  /* Base styling */
  height: 36px; /* h-9 */
  min-width: 140px;
  padding: 0 0.75rem;
  font-size: 0.875rem; /* text-sm */
  font-weight: 400; /* font-normal */
  
  /* Layout */
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  /* Transitions */
  transition: all 200ms ease-in-out;
  
  /* Borders */
  border: none;
  background: white;
}

.filter-segment + .filter-segment {
  border-left: 1px solid rgb(209, 213, 219); /* gray-300 */
}

/* Filter States */
.filter-segment--inactive {
  color: rgb(107, 114, 128); /* text-gray-500 */
}

.filter-segment--inactive:hover {
  background: rgb(249, 250, 251); /* hover:bg-gray-50 */
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

.filter-segment--active {
  color: rgb(17, 24, 39); /* text-gray-900 */
  background: rgb(219, 234, 254); /* bg-blue-50 */
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

.filter-segment--active:hover {
  background: rgb(191, 219, 254); /* hover:bg-blue-100 */
}
```

### Active Filter Badges
```css
.filter-badge {
  /* Base styling */
  height: 16px; /* h-4 */
  padding: 0 6px; /* px-1.5 */
  font-size: 0.75rem; /* text-xs */
  font-weight: 500; /* font-medium */
  
  /* Colors */
  background: rgb(37, 99, 235); /* bg-blue-600 */
  color: white;
  
  /* Shape */
  border-radius: 0.25rem;
  
  /* Transitions */
  transition: background-color 150ms ease;
}

.filter-badge:hover {
  background: rgb(29, 78, 216); /* hover:bg-blue-700 */
}
```

## Filter Types and Patterns

### Search Filter
```tsx
const SearchFilter = ({ value, onChange, placeholder }) => (
  <SearchInput
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className="w-48 h-9"
  />
)
```

### Single Select Filter
```tsx
const SingleSelectFilter = ({ 
  id, 
  placeholder, 
  value, 
  options, 
  onChange,
  hasSelection 
}) => (
  <Select value={value} onValueChange={onChange}>
    <SelectTrigger 
      filter
      className={`
        h-9 min-w-[140px] px-3 text-sm font-normal
        transition-all duration-200 ease-in-out
        hover:shadow-sm
        ${hasSelection
          ? 'text-gray-900 bg-blue-50 hover:bg-blue-100 shadow-sm'
          : 'text-gray-500 hover:bg-gray-50'
        }
      `}
    >
      <div className="flex items-center justify-between w-full">
        <SelectValue placeholder={placeholder} />
        {hasSelection && (
          <Badge 
            variant="secondary" 
            className="h-4 px-1.5 text-xs bg-blue-600 text-white ml-2"
          >
            1
          </Badge>
        )}
      </div>
    </SelectTrigger>
    <SelectContent>
      {options.map(option => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
)
```

### Multi-Select Filter
```tsx
const MultiSelectFilter = ({ 
  id, 
  placeholder, 
  value, 
  options, 
  onChange,
  hasSelection,
  selectionCount 
}) => (
  <button
    type="button"
    className={`
      h-9 min-w-[140px] px-3 text-sm font-normal
      bg-white border-0 
      flex items-center justify-between
      transition-all duration-200 ease-in-out
      hover:shadow-sm
      ${hasSelection
        ? 'text-gray-900 bg-blue-50 hover:bg-blue-100 shadow-sm'
        : 'text-gray-500 hover:bg-gray-50'
      }
    `}
    onClick={() => {
      // Open multi-select dropdown
    }}
  >
    <span className="truncate">
      {hasSelection ? `${selectionCount} selected` : placeholder}
    </span>
    <div className="flex items-center gap-1 ml-2">
      {hasSelection && (
        <Badge 
          variant="secondary" 
          className="h-4 px-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-150"
        >
          {selectionCount}
        </Badge>
      )}
      <ChevronDown className={`w-4 h-4 transition-all duration-150 ${hasSelection ? 'opacity-70' : 'opacity-50'}`} />
    </div>
  </button>
)
```

### Date Range Filter
```tsx
const DateRangeFilter = ({ 
  startDate, 
  endDate, 
  onChange,
  hasSelection 
}) => (
  <button
    type="button"
    className={`
      h-9 min-w-[160px] px-3 text-sm font-normal
      bg-white border-0 
      flex items-center justify-between
      transition-all duration-200 ease-in-out
      hover:shadow-sm
      ${hasSelection
        ? 'text-gray-900 bg-blue-50 hover:bg-blue-100 shadow-sm'
        : 'text-gray-500 hover:bg-gray-50'
      }
    `}
    onClick={() => {
      // Open date range picker
    }}
  >
    <span className="truncate">
      {hasSelection 
        ? `${formatDate(startDate)} - ${formatDate(endDate)}`
        : 'Select date range'
      }
    </span>
    <div className="flex items-center gap-1 ml-2">
      {hasSelection && (
        <Badge 
          variant="secondary" 
          className="h-4 px-1.5 text-xs bg-blue-600 text-white"
        >
          Range
        </Badge>
      )}
      <Calendar className="w-4 h-4 opacity-50" />
    </div>
  </button>
)
```

## Layout Patterns

### Standard Filter Bar Layout
```tsx
const SimpleFilterBar = () => (
  <div className="enhanced-filter-bar">
    {/* Left Section - Filters and Search */}
    <div className="flex items-center gap-2 flex-wrap">
      <SearchInput />
      <ConnectedFilters />
      <FilterResetButton />
      <PaginationInfo />
    </div>

    {/* Right Section - Actions and Views */}
    <div className="flex items-center gap-1">
      <RefreshButton />
      <SortPresetsDropdown />
      <ViewToggleButtons />
      <ViewsButton />
      <FilterButton />
    </div>
  </div>
)
```

### Compact Filter Bar Layout
```tsx
const CompactFilterBar = () => (
  <div className="enhanced-filter-bar">
    {/* Single row with essential controls */}
    <div className="flex items-center gap-2 flex-wrap w-full">
      <SearchInput className="flex-1 min-w-[200px]" />
      <ConnectedFilters />
      <div className="flex items-center gap-1 ml-auto">
        <ViewToggleButtons />
        <FilterButton />
      </div>
    </div>
  </div>
)
```

### Mobile Filter Bar Layout
```tsx
const MobileFilterBar = () => (
  <div className="enhanced-filter-bar flex-col gap-3">
    {/* Top row - Search and primary filter */}
    <div className="flex items-center gap-2 w-full">
      <SearchInput className="flex-1" />
      <FilterButton />
    </div>
    
    {/* Bottom row - Secondary controls */}
    <div className="flex items-center justify-between w-full">
      <ConnectedFilters />
      <ViewToggleButtons />
    </div>
  </div>
)
```

## State Management Patterns

### Filter State Hook
```tsx
const useFilterState = (initialFilters = {}) => {
  const [filters, setFilters] = useState(initialFilters)
  const [searchQuery, setSearchQuery] = useState('')

  const updateFilter = useCallback((filterId: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [filterId]: value
    }))
  }, [])

  const clearFilter = useCallback((filterId: string) => {
    setFilters(prev => {
      const { [filterId]: removed, ...rest } = prev
      return rest
    })
  }, [])

  const clearAllFilters = useCallback(() => {
    setFilters({})
    setSearchQuery('')
  }, [])

  const hasActiveFilters = useMemo(() => {
    return Object.keys(filters).length > 0 || searchQuery.length > 0
  }, [filters, searchQuery])

  return {
    filters,
    searchQuery,
    setSearchQuery,
    updateFilter,
    clearFilter,
    clearAllFilters,
    hasActiveFilters
  }
}
```

### Filter Manager Hook
```tsx
const useFilterManager = (config: FilterConfig) => {
  const [state, setState] = useState<FilterState>({
    filters: {},
    searchQuery: '',
    sortPreset: null
  })

  const setFilterValue = useCallback((filterId: string, value: any) => {
    setState(prev => ({
      ...prev,
      filters: {
        ...prev.filters,
        [filterId]: value
      }
    }))
  }, [])

  const getFilterDisplayValue = useCallback((filterId: string) => {
    const filter = config.filters.find(f => f.id === filterId)
    const value = state.filters[filterId]
    
    if (!value || !filter) return filter?.placeholder || 'Select...'
    
    if (Array.isArray(value)) {
      return value.length > 0 ? `${value.length} selected` : filter.placeholder
    }
    
    const option = filter.options?.find(opt => opt.value === value)
    return option?.label || value
  }, [config.filters, state.filters])

  const getActiveFilterCount = useCallback((filterId: string) => {
    const value = state.filters[filterId]
    if (Array.isArray(value)) return value.length
    return value ? 1 : 0
  }, [state.filters])

  const hasActiveFilters = useMemo(() => {
    return Object.values(state.filters).some(value => {
      if (Array.isArray(value)) return value.length > 0
      return value !== null && value !== undefined && value !== ''
    }) || state.searchQuery.length > 0
  }, [state.filters, state.searchQuery])

  return {
    filters: state.filters,
    searchQuery: state.searchQuery,
    setFilterValue,
    setSearchQuery: (query: string) => setState(prev => ({ ...prev, searchQuery: query })),
    getFilterDisplayValue,
    getActiveFilterCount,
    hasActiveFilters,
    clearAllFilters: () => setState(prev => ({ ...prev, filters: {}, searchQuery: '' }))
  }
}
```

## Responsive Design

### Breakpoint Behavior
```css
/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .enhanced-filter-bar {
    flex-direction: row;
    justify-content: space-between;
  }
  
  .filter-controls {
    flex-direction: row;
    gap: 0.5rem;
  }
}

/* Tablet (768px - 1023px) */
@media (min-width: 768px) and (max-width: 1023px) {
  .enhanced-filter-bar {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .connected-filters {
    flex-wrap: wrap;
  }
  
  .filter-segment {
    min-width: 120px;
  }
}

/* Mobile (< 768px) */
@media (max-width: 767px) {
  .enhanced-filter-bar {
    flex-direction: column;
    gap: 1rem;
    padding: 0.75rem;
  }
  
  .connected-filters {
    flex-direction: column;
    width: 100%;
  }
  
  .filter-segment {
    width: 100%;
    min-width: auto;
    border-left: none !important;
    border-top: 1px solid rgb(209, 213, 219);
  }
  
  .filter-segment:first-child {
    border-top: none;
  }
}
```

## Accessibility Features

### ARIA Implementation
```tsx
// Filter Bar Container
<div
  className="enhanced-filter-bar"
  role="toolbar"
  aria-label="Data filtering and view controls"
>

// Connected Filters
<div
  className="connected-filters"
  role="group"
  aria-label="Filter options"
>

// Individual Filter
<button
  className="filter-segment"
  aria-expanded={isOpen}
  aria-haspopup="listbox"
  aria-label={`Filter by ${filterLabel}. ${hasSelection ? `${selectionCount} items selected` : 'No selection'}`}
>

// Filter Badge
<span
  className="filter-badge"
  aria-label={`${selectionCount} active filter${selectionCount !== 1 ? 's' : ''}`}
>
  {selectionCount}
</span>
```

### Keyboard Navigation
```tsx
const handleKeyDown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'Escape':
      // Close any open dropdowns
      closeAllDropdowns()
      break
    
    case 'Tab':
      // Allow normal tab navigation
      break
    
    case 'Enter':
    case ' ':
      // Activate filter or toggle dropdown
      event.preventDefault()
      toggleFilter()
      break
    
    case 'ArrowRight':
      // Move to next filter
      event.preventDefault()
      focusNextFilter()
      break
    
    case 'ArrowLeft':
      // Move to previous filter
      event.preventDefault()
      focusPreviousFilter()
      break
  }
}
```

## Performance Optimization

### Debounced Search
```tsx
const useDebouncedSearch = (searchTerm: string, delay: number = 300) => {
  const [debouncedTerm, setDebouncedTerm] = useState(searchTerm)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [searchTerm, delay])

  return debouncedTerm
}
```

### Memoized Filter Results
```tsx
const useFilteredData = (data: any[], filters: FilterState) => {
  return useMemo(() => {
    return data.filter(item => {
      // Apply search filter
      if (filters.searchQuery) {
        const searchMatch = Object.values(item)
          .some(value => 
            String(value).toLowerCase().includes(filters.searchQuery.toLowerCase())
          )
        if (!searchMatch) return false
      }

      // Apply other filters
      return Object.entries(filters.filters).every(([filterId, filterValue]) => {
        if (!filterValue) return true
        
        if (Array.isArray(filterValue)) {
          return filterValue.length === 0 || filterValue.includes(item[filterId])
        }
        
        return item[filterId] === filterValue
      })
    })
  }, [data, filters])
}
```

## Testing Guidelines

### Component Testing
```tsx
describe('EnhancedFilterBar', () => {
  it('renders all filter controls', () => {
    render(<EnhancedFilterBar filters={mockFilters} />)
    
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /filter options/i })).toBeInTheDocument()
    expect(screen.getByRole('toolbar')).toBeInTheDocument()
  })

  it('updates filter values correctly', async () => {
    const onFilterChange = jest.fn()
    render(<EnhancedFilterBar onFilterChange={onFilterChange} />)
    
    const categoryFilter = screen.getByRole('button', { name: /category/i })
    await user.click(categoryFilter)
    
    const option = screen.getByRole('option', { name: /magazine/i })
    await user.click(option)
    
    expect(onFilterChange).toHaveBeenCalledWith('category', 'magazine')
  })

  it('shows active filter indicators', () => {
    const activeFilters = { category: 'magazine', status: 'active' }
    render(<EnhancedFilterBar activeFilters={activeFilters} />)
    
    expect(screen.getByText('2')).toBeInTheDocument() // Badge count
    expect(screen.getByRole('button', { name: /reset filters/i })).toBeInTheDocument()
  })
})
```

### Accessibility Testing
```tsx
describe('Filter Bar Accessibility', () => {
  it('supports keyboard navigation', async () => {
    render(<EnhancedFilterBar />)
    
    const firstFilter = screen.getByRole('button', { name: /category/i })
    firstFilter.focus()
    
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('button', { name: /status/i })).toHaveFocus()
    
    await user.keyboard('{Enter}')
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('announces filter changes to screen readers', async () => {
    render(<EnhancedFilterBar />)
    
    const categoryFilter = screen.getByRole('button', { name: /category/i })
    await user.click(categoryFilter)
    
    expect(categoryFilter).toHaveAttribute('aria-expanded', 'true')
    expect(categoryFilter).toHaveAttribute('aria-haspopup', 'listbox')
  })
})
```

## Migration Guide

### From Basic Filter Bar
```tsx
// Before: Basic filter implementation
const BasicFilterBar = ({ onSearch, onCategoryChange }) => (
  <div className="flex gap-2">
    <input onChange={onSearch} placeholder="Search..." />
    <select onChange={onCategoryChange}>
      <option value="">All Categories</option>
      <option value="magazine">Magazine</option>
    </select>
  </div>
)

// After: Enhanced filter bar
const EnhancedFilterBar = ({ filterManager }) => (
  <EnhancedFilterBar
    filterManager={filterManager}
    searchPlaceholder="Search products..."
    onViewChange={handleViewChange}
    onRefresh={handleRefresh}
  />
)
```

### Filter State Migration
```tsx
// Before: Manual state management
const [searchQuery, setSearchQuery] = useState('')
const [categoryFilter, setCategoryFilter] = useState('')
const [statusFilter, setStatusFilter] = useState('')

// After: Unified filter manager
const filterManager = useFilterManager({
  filters: [
    { id: 'search', type: 'search', placeholder: 'Search...' },
    { id: 'category', type: 'select', placeholder: 'Category', options: categoryOptions },
    { id: 'status', type: 'select', placeholder: 'Status', options: statusOptions }
  ]
})
```

This comprehensive filter bar design system provides a robust foundation for implementing powerful, accessible, and visually consistent filtering interfaces throughout your application.