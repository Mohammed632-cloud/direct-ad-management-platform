# Advanced Filter Search Design Patterns

**Component Name:** 📦 **AdvancedFilterSearch**

Comprehensive design patterns for advanced filter search interfaces that provide powerful query building capabilities with intuitive visual design and progressive disclosure of complex filtering options.

## Design Principles

### User Experience
- **Progressive Complexity**: Start simple, reveal advanced features as needed
- **Visual Query Building**: Clear representation of filter logic and relationships
- **Immediate Feedback**: Real-time validation and result previews
- **Flexible Input Methods**: Support both guided and freeform query construction
- **Contextual Help**: Inline guidance and examples for complex operations

### Visual Hierarchy
- **Logical Grouping**: Clear visual separation of filter groups and conditions
- **Operator Clarity**: Distinct styling for AND/OR logic operators
- **Field Recognition**: Easy identification of searchable fields and data types
- **State Indication**: Clear feedback for active, invalid, and pending states

## Core Components

### Advanced Filter Search Container
The main container that orchestrates the entire advanced search experience.

```tsx
interface AdvancedFilterSearchProps {
  // Data and schema
  fields: SearchableField[]
  savedQueries?: SavedQuery[]
  
  // Current state
  query: FilterQuery
  isLoading?: boolean
  resultCount?: number
  
  // Callbacks
  onQueryChange: (query: FilterQuery) => void
  onSearch: (query: FilterQuery) => void
  onSaveQuery?: (name: string, query: FilterQuery) => void
  onLoadQuery?: (queryId: string) => void
  onClearQuery: () => void
  
  // Configuration
  enableSavedQueries?: boolean
  enableQueryBuilder?: boolean
  enableTextSearch?: boolean
  maxConditions?: number
  
  // Styling
  className?: string
}
```

### Query Builder Component
Visual interface for constructing complex filter conditions.

```tsx
interface QueryBuilderProps {
  fields: SearchableField[]
  conditions: FilterCondition[]
  logicalOperator: 'AND' | 'OR'
  
  onAddCondition: () => void
  onRemoveCondition: (index: number) => void
  onUpdateCondition: (index: number, condition: FilterCondition) => void
  onChangeLogicalOperator: (operator: 'AND' | 'OR') => void
  
  maxConditions?: number
  enableGrouping?: boolean
}
```

### Filter Condition Row
Individual filter condition with field, operator, and value selection.

```tsx
interface FilterConditionProps {
  condition: FilterCondition
  fields: SearchableField[]
  index: number
  
  onUpdate: (condition: FilterCondition) => void
  onRemove: () => void
  
  showRemove?: boolean
  isFirst?: boolean
  isLast?: boolean
  logicalOperator?: 'AND' | 'OR'
}
```

## Data Types and Interfaces

### Core Types
```tsx
interface SearchableField {
  key: string
  label: string
  type: 'text' | 'number' | 'date' | 'boolean' | 'select' | 'multiselect'
  description?: string
  
  // Field-specific options
  options?: SelectOption[] // For select/multiselect fields
  format?: string // For date fields
  min?: number // For number fields
  max?: number
  
  // Search configuration
  operators?: FilterOperator[]
  placeholder?: string
  validation?: ValidationRule[]
  
  // Display
  category?: string
  icon?: React.ComponentType
  tooltip?: string
}

interface FilterCondition {
  id: string
  field: string
  operator: FilterOperator
  value: any
  isValid?: boolean
  error?: string
}

interface FilterQuery {
  conditions: FilterCondition[]
  logicalOperator: 'AND' | 'OR'
  textSearch?: string
  
  // Metadata
  name?: string
  description?: string
  createdAt?: Date
  updatedAt?: Date
}

interface SavedQuery {
  id: string
  name: string
  description?: string
  query: FilterQuery
  isGlobal?: boolean
  createdAt: Date
  updatedAt?: Date
}

type FilterOperator = 
  | 'equals' | 'not_equals'
  | 'contains' | 'not_contains'
  | 'starts_with' | 'ends_with'
  | 'greater_than' | 'less_than'
  | 'greater_than_or_equal' | 'less_than_or_equal'
  | 'between' | 'not_between'
  | 'in' | 'not_in'
  | 'is_empty' | 'is_not_empty'
  | 'is_null' | 'is_not_null'
```

## Visual Design Specifications

