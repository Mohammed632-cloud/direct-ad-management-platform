# Floating Dropdown Design Patterns

**Component Names:** 📦 **FloatingDropdown** • 📦 **DropdownMenu**

Comprehensive design patterns for floating dropdowns and field interfaces, providing elegant dropdown interactions with smooth animations and consistent styling.

## Design Principles

### Visual Consistency
- **Ocean Theme Integration**: Matches brand colors and styling
- **Smooth Animations**: CSS-based animations for open/close states
- **Professional Appearance**: Clean, modern dropdown styling
- **Responsive Design**: Adapts to different screen sizes

### Interaction Patterns
- **Click Outside Handling**: Automatic closing when clicking elsewhere
- **Keyboard Navigation**: Full keyboard support with proper focus management
- **State Management**: Clear visual feedback for active/inactive states
- **Accessibility**: ARIA attributes and screen reader support

## Core Components

### Floating Dropdown Container
The main container that handles positioning, animations, and click-outside behavior.

```tsx
interface FloatingDropdownProps {
  isOpen: boolean
  onClose: () => void
  trigger: React.ReactNode
  children: React.ReactNode
  width?: string
  maxHeight?: string
  position?: 'left' | 'right'
}
```

### Trigger Button
Standardized button that opens/closes the dropdown with visual state indicators.

```tsx
interface TriggerButtonProps {
  isOpen: boolean
  hasActiveState?: boolean
  activeCount?: number
  icon?: React.ReactNode
  label: string
  onClick: () => void
}
```

### Dropdown Section
Organized content sections within dropdowns for better information hierarchy.

```tsx
interface DropdownSectionProps {
  title: string
  children: React.ReactNode
  className?: string
}
```

## Visual Design Specifications

### Container Styling
```css
.floating-dropdown {
  /* Positioning */
  position: absolute;
  top: 100%;
  margin-top: 0.25rem;
  z-index: 50;
  
  /* Appearance */
  background: white;
  border: 1px solid rgb(229, 231, 235); /* gray-200 */
  border-radius: 0.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 
              0 4px 6px -2px rgba(0, 0, 0, 0.05);
  
  /* Animation */
  animation: dropdown-open 200ms ease-out;
  transform-origin: top left;
}
```

### Trigger Button States
```css
/* Default State */
.floating-trigger {
  height: 2rem;
  padding: 0 0.75rem;
  border: 1px solid rgb(209, 213, 219); /* gray-300 */
  background: rgb(249, 250, 251); /* gray-50 */
  color: rgb(55, 65, 81); /* gray-700 */
  transition: all 200ms ease;
}

/* Active State */
.floating-trigger.active {
  border-color: rgb(147, 197, 253); /* blue-300 */
  background: rgb(219, 234, 254); /* blue-50 */
  color: rgb(29, 78, 216); /* blue-700 */
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

/* Open State */
.floating-trigger.open {
  box-shadow: 0 0 0 2px rgba(147, 197, 253, 0.5); /* blue-300/50 */
}
```

## Animation System

### Keyframe Definitions
```css
@keyframes dropdown-open {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(-4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes dropdown-close {
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.95) translateY(-4px);
  }
}
```

### Animation Timing
- **Open Duration**: 200ms with ease-out timing
- **Close Duration**: 150ms with ease-in timing
- **Transform Origin**: Positioned based on dropdown alignment

## State Management Patterns

### Basic State Hook
```tsx
const useFloatingField = (initialState = { isOpen: false }) => {
  const [state, setState] = useState(initialState)

  const open = useCallback(() => {
    setState(prev => ({ ...prev, isOpen: true }))
  }, [])

  const close = useCallback(() => {
    setState(prev => ({ ...prev, isOpen: false }))
  }, [])

  const toggle = useCallback(() => {
    setState(prev => ({ ...prev, isOpen: !prev.isOpen }))
  }, [])

  return { state, open, close, toggle }
}
```

### Multiple Fields Management
```tsx
const useMultipleFloatingFields = () => {
  const [fields, setFields] = useState({})

  const openField = useCallback((fieldId) => {
    setFields(prev => ({
      ...prev,
      [fieldId]: { ...prev[fieldId], isOpen: true }
    }))
  }, [])

  const closeAllFields = useCallback(() => {
    setFields(prev => {
      const updated = { ...prev }
      Object.keys(updated).forEach(key => {
        updated[key] = { ...updated[key], isOpen: false }
      })
      return updated
    })
  }, [])

  return { fields, openField, closeAllFields }
}
```

## Accessibility Features

### ARIA Implementation
```tsx
// Trigger Button
<button
  aria-expanded={isOpen}
  aria-haspopup="true"
  aria-controls="dropdown-menu"
  aria-label="Open filter options"
>

// Dropdown Container
<div
  id="dropdown-menu"
  role="menu"
  aria-label="Filter options"
  tabIndex={-1}
>

// Section Headers
<h3
  id="section-header-id"
  className="text-sm font-medium text-gray-700"
>
  Section Title
</h3>

// Section Content
<div
  role="group"
  aria-labelledby="section-header-id"
>
```