### Advanced Search Container
```css
.advanced-filter-search {
  /* Container */
  background: white;
  border: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  border-radius: 0.5rem; /* rounded-lg */
  
  /* Layout */
  display: flex;
  flex-direction: column;
  min-height: 400px;
  
  /* Shadow */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.advanced-search-header {
  /* Container */
  padding: 1rem 1.5rem; /* py-4 px-6 */
  border-bottom: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  background: rgb(249, 250, 251); /* bg-gray-50 */
  
  /* Layout */
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.advanced-search-title {
  font-size: 1.125rem; /* text-lg */
  font-weight: 600; /* font-semibold */
  color: rgb(17, 24, 39); /* text-gray-900 */
  margin: 0;
}

.advanced-search-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
}
```

### Query Builder Layout
```css
.query-builder {
  /* Container */
  padding: 1.5rem; /* p-6 */
  flex: 1;
  
  /* Layout */
  display: flex;
  flex-direction: column;
  gap: 1rem; /* space-y-4 */
}

.query-builder-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem; /* mb-4 */
}

.logical-operator-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
}

.logical-operator-label {
  font-size: 0.875rem; /* text-sm */
  font-weight: 500; /* font-medium */
  color: rgb(75, 85, 99); /* text-gray-600 */
}

.logical-operator-buttons {
  display: flex;
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  border-radius: 0.375rem; /* rounded-md */
  overflow: hidden;
}

.logical-operator-button {
  padding: 0.25rem 0.75rem; /* py-1 px-3 */
  font-size: 0.75rem; /* text-xs */
  font-weight: 500; /* font-medium */
  background: white;
  border: none;
  cursor: pointer;
  transition: all 150ms ease;
}

.logical-operator-button:first-child {
  border-right: 1px solid rgb(209, 213, 219); /* border-gray-300 */
}

.logical-operator-button--active {
  background: rgb(59, 130, 246); /* bg-blue-500 */
  color: white;
}

.logical-operator-button:not(.logical-operator-button--active):hover {
  background: rgb(243, 244, 246); /* bg-gray-100 */
}
```

### Filter Condition Styling
```css
.filter-condition {
  /* Container */
  display: flex;
  align-items: flex-start;
  gap: 0.75rem; /* gap-3 */
  padding: 1rem; /* p-4 */
  border: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  border-radius: 0.5rem; /* rounded-lg */
  background: white;
  
  /* Transitions */
  transition: all 200ms ease;
}

.filter-condition:hover {
  border-color: rgb(209, 213, 219); /* border-gray-300 */
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.filter-condition--invalid {
  border-color: rgb(239, 68, 68); /* border-red-500 */
  background: rgb(254, 242, 242); /* bg-red-50 */
}

.filter-condition--first {
  /* No logical operator indicator needed */
}

.filter-condition--subsequent {
  position: relative;
}

.filter-condition--subsequent::before {
  content: attr(data-operator);
  position: absolute;
  top: -0.75rem; /* -top-3 */
  left: 50%;
  transform: translateX(-50%);
  
  /* Styling */
  padding: 0.125rem 0.5rem; /* py-0.5 px-2 */
  font-size: 0.75rem; /* text-xs */
  font-weight: 600; /* font-semibold */
  color: rgb(59, 130, 246); /* text-blue-500 */
  background: white;
  border: 1px solid rgb(147, 197, 253); /* border-blue-300 */
  border-radius: 0.25rem; /* rounded */
}

/* Field Selection */
.field-select-container {
  flex: 1;
  min-width: 0;
}

.field-select-label {
  font-size: 0.75rem; /* text-xs */
  font-weight: 500; /* font-medium */
  color: rgb(75, 85, 99); /* text-gray-600 */
  margin-bottom: 0.25rem; /* mb-1 */
  display: block;
}

.field-select {
  width: 100%;
  height: 2.25rem; /* h-9 */
  padding: 0 0.75rem; /* px-3 */
  font-size: 0.875rem; /* text-sm */
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  border-radius: 0.375rem; /* rounded-md */
  background: white;
  cursor: pointer;
  transition: all 150ms ease;
}

.field-select:focus {
  outline: none;
  ring-width: 2px; /* focus:ring-2 */
  ring-color: rgb(59, 130, 246); /* focus:ring-blue-500 */
  border-color: rgb(59, 130, 246); /* focus:border-blue-500 */
}

/* Operator Selection */
.operator-select-container {
  flex: 0 0 140px;
}

.operator-select {
  width: 100%;
  height: 2.25rem; /* h-9 */
  padding: 0 0.75rem; /* px-3 */
  font-size: 0.875rem; /* text-sm */
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  border-radius: 0.375rem; /* rounded-md */
  background: white;
  cursor: pointer;
  transition: all 150ms ease;
}

/* Value Input */
.value-input-container {
  flex: 1;
  min-width: 0;
}

.value-input {
  width: 100%;
  height: 2.25rem; /* h-9 */
  padding: 0 0.75rem; /* px-3 */
  font-size: 0.875rem; /* text-sm */
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  border-radius: 0.375rem; /* rounded-md */
  background: white;
  transition: all 150ms ease;
}

.value-input:focus {
  outline: none;
  ring-width: 2px; /* focus:ring-2 */
  ring-color: rgb(59, 130, 246); /* focus:ring-blue-500 */
  border-color: rgb(59, 130, 246); /* focus:border-blue-500 */
}

.value-input--invalid {
  border-color: rgb(239, 68, 68); /* border-red-500 */
  ring-color: rgb(239, 68, 68); /* focus:ring-red-500 */
}

/* Remove Button */
.remove-condition-button {
  flex: 0 0 auto;
  height: 2.25rem; /* h-9 */
  width: 2.25rem; /* w-9 */
  padding: 0;
  
  /* Colors */
  color: rgb(156, 163, 175); /* text-gray-400 */
  background: transparent;
  border: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  border-radius: 0.375rem; /* rounded-md */
  
  /* Transitions */
  cursor: pointer;
  transition: all 150ms ease;
}

.remove-condition-button:hover {
  color: rgb(239, 68, 68); /* text-red-500 */
  border-color: rgb(252, 165, 165); /* border-red-300 */
  background: rgb(254, 242, 242); /* bg-red-50 */
}

.remove-condition-icon {
  height: 1rem; /* h-4 */
  width: 1rem; /* w-4 */
}
```

### Add Condition Button
```css
.add-condition-container {
  display: flex;
  justify-content: center;
  margin-top: 1rem; /* mt-4 */
}

.add-condition-button {
  /* Layout */
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  padding: 0.75rem 1.5rem; /* py-3 px-6 */
  
  /* Colors */
  color: rgb(59, 130, 246); /* text-blue-500 */
  background: white;
  border: 2px dashed rgb(147, 197, 253); /* border-blue-300 */
  border-radius: 0.5rem; /* rounded-lg */
  
  /* Typography */
  font-size: 0.875rem; /* text-sm */
  font-weight: 500; /* font-medium */
  
  /* Transitions */
  cursor: pointer;
  transition: all 200ms ease;
}

.add-condition-button:hover {
  color: rgb(37, 99, 235); /* text-blue-600 */
  border-color: rgb(96, 165, 250); /* border-blue-400 */
  background: rgb(239, 246, 255); /* bg-blue-50 */
}

.add-condition-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.add-condition-icon {
  height: 1rem; /* h-4 */
  width: 1rem; /* w-4 */
}
```

### Search Results Summary
```css
.search-results-summary {
  /* Container */
  padding: 0.75rem 1.5rem; /* py-3 px-6 */
  border-top: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  background: rgb(249, 250, 251); /* bg-gray-50 */
  
  /* Layout */
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.results-count {
  font-size: 0.875rem; /* text-sm */
  color: rgb(75, 85, 99); /* text-gray-600 */
}

.results-count-number {
  font-weight: 600; /* font-semibold */
  color: rgb(17, 24, 39); /* text-gray-900 */
}

.search-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
}

.search-button {
  /* Layout */
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  padding: 0.5rem 1rem; /* py-2 px-4 */
  
  /* Colors */
  color: white;
  background: rgb(59, 130, 246); /* bg-blue-500 */
  border: none;
  border-radius: 0.375rem; /* rounded-md */
  
  /* Typography */
  font-size: 0.875rem; /* text-sm */
  font-weight: 500; /* font-medium */
  
  /* Transitions */
  cursor: pointer;
  transition: all 150ms ease;
}

.search-button:hover {
  background: rgb(37, 99, 235); /* bg-blue-600 */
}

.search-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.clear-button {
  /* Layout */
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  padding: 0.5rem 1rem; /* py-2 px-4 */
  
  /* Colors */
  color: rgb(107, 114, 128); /* text-gray-500 */
  background: white;
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  border-radius: 0.375rem; /* rounded-md */
  
  /* Typography */
  font-size: 0.875rem; /* text-sm */
  font-weight: 500; /* font-medium */
  
  /* Transitions */
  cursor: pointer;
  transition: all 150ms ease;
}

.clear-button:hover {
  color: rgb(75, 85, 99); /* text-gray-600 */
  border-color: rgb(156, 163, 175); /* border-gray-400 */
}
```