### Keyboard Navigation
```tsx
const handleKeyDown = (event) => {
  if (!isOpen) return

  switch (event.key) {
    case 'Escape':
      event.preventDefault()
      close()
      triggerRef.current?.focus()
      break
    
    case 'Tab':
      // Allow normal tab navigation
      break
    
    case 'ArrowDown':
      event.preventDefault()
      // Focus next item
      break
    
    case 'ArrowUp':
      event.preventDefault()
      // Focus previous item
      break
  }
}
```

## Common Patterns

### Basic Filter Dropdown
```tsx
const FilterDropdown = () => {
  const { state, toggle, close } = useFloatingField()
  const [filters, setFilters] = useState([])

  return (
    <FloatingDropdown
      isOpen={state.isOpen}
      onClose={close}
      trigger={
        <TriggerButton
          isOpen={state.isOpen}
          hasActiveState={filters.length > 0}
          activeCount={filters.length}
          icon={<Filter className="h-4 w-4" />}
          label="Filters"
          onClick={toggle}
        />
      }
    >
      <DropdownSection title="Quick Filters">
        {/* Filter options */}
      </DropdownSection>
    </FloatingDropdown>
  )
}
```

### Multi-Section Dropdown
```tsx
const MultiSectionDropdown = () => {
  const { state, toggle, close } = useFloatingField()
  const [selectedItems, setSelectedItems] = useState([])

  const sections = [
    { id: 'categories', title: 'Categories', items: [...] },
    { id: 'status', title: 'Status', items: [...] },
    { id: 'priority', title: 'Priority', items: [...] }
  ]

  return (
    <FloatingDropdown
      isOpen={state.isOpen}
      onClose={close}
      width="w-96"
      trigger={
        <TriggerButton
          isOpen={state.isOpen}
          hasActiveState={selectedItems.length > 0}
          activeCount={selectedItems.length}
          icon={<Settings className="h-4 w-4" />}
          label="Options"
          onClick={toggle}
        />
      }
    >
      {sections.map((section, index) => (
        <div key={section.id}>
          <DropdownSection title={section.title}>
            {/* Section content */}
          </DropdownSection>
          {index < sections.length - 1 && (
            <div className="mx-3 my-2 border-t border-gray-200" />
          )}
        </div>
      ))}
    </FloatingDropdown>
  )
}
```

### Searchable Dropdown
```tsx
const SearchableDropdown = () => {
  const { state, toggle, close } = useFloatingField()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedItems, setSelectedItems] = useState([])

  const filteredItems = allItems.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <FloatingDropdown
      isOpen={state.isOpen}
      onClose={close}
      trigger={
        <TriggerButton
          isOpen={state.isOpen}
          hasActiveState={selectedItems.length > 0}
          activeCount={selectedItems.length}
          icon={<Search className="h-4 w-4" />}
          label="Technologies"
          onClick={toggle}
        />
      }
    >
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search technologies..."
            className="pl-8 h-8"
          />
        </div>
      </div>
      {/* Filtered results */}
    </FloatingDropdown>
  )
}
```

## Responsive Design

### Mobile Adaptations
```css
@media (max-width: 639px) {
  .floating-dropdown {
    left: 0;
    right: 0;
    width: auto;
    margin: 0 1rem;
  }
  
  .floating-trigger {
    width: 100%;
    justify-content: center;
  }
}
```

### Tablet Considerations
- Maintain touch-friendly target sizes
- Adjust dropdown widths for tablet viewports
- Ensure proper spacing for touch interactions

## Performance Optimization

### Memoization
```tsx
// Memoize expensive calculations
const filteredItems = useMemo(() => {
  return items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
}, [items, searchTerm])
```

### Debounced Search
```tsx
const debouncedSearch = useDebounce(searchTerm, 300)
```

### Lazy Loading
```tsx
const HeavyDropdownContent = lazy(() => import('./HeavyDropdownContent'))

const OptimizedDropdown = ({ isOpen, ...props }) => (
  <FloatingDropdown isOpen={isOpen} {...props}>
    {isOpen && (
      <Suspense fallback={<LoadingSpinner />}>
        <HeavyDropdownContent />
      </Suspense>
    )}
  </FloatingDropdown>
)
```

## Testing Guidelines

### Functionality Tests
- Dropdown opens/closes on trigger click
- Click outside closes dropdown
- Keyboard navigation works properly
- State management functions correctly

### Accessibility Tests
- Screen reader compatibility
- Keyboard-only navigation
- Focus management
- ARIA attributes present

### Visual Tests
- Animations are smooth
- Positioning works on all screen sizes
- Themes render correctly
- Responsive behavior functions

## Migration Path

### From Basic Dropdowns
```tsx
// Before: Basic HTML select
<select>
  <option>Option 1</option>
  <option>Option 2</option>
</select>

// After: Floating dropdown
<FloatingDropdown
  trigger={<TriggerButton label="Select Option" />}
>
  <DropdownSection title="Options">
    <Button onClick={() => selectOption('option1')}>Option 1</Button>
    <Button onClick={() => selectOption('option2')}>Option 2</Button>
  </DropdownSection>
</FloatingDropdown>
```

This design pattern provides a comprehensive foundation for implementing elegant, accessible, and performant floating dropdowns throughout the application.