### Saved Queries Section
```css
.saved-queries-section {
  /* Container */
  padding: 1rem 1.5rem; /* py-4 px-6 */
  border-bottom: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  background: rgb(249, 250, 251); /* bg-gray-50 */
}

.saved-queries-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem; /* mb-3 */
}

.saved-queries-title {
  font-size: 0.875rem; /* text-sm */
  font-weight: 600; /* font-semibold */
  color: rgb(17, 24, 39); /* text-gray-900 */
}

.saved-queries-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem; /* gap-2 */
}

.saved-query-item {
  /* Layout */
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  padding: 0.375rem 0.75rem; /* py-1.5 px-3 */
  
  /* Colors */
  color: rgb(75, 85, 99); /* text-gray-600 */
  background: white;
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  border-radius: 0.375rem; /* rounded-md */
  
  /* Typography */
  font-size: 0.75rem; /* text-xs */
  font-weight: 500; /* font-medium */
  
  /* Transitions */
  cursor: pointer;
  transition: all 150ms ease;
}

.saved-query-item:hover {
  color: rgb(59, 130, 246); /* text-blue-500 */
  border-color: rgb(147, 197, 253); /* border-blue-300 */
  background: rgb(239, 246, 255); /* bg-blue-50 */
}

.saved-query-item--active {
  color: rgb(37, 99, 235); /* text-blue-600 */
  border-color: rgb(59, 130, 246); /* border-blue-500 */
  background: rgb(219, 234, 254); /* bg-blue-100 */
}
```

## Field Type Implementations

### Text Field Input
```tsx
const TextFieldInput = ({ 
  field, 
  operator, 
  value, 
  onChange, 
  isInvalid 
}) => {
  const getPlaceholder = () => {
    switch (operator) {
      case 'contains':
        return 'Enter text to search for...'
      case 'starts_with':
        return 'Enter starting text...'
      case 'ends_with':
        return 'Enter ending text...'
      case 'equals':
        return 'Enter exact text...'
      default:
        return field.placeholder || 'Enter value...'
    }
  }

  return (
    <input
      type="text"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={getPlaceholder()}
      className={`value-input ${isInvalid ? 'value-input--invalid' : ''}`}
    />
  )
}
```

### Number Field Input
```tsx
const NumberFieldInput = ({ 
  field, 
  operator, 
  value, 
  onChange, 
  isInvalid 
}) => {
  const isBetweenOperator = operator === 'between' || operator === 'not_between'

  if (isBetweenOperator) {
    return (
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={value?.min || ''}
          onChange={(e) => onChange({ ...value, min: e.target.value })}
          placeholder="Min"
          min={field.min}
          max={field.max}
          className={`value-input flex-1 ${isInvalid ? 'value-input--invalid' : ''}`}
        />
        <span className="text-gray-400 text-sm">to</span>
        <input
          type="number"
          value={value?.max || ''}
          onChange={(e) => onChange({ ...value, max: e.target.value })}
          placeholder="Max"
          min={field.min}
          max={field.max}
          className={`value-input flex-1 ${isInvalid ? 'value-input--invalid' : ''}`}
        />
      </div>
    )
  }

  return (
    <input
      type="number"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={field.placeholder || 'Enter number...'}
      min={field.min}
      max={field.max}
      className={`value-input ${isInvalid ? 'value-input--invalid' : ''}`}
    />
  )
}
```

### Date Field Input
```tsx
const DateFieldInput = ({ 
  field, 
  operator, 
  value, 
  onChange, 
  isInvalid 
}) => {
  const isBetweenOperator = operator === 'between' || operator === 'not_between'

  if (isBetweenOperator) {
    return (
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={value?.start || ''}
          onChange={(e) => onChange({ ...value, start: e.target.value })}
          className={`value-input flex-1 ${isInvalid ? 'value-input--invalid' : ''}`}
        />
        <span className="text-gray-400 text-sm">to</span>
        <input
          type="date"
          value={value?.end || ''}
          onChange={(e) => onChange({ ...value, end: e.target.value })}
          className={`value-input flex-1 ${isInvalid ? 'value-input--invalid' : ''}`}
        />
      </div>
    )
  }

  return (
    <input
      type="date"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className={`value-input ${isInvalid ? 'value-input--invalid' : ''}`}
    />
  )
}
```

### Select Field Input
```tsx
const SelectFieldInput = ({ 
  field, 
  operator, 
  value, 
  onChange, 
  isInvalid 
}) => {
  const isMultipleOperator = operator === 'in' || operator === 'not_in'

  if (isMultipleOperator) {
    return (
      <MultiSelect
        options={field.options}
        value={value || []}
        onChange={onChange}
        placeholder="Select options..."
        className={isInvalid ? 'value-input--invalid' : ''}
      />
    )
  }

  return (
    <select
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className={`value-input ${isInvalid ? 'value-input--invalid' : ''}`}
    >
      <option value="">Select option...</option>
      {field.options?.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
```

### Boolean Field Input
```tsx
const BooleanFieldInput = ({ 
  field, 
  operator, 
  value, 
  onChange, 
  isInvalid 
}) => {
  // Boolean fields typically only use equals/not_equals operators
  return (
    <select
      value={value !== undefined ? String(value) : ''}
      onChange={(e) => onChange(e.target.value === 'true')}
      className={`value-input ${isInvalid ? 'value-input--invalid' : ''}`}
    >
      <option value="">Select...</option>
      <option value="true">Yes</option>
      <option value="false">No</option>
    </select>
  )
}
```

## Operator Configurations

### Field Type to Operators Mapping
```tsx
const getOperatorsForFieldType = (fieldType: string): FilterOperator[] => {
  const operatorMap: Record<string, FilterOperator[]> = {
    text: [
      'equals', 'not_equals',
      'contains', 'not_contains',
      'starts_with', 'ends_with',
      'is_empty', 'is_not_empty'
    ],
    number: [
      'equals', 'not_equals',
      'greater_than', 'less_than',
      'greater_than_or_equal', 'less_than_or_equal',
      'between', 'not_between',
      'is_null', 'is_not_null'
    ],
    date: [
      'equals', 'not_equals',
      'greater_than', 'less_than',
      'greater_than_or_equal', 'less_than_or_equal',
      'between', 'not_between',
      'is_null', 'is_not_null'
    ],
    select: [
      'equals', 'not_equals',
      'in', 'not_in',
      'is_null', 'is_not_null'
    ],
    multiselect: [
      'contains', 'not_contains',
      'in', 'not_in',
      'is_empty', 'is_not_empty'
    ],
    boolean: [
      'equals', 'not_equals',
      'is_null', 'is_not_null'
    ]
  }

  return operatorMap[fieldType] || operatorMap.text
}
```

### Operator Display Labels
```tsx
const getOperatorLabel = (operator: FilterOperator): string => {
  const labelMap: Record<FilterOperator, string> = {
    equals: 'equals',
    not_equals: 'does not equal',
    contains: 'contains',
    not_contains: 'does not contain',
    starts_with: 'starts with',
    ends_with: 'ends with',
    greater_than: 'is greater than',
    less_than: 'is less than',
    greater_than_or_equal: 'is greater than or equal to',
    less_than_or_equal: 'is less than or equal to',
    between: 'is between',
    not_between: 'is not between',
    in: 'is one of',
    not_in: 'is not one of',
    is_empty: 'is empty',
    is_not_empty: 'is not empty',
    is_null: 'is null',
    is_not_null: 'is not null'
  }

  return labelMap[operator] || operator
}
```

## State Management

### Query State Hook
```tsx
const useAdvancedFilterQuery = (initialQuery?: FilterQuery) => {
  const [query, setQuery] = useState<FilterQuery>(
    initialQuery || {
      conditions: [],
      logicalOperator: 'AND',
      textSearch: ''
    }
  )

  const addCondition = useCallback(() => {
    const newCondition: FilterCondition = {
      id: generateId(),
      field: '',
      operator: 'equals',
      value: null,
      isValid: false
    }

    setQuery(prev => ({
      ...prev,
      conditions: [...prev.conditions, newCondition]
    }))
  }, [])

  const removeCondition = useCallback((index: number) => {
    setQuery(prev => ({
      ...prev,
      conditions: prev.conditions.filter((_, i) => i !== index)
    }))
  }, [])

  const updateCondition = useCallback((index: number, condition: FilterCondition) => {
    setQuery(prev => ({
      ...prev,
      conditions: prev.conditions.map((c, i) => i === index ? condition : c)
    }))
  }, [])

  const setLogicalOperator = useCallback((operator: 'AND' | 'OR') => {
    setQuery(prev => ({ ...prev, logicalOperator: operator }))
  }, [])

  const clearQuery = useCallback(() => {
    setQuery({
      conditions: [],
      logicalOperator: 'AND',
      textSearch: ''
    })
  }, [])

  const isQueryValid = useMemo(() => {
    return query.conditions.length > 0 && 
           query.conditions.every(condition => condition.isValid)
  }, [query.conditions])

  return {
    query,
    setQuery,
    addCondition,
    removeCondition,
    updateCondition,
    setLogicalOperator,
    clearQuery,
    isQueryValid
  }
}
```

### Validation Hook
```tsx
const useConditionValidation = (
  condition: FilterCondition, 
  field: SearchableField
) => {
  const validate = useCallback((condition: FilterCondition): ValidationResult => {
    const errors: string[] = []

    // Field validation
    if (!condition.field) {
      errors.push('Field is required')
    }

    // Operator validation
    if (!condition.operator) {
      errors.push('Operator is required')
    }

    // Value validation
    const requiresValue = !['is_empty', 'is_not_empty', 'is_null', 'is_not_null']
      .includes(condition.operator)

    if (requiresValue) {
      if (condition.value === null || condition.value === undefined || condition.value === '') {
        errors.push('Value is required')
      } else {
        // Type-specific validation
        switch (field.type) {
          case 'number':
            if (isNaN(Number(condition.value))) {
              errors.push('Value must be a number')
            }
            if (field.min !== undefined && Number(condition.value) < field.min) {
              errors.push(`Value must be at least ${field.min}`)
            }
            if (field.max !== undefined && Number(condition.value) > field.max) {
              errors.push(`Value must be at most ${field.max}`)
            }
            break

          case 'date':
            if (!isValidDate(condition.value)) {
              errors.push('Value must be a valid date')
            }
            break

          case 'select':
          case 'multiselect':
            const validOptions = field.options?.map(opt => opt.value) || []
            if (Array.isArray(condition.value)) {
              const invalidValues = condition.value.filter(v => !validOptions.includes(v))
              if (invalidValues.length > 0) {
                errors.push('Some selected values are not valid options')
              }
            } else if (!validOptions.includes(condition.value)) {
              errors.push('Selected value is not a valid option')
            }
            break
        }
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }, [field])

  const validationResult = useMemo(() => {
    return validate(condition)
  }, [condition, validate])

  return validationResult
}
```

## Component Implementation

### Main Advanced Filter Search Component
```tsx
const AdvancedFilterSearch: React.FC<AdvancedFilterSearchProps> = ({
  fields,
  savedQueries = [],
  query,
  isLoading = false,
  resultCount,
  onQueryChange,
  onSearch,
  onSaveQuery,
  onLoadQuery,
  onClearQuery,
  enableSavedQueries = true,
  enableQueryBuilder = true,
  enableTextSearch = true,
  maxConditions = 10,
  className = ''
}) => {
  const {
    query: localQuery,
    addCondition,
    removeCondition,
    updateCondition,
    setLogicalOperator,
    clearQuery: clearLocalQuery,
    isQueryValid
  } = useAdvancedFilterQuery(query)

  // Sync with external query changes
  useEffect(() => {
    if (query && JSON.stringify(query) !== JSON.stringify(localQuery)) {
      // Update local query when external query changes
    }
  }, [query, localQuery])

  // Notify parent of query changes
  useEffect(() => {
    onQueryChange(localQuery)
  }, [localQuery, onQueryChange])

  const handleSearch = () => {
    if (isQueryValid) {
      onSearch(localQuery)
    }
  }

  const handleClearQuery = () => {
    clearLocalQuery()
    onClearQuery()
  }

  return (
    <div className={`advanced-filter-search ${className}`}>
      {/* Header */}
      <div className="advanced-search-header">
        <h2 className="advanced-search-title">Advanced Search</h2>
        <div className="advanced-search-actions">
          {enableSavedQueries && onSaveQuery && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const name = prompt('Enter query name:')
                if (name) onSaveQuery(name, localQuery)
              }}
              disabled={!isQueryValid}
            >
              Save Query
            </Button>
          )}
        </div>
      </div>

      {/* Saved Queries */}
      {enableSavedQueries && savedQueries.length > 0 && (
        <div className="saved-queries-section">
          <div className="saved-queries-header">
            <h3 className="saved-queries-title">Saved Queries</h3>
          </div>
          <div className="saved-queries-list">
            {savedQueries.map(savedQuery => (
              <button
                key={savedQuery.id}
                className="saved-query-item"
                onClick={() => onLoadQuery?.(savedQuery.id)}
              >
                {savedQuery.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Query Builder */}
      {enableQueryBuilder && (
        <QueryBuilder
          fields={fields}
          conditions={localQuery.conditions}
          logicalOperator={localQuery.logicalOperator}
          onAddCondition={addCondition}
          onRemoveCondition={removeCondition}
          onUpdateCondition={updateCondition}
          onChangeLogicalOperator={setLogicalOperator}
          maxConditions={maxConditions}
        />
      )}

      {/* Results Summary & Actions */}
      <div className="search-results-summary">
        <div className="results-count">
          {resultCount !== undefined && (
            <>
              <span className="results-count-number">{resultCount}</span>
              {' '}result{resultCount !== 1 ? 's' : ''} found
            </>
          )}
        </div>
        <div className="search-actions">
          <button
            className="clear-button"
            onClick={handleClearQuery}
            disabled={localQuery.conditions.length === 0}
          >
            <X className="h-4 w-4" />
            Clear
          </button>
          <button
            className="search-button"
            onClick={handleSearch}
            disabled={!isQueryValid || isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            Search
          </button>
        </div>
      </div>
    </div>
  )
}
```

### Query Builder Component
```tsx
const QueryBuilder: React.FC<QueryBuilderProps> = ({
  fields,
  conditions,
  logicalOperator,
  onAddCondition,
  onRemoveCondition,
  onUpdateCondition,
  onChangeLogicalOperator,
  maxConditions = 10
}) => {
  return (
    <div className="query-builder">
      {/* Header with logical operator toggle */}
      {conditions.length > 1 && (
        <div className="query-builder-header">
          <div className="logical-operator-toggle">
            <span className="logical-operator-label">Match:</span>
            <div className="logical-operator-buttons">
              <button
                className={`logical-operator-button ${
                  logicalOperator === 'AND' ? 'logical-operator-button--active' : ''
                }`}
                onClick={() => onChangeLogicalOperator('AND')}
              >
                ALL
              </button>
              <button
                className={`logical-operator-button ${
                  logicalOperator === 'OR' ? 'logical-operator-button--active' : ''
                }`}
                onClick={() => onChangeLogicalOperator('OR')}
              >
                ANY
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Condition rows */}
      <div className="conditions-list">
        {conditions.map((condition, index) => (
          <FilterConditionRow
            key={condition.id}
            condition={condition}
            fields={fields}
            index={index}
            isFirst={index === 0}
            isLast={index === conditions.length - 1}
            logicalOperator={logicalOperator}
            showRemove={conditions.length > 1}
            onUpdate={(updatedCondition) => onUpdateCondition(index, updatedCondition)}
            onRemove={() => onRemoveCondition(index)}
          />
        ))}
      </div>

      {/* Add condition button */}
      <div className="add-condition-container">
        <button
          className="add-condition-button"
          onClick={onAddCondition}
          disabled={conditions.length >= maxConditions}
        >
          <Plus className="add-condition-icon" />
          Add Condition
        </button>
      </div>
    </div>
  )
}
```

## Accessibility Features

### ARIA Implementation
```tsx
// Advanced Search Container
<div
  className="advanced-filter-search"
  role="search"
  aria-labelledby="advanced-search-title"
  aria-describedby="advanced-search-description"
>

// Query Builder
<div
  className="query-builder"
  role="group"
  aria-labelledby="query-builder-title"
>

// Logical Operator Toggle
<div
  role="radiogroup"
  aria-labelledby="logical-operator-label"
>
  <button
    role="radio"
    aria-checked={logicalOperator === 'AND'}
    aria-describedby="and-operator-description"
  >
    ALL
  </button>
</div>

// Filter Condition
<div
  className="filter-condition"
  role="group"
  aria-labelledby={`condition-${index}-label`}
  aria-describedby={condition.error ? `condition-${index}-error` : undefined}
>

// Field Selection
<select
  aria-label="Select field to filter"
  aria-describedby="field-help-text"
  aria-invalid={!condition.field}
>

// Error Messages
{condition.error && (
  <div
    id={`condition-${index}-error`}
    role="alert"
    aria-live="polite"
    className="error-message"
  >
    {condition.error}
  </div>
)}
```

### Keyboard Navigation
```tsx
const handleKeyDown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'Enter':
      if (event.ctrlKey || event.metaKey) {
        // Ctrl+Enter to search
        event.preventDefault()
        handleSearch()
      }
      break
    
    case 'Escape':
      // Clear current input or close dropdowns
      event.preventDefault()
      clearCurrentInput()
      break
    
    case 'Tab':
      // Allow normal tab navigation
      break
    
    case 'ArrowDown':
      if (event.altKey) {
        // Alt+Down to open dropdown
        event.preventDefault()
        openDropdown()
      }
      break
  }
}
```

## Testing Guidelines

### Component Testing
```tsx
describe('AdvancedFilterSearch', () => {
  const mockFields = [
    { key: 'name', label: 'Product Name', type: 'text' },
    { key: 'price', label: 'Price', type: 'number', min: 0 },
    { key: 'category', label: 'Category', type: 'select', options: [
      { value: 'electronics', label: 'Electronics' },
      { value: 'clothing', label: 'Clothing' }
    ]}
  ]

  it('renders query builder correctly', () => {
    render(
      <AdvancedFilterSearch
        fields={mockFields}
        query={{ conditions: [], logicalOperator: 'AND' }}
        onQueryChange={jest.fn()}
        onSearch={jest.fn()}
        onClearQuery={jest.fn()}
      />
    )
    
    expect(screen.getByRole('search')).toBeInTheDocument()
    expect(screen.getByText('Add Condition')).toBeInTheDocument()
  })

  it('adds and removes conditions', async () => {
    const onQueryChange = jest.fn()
    
    render(
      <AdvancedFilterSearch
        fields={mockFields}
        query={{ conditions: [], logicalOperator: 'AND' }}
        onQueryChange={onQueryChange}
        onSearch={jest.fn()}
        onClearQuery={jest.fn()}
      />
    )
    
    // Add condition
    await user.click(screen.getByText('Add Condition'))
    expect(onQueryChange).toHaveBeenCalledWith(
      expect.objectContaining({
        conditions: expect.arrayContaining([
          expect.objectContaining({ field: '', operator: 'equals' })
        ])
      })
    )
  })

  it('validates conditions correctly', async () => {
    const query = {
      conditions: [
        { id: '1', field: 'price', operator: 'greater_than', value: 'invalid', isValid: false }
      ],
      logicalOperator: 'AND'
    }
    
    render(
      <AdvancedFilterSearch
        fields={mockFields}
        query={query}
        onQueryChange={jest.fn()}
        onSearch={jest.fn()}
        onClearQuery={jest.fn()}
      />
    )
    
    expect(screen.getByRole('button', { name: /search/i })).toBeDisabled()
  })
})
```

### Integration Testing
```tsx
describe('AdvancedFilterSearch Integration', () => {
  it('performs complete search workflow', async () => {
    const onSearch = jest.fn()
    
    render(
      <AdvancedFilterSearch
        fields={mockFields}
        query={{ conditions: [], logicalOperator: 'AND' }}
        onQueryChange={jest.fn()}
        onSearch={onSearch}
        onClearQuery={jest.fn()}
      />
    )
    
    // Add condition
    await user.click(screen.getByText('Add Condition'))
    
    // Select field
    await user.selectOptions(
      screen.getByLabelText('Select field to filter'),
      'name'
    )
    
    // Select operator
    await user.selectOptions(
      screen.getByLabelText('Select operator'),
      'contains'
    )
    
    // Enter value
    await user.type(
      screen.getByPlaceholderText('Enter text to search for...'),
      'laptop'
    )
    
    // Search
    await user.click(screen.getByRole('button', { name: /search/i }))
    
    expect(onSearch).toHaveBeenCalledWith({
      conditions: [{
        id: expect.any(String),
        field: 'name',
        operator: 'contains',
        value: 'laptop',
        isValid: true
      }],
      logicalOperator: 'AND'
    })
  })
})
```

## Migration Guide

### From Basic Search to Advanced Filter
```tsx
// Before: Basic search input
const BasicSearch = ({ onSearch }) => (
  <input
    type="text"
    placeholder="Search..."
    onChange={(e) => onSearch(e.target.value)}
  />
)

// After: Advanced filter search
const EnhancedSearch = ({ fields, onSearch }) => {
  const [query, setQuery] = useState({ conditions: [], logicalOperator: 'AND' })

  const handleSearch = (filterQuery) => {
    // Convert advanced query to search parameters
    const searchParams = convertQueryToParams(filterQuery)
    onSearch(searchParams)
  }

  return (
    <AdvancedFilterSearch
      fields={fields}
      query={query}
      onQueryChange={setQuery}
      onSearch={handleSearch}
      onClearQuery={() => setQuery({ conditions: [], logicalOperator: 'AND' })}
    />
  )
}
```

This comprehensive advanced filter search design system provides a powerful, flexible, and user-friendly interface for building complex search queries with visual feedback and progressive disclosure of advanced features.