# Card View Design Patterns

**Component Name:** 📦 **CardView**

Comprehensive design patterns for card-based layouts that provide flexible, responsive data presentation with consistent visual hierarchy and interactive elements.

## Design Principles

### Visual Hierarchy
- **Clear Information Architecture**: Primary, secondary, and tertiary content levels
- **Scannable Layout**: Easy to quickly identify key information
- **Consistent Spacing**: Predictable rhythm and visual flow
- **Action Accessibility**: Clear, accessible interactive elements

### Responsive Design
- **Fluid Grid System**: Adapts to container width automatically
- **Breakpoint Behavior**: Optimized layouts for different screen sizes
- **Touch-Friendly**: Adequate spacing and target sizes for mobile
- **Content Prioritization**: Most important information remains visible

### Interaction Patterns
- **Hover States**: Subtle feedback for interactive elements
- **Selection States**: Clear visual indication of selected items
- **Bulk Operations**: Support for multi-selection and batch actions
- **Progressive Disclosure**: Additional details available on demand

## Core Components

### Base Card Component
The foundational card structure that all card variants extend.

```tsx
interface BaseCardProps {
  // Content
  children: React.ReactNode
  
  // Interaction
  onClick?: () => void
  onSelect?: (selected: boolean) => void
  isSelected?: boolean
  isSelectable?: boolean
  
  // Styling
  variant?: 'default' | 'compact' | 'detailed' | 'media'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  
  // State
  isLoading?: boolean
  isDisabled?: boolean
  hasError?: boolean
}
```

### Data Card Component
Specialized card for displaying structured data with consistent field layouts.

```tsx
interface DataCardProps extends BaseCardProps {
  // Data structure
  title: string
  subtitle?: string
  description?: string
  metadata?: MetadataField[]
  tags?: Tag[]
  status?: StatusBadge
  
  // Actions
  primaryAction?: ActionButton
  secondaryActions?: ActionButton[]
  
  // Media
  image?: string | React.ReactNode
  icon?: React.ReactNode
  
  // Layout
  layout?: 'vertical' | 'horizontal' | 'media-left' | 'media-top'
}
```

### Card Grid Container
Responsive grid container that manages card layout and spacing.

```tsx
interface CardGridProps {
  // Layout
  columns?: 'auto' | 1 | 2 | 3 | 4 | 5 | 6
  gap?: 'sm' | 'md' | 'lg'
  minCardWidth?: number
  maxCardWidth?: number
  
  // Behavior
  enableSelection?: boolean
  enableBulkActions?: boolean
  selectionMode?: 'single' | 'multiple'
  
  // Data
  children: React.ReactNode
  loading?: boolean
  empty?: React.ReactNode
}
```

## Visual Design Specifications

### Base Card Styling (Updated to Match Product Cards)
```css
.card-base {
  /* Container - Updated to match product card appearance */
  background: white;
  border: 2px solid rgb(229, 231, 235); /* border-2 border-gray-200 */
  border-radius: 0.5rem; /* rounded-lg */
  
  /* Shadow */
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 
              0 1px 2px 0 rgba(0, 0, 0, 0.06);
  
  /* Transitions */
  transition: all 200ms ease-in-out;
  
  /* Layout - Flex column for proper content distribution */
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

/* Interactive States - Enhanced hover effects */
.card-base:hover {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 
              0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border-color: rgb(209, 213, 219); /* border-gray-300 */
}

.card-base--selectable {
  cursor: pointer;
}

.card-base--selected {
  border-color: rgb(2, 132, 199); /* border-ocean-500 */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 
              0 2px 4px -1px rgba(0, 0, 0, 0.06);
  background: rgb(240, 249, 255); /* bg-ocean-50 */
}

.card-base--disabled {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
}
```

### Card Content Layout
```css
.card-content {
  padding: 1rem; /* p-4 */
  display: flex;
  flex-direction: column;
  gap: 0.75rem; /* space-y-3 */
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid rgb(243, 244, 246); /* border-gray-100 */
}
```

### Typography Hierarchy
```css
/* Card Title - Updated to match product card styling */
.card-title {
  font-size: 1.125rem; /* text-lg */
  font-weight: 600; /* font-semibold */
  color: rgb(7, 89, 133); /* text-ocean-800 */
  line-height: 1.25; /* leading-tight */
  margin: 0;
}

/* Card Subtitle */
.card-subtitle {
  font-size: 0.875rem; /* text-sm */
  font-weight: 500; /* font-medium */
  color: rgb(75, 85, 99); /* text-gray-600 */
  line-height: 1.25;
  margin: 0;
}

/* Card Description */
.card-description {
  font-size: 0.875rem; /* text-sm */
  color: rgb(107, 114, 128); /* text-gray-500 */
  line-height: 1.5; /* leading-relaxed */
  margin: 0;
}

/* Card Metadata */
.card-metadata {
  font-size: 0.75rem; /* text-xs */
  color: rgb(156, 163, 175); /* text-gray-400 */
  line-height: 1.4;
}
```

## Card Variants

### Compact Card
Minimal card for dense layouts with essential information only.

```tsx
const CompactCard = ({ title, subtitle, status, onClick }) => (
  <div className="card-base card-base--compact" onClick={onClick}>
    <div className="card-content p-3">
      <div className="card-header">
        <div className="min-w-0 flex-1">
          <h3 className="card-title text-sm truncate">{title}</h3>
          {subtitle && (
            <p className="card-subtitle text-xs text-gray-500 truncate mt-1">
              {subtitle}
            </p>
          )}
        </div>
        {status && (
          <StatusBadge variant={status.variant} size="sm">
            {status.label}
          </StatusBadge>
        )}
      </div>
    </div>
  </div>
)
```

### Standard Card
Default card layout with balanced information density.

```tsx
const StandardCard = ({ 
  title, 
  subtitle, 
  description, 
  metadata, 
  tags, 
  status,
  primaryAction,
  secondaryActions 
}) => (
  <div className="card-base">
    <div className="card-content">
      <div className="card-header">
        <div className="min-w-0 flex-1">
          <h3 className="card-title">{title}</h3>
          {subtitle && (
            <p className="card-subtitle mt-1">{subtitle}</p>
          )}
        </div>
        {status && (
          <StatusBadge variant={status.variant}>
            {status.label}
          </StatusBadge>
        )}
      </div>
      
      <div className="card-body">
        {description && (
          <p className="card-description">{description}</p>
        )}
        
        {metadata && metadata.length > 0 && (
          <div className="flex flex-wrap gap-2 text-xs text-gray-500">
            {metadata.map((field, index) => (
              <span key={index} className="flex items-center gap-1">
                {field.icon && <field.icon className="h-3 w-3" />}
                <span className="font-medium">{field.label}:</span>
                <span>{field.value}</span>
              </span>
            ))}
          </div>
        )}
        
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.map((tag, index) => (
              <Badge key={index} variant="outline" size="sm">
                {tag.label}
              </Badge>
            ))}
          </div>
        )}
      </div>
      
      {(primaryAction || secondaryActions?.length > 0) && (
        <div className="card-footer">
          <div className="flex items-center gap-2">
            {secondaryActions?.map((action, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                onClick={action.onClick}
                className="h-8 px-3"
              >
                {action.icon && <action.icon className="h-4 w-4 mr-1" />}
                {action.label}
              </Button>
            ))}
          </div>
          {primaryAction && (
            <Button
              variant="default"
              size="sm"
              onClick={primaryAction.onClick}
              className="h-8 px-4"
            >
              {primaryAction.icon && <primaryAction.icon className="h-4 w-4 mr-1" />}
              {primaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  </div>
)
```

### Media Card
Card with prominent image or media content.

```tsx
const MediaCard = ({ 
  title, 
  subtitle, 
  description, 
  image, 
  layout = 'media-top',
  ...props 
}) => (
  <div className={`card-base card-base--media card-base--${layout}`}>
    {layout === 'media-top' && image && (
      <div className="card-media">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover"
        />
      </div>
    )}
    
    <div className={`card-content ${layout === 'media-left' ? 'flex-row' : ''}`}>
      {layout === 'media-left' && image && (
        <div className="card-media flex-shrink-0">
          <img 
            src={image} 
            alt={title}
            className="w-24 h-24 object-cover rounded"
          />
        </div>
      )}
      
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        {subtitle && <p className="card-subtitle mt-1">{subtitle}</p>}
        {description && <p className="card-description mt-2">{description}</p>}
      </div>
    </div>
  </div>
)
```

### Detailed Card
Comprehensive card with extensive information and multiple action areas.

```tsx
const DetailedCard = ({ 
  title, 
  subtitle, 
  description, 
  sections, 
  actions,
  ...props 
}) => (
  <div className="card-base card-base--detailed">
    <div className="card-content">
      <div className="card-header">
        <div className="min-w-0 flex-1">
          <h3 className="card-title text-lg">{title}</h3>
          {subtitle && <p className="card-subtitle mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {actions.header?.map((action, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              onClick={action.onClick}
              className="h-8 w-8 p-0"
            >
              <action.icon className="h-4 w-4" />
            </Button>
          ))}
        </div>
      </div>
      
      {description && (
        <p className="card-description">{description}</p>
      )}
      
      {sections?.map((section, index) => (
        <div key={index} className="card-section">
          {section.title && (
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              {section.title}
            </h4>
          )}
          <div className="space-y-2">
            {section.content}
          </div>
        </div>
      ))}
      
      {actions.footer && (
        <div className="card-footer">
          <div className="flex items-center gap-2">
            {actions.footer.map((action, index) => (
              <Button
                key={index}
                variant={action.variant || 'outline'}
                size="sm"
                onClick={action.onClick}
              >
                {action.icon && <action.icon className="h-4 w-4 mr-1" />}
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
)
```

## Grid Layout Patterns

### Responsive Grid System
```css
.card-grid {
  display: grid;
  gap: 1rem; /* gap-4 */
  width: 100%;
}

/* Auto-fit grid with minimum card width */
.card-grid--auto {
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

/* Fixed column grids */
.card-grid--1 { grid-template-columns: 1fr; }
.card-grid--2 { grid-template-columns: repeat(2, 1fr); }
.card-grid--3 { grid-template-columns: repeat(3, 1fr); }
.card-grid--4 { grid-template-columns: repeat(4, 1fr); }

/* Responsive breakpoints */
@media (max-width: 640px) {
  .card-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
}

@media (min-width: 641px) and (max-width: 768px) {
  .card-grid--auto {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .card-grid--auto {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}

@media (min-width: 1025px) {
  .card-grid--auto {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  }
}
```

### Grid Container Component
```tsx
const CardGrid = ({ 
  children, 
  columns = 'auto', 
  gap = 'md',
  minCardWidth = 280,
  className = '' 
}) => {
  const gridClass = cn(
    'card-grid',
    {
      'card-grid--auto': columns === 'auto',
      [`card-grid--${columns}`]: typeof columns === 'number',
      'gap-2': gap === 'sm',
      'gap-4': gap === 'md',
      'gap-6': gap === 'lg'
    },
    className
  )

  const gridStyle = columns === 'auto' ? {
    gridTemplateColumns: `repeat(auto-fit, minmax(${minCardWidth}px, 1fr))`
  } : undefined

  return (
    <div className={gridClass} style={gridStyle}>
      {children}
    </div>
  )
}
```

## Selection and Bulk Actions

### Selectable Card Enhancement
```tsx
const SelectableCard = ({ 
  isSelected, 
  onSelect, 
  children, 
  ...props 
}) => {
  const handleClick = (e: React.MouseEvent) => {
    if (e.target instanceof HTMLElement && e.target.closest('.card-action')) {
      return // Don't select if clicking on action buttons
    }
    onSelect?.(!isSelected)
  }

  return (
    <div 
      className={cn(
        'card-base card-base--selectable',
        isSelected && 'card-base--selected'
      )}
      onClick={handleClick}
      {...props}
    >
      {/* Selection indicator */}
      <div className="absolute top-2 left-2">
        <div className={cn(
          'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
          isSelected 
            ? 'bg-blue-500 border-blue-500' 
            : 'border-gray-300 bg-white hover:border-gray-400'
        )}>
          {isSelected && (
            <Check className="h-3 w-3 text-white" />
          )}
        </div>
      </div>
      
      {/* Card content with padding for selection indicator */}
      <div className="pl-8">
        {children}
      </div>
    </div>
  )
}
```

### Bulk Actions Bar
```tsx
const BulkActionsBar = ({ 
  selectedCount, 
  totalCount, 
  actions, 
  onSelectAll, 
  onDeselectAll 
}) => (
  <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
    <div className="flex items-center gap-4">
      <span className="text-sm font-medium text-blue-900">
        {selectedCount} of {totalCount} selected
      </span>
      <div className="flex gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onSelectAll}
          className="text-blue-700 hover:text-blue-800"
        >
          Select All
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDeselectAll}
          className="text-blue-700 hover:text-blue-800"
        >
          Clear Selection
        </Button>
      </div>
    </div>
    
    <div className="flex items-center gap-2">
      {actions.map((action, index) => (
        <Button
          key={index}
          variant={action.variant || 'outline'}
          size="sm"
          onClick={action.onClick}
          disabled={action.disabled}
        >
          {action.icon && <action.icon className="h-4 w-4 mr-1" />}
          {action.label}
        </Button>
      ))}
    </div>
  </div>
)
```

## State Management

### Card Selection Hook
```tsx
const useCardSelection = (items: any[], mode: 'single' | 'multiple' = 'multiple') => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const selectItem = useCallback((id: string) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev)
      if (mode === 'single') {
        newSet.clear()
        newSet.add(id)
      } else {
        if (newSet.has(id)) {
          newSet.delete(id)
        } else {
          newSet.add(id)
        }
      }
      return newSet
    })
  }, [mode])

  const selectAll = useCallback(() => {
    if (mode === 'multiple') {
      setSelectedIds(new Set(items.map(item => item.id)))
    }
  }, [items, mode])

  const deselectAll = useCallback(() => {
    setSelectedIds(new Set())
  }, [])

  const isSelected = useCallback((id: string) => {
    return selectedIds.has(id)
  }, [selectedIds])

  const selectedItems = useMemo(() => {
    return items.filter(item => selectedIds.has(item.id))
  }, [items, selectedIds])

  return {
    selectedIds: Array.from(selectedIds),
    selectedItems,
    selectedCount: selectedIds.size,
    selectItem,
    selectAll,
    deselectAll,
    isSelected,
    hasSelection: selectedIds.size > 0
  }
}
```

### Card View State Hook
```tsx
const useCardView = (initialConfig = {}) => {
  const [config, setConfig] = useState({
    columns: 'auto',
    gap: 'md',
    variant: 'standard',
    enableSelection: false,
    selectionMode: 'multiple',
    ...initialConfig
  })

  const updateConfig = useCallback((updates: Partial<typeof config>) => {
    setConfig(prev => ({ ...prev, ...updates }))
  }, [])

  return {
    config,
    updateConfig,
    setColumns: (columns: any) => updateConfig({ columns }),
    setGap: (gap: string) => updateConfig({ gap }),
    setVariant: (variant: string) => updateConfig({ variant }),
    toggleSelection: () => updateConfig({ enableSelection: !config.enableSelection })
  }
}
```

## Accessibility Features

### ARIA Implementation
```tsx
// Card Container
<div
  className="card-base"
  role="article"
  aria-labelledby="card-title-123"
  aria-describedby="card-description-123"
  tabIndex={isSelectable ? 0 : undefined}
>

// Card Title
<h3 
  id="card-title-123"
  className="card-title"
>
  {title}
</h3>

// Card Description
<p 
  id="card-description-123"
  className="card-description"
>
  {description}
</p>

// Selection Checkbox
<div
  role="checkbox"
  aria-checked={isSelected}
  aria-labelledby="card-title-123"
  tabIndex={0}
  onKeyDown={handleKeyDown}
>
```

### Keyboard Navigation
```tsx
const handleKeyDown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault()
      onSelect?.(!isSelected)
      break
    
    case 'ArrowRight':
    case 'ArrowDown':
      event.preventDefault()
      focusNextCard()
      break
    
    case 'ArrowLeft':
    case 'ArrowUp':
      event.preventDefault()
      focusPreviousCard()
      break
    
    case 'Home':
      event.preventDefault()
      focusFirstCard()
      break
    
    case 'End':
      event.preventDefault()
      focusLastCard()
      break
  }
}
```

## Performance Optimization

### Virtual Scrolling for Large Lists
```tsx
const VirtualizedCardGrid = ({ 
  items, 
  cardHeight = 200, 
  cardWidth = 300,
  gap = 16 
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 20 })

  const { columnsPerRow, totalRows } = useMemo(() => {
    if (!containerRef.current) return { columnsPerRow: 1, totalRows: items.length }
    
    const containerWidth = containerRef.current.offsetWidth
    const columnsPerRow = Math.floor((containerWidth + gap) / (cardWidth + gap))
    const totalRows = Math.ceil(items.length / columnsPerRow)
    
    return { columnsPerRow, totalRows }
  }, [items.length, cardWidth, gap])

  const visibleItems = useMemo(() => {
    const startIndex = visibleRange.start * columnsPerRow
    const endIndex = Math.min((visibleRange.end + 1) * columnsPerRow, items.length)
    return items.slice(startIndex, endIndex)
  }, [items, visibleRange, columnsPerRow])

  return (
    <div ref={containerRef} className="card-grid-virtualized">
      <div style={{ height: totalRows * (cardHeight + gap) }}>
        <div 
          style={{ 
            transform: `translateY(${visibleRange.start * (cardHeight + gap)}px)` 
          }}
        >
          <CardGrid columns={columnsPerRow} gap="md">
            {visibleItems.map((item, index) => (
              <DataCard key={item.id} {...item} />
            ))}
          </CardGrid>
        </div>
      </div>
    </div>
  )
}
```

### Lazy Loading Images
```tsx
const LazyImage = ({ src, alt, className, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (imgRef.current) {
      observer.observe(imgRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={imgRef} className={cn('relative overflow-hidden', className)}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <ImageIcon className="h-8 w-8 text-gray-400" />
        </div>
      )}
      {isInView && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          className={cn(
            'transition-opacity duration-300',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
          {...props}
        />
      )}
    </div>
  )
}
```

## Testing Guidelines

### Component Testing
```tsx
describe('DataCard', () => {
  it('renders card content correctly', () => {
    const props = {
      title: 'Test Card',
      subtitle: 'Test Subtitle',
      description: 'Test description'
    }
    
    render(<DataCard {...props} />)
    
    expect(screen.getByRole('article')).toBeInTheDocument()
    expect(screen.getByText('Test Card')).toBeInTheDocument()
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument()
    expect(screen.getByText('Test description')).toBeInTheDocument()
  })

  it('handles selection correctly', async () => {
    const onSelect = jest.fn()
    render(
      <SelectableCard isSelected={false} onSelect={onSelect}>
        <span>Card content</span>
      </SelectableCard>
    )
    
    await user.click(screen.getByRole('article'))
    expect(onSelect).toHaveBeenCalledWith(true)
  })

  it('supports keyboard navigation', async () => {
    const onSelect = jest.fn()
    render(
      <SelectableCard isSelected={false} onSelect={onSelect}>
        <span>Card content</span>
      </SelectableCard>
    )
    
    const card = screen.getByRole('article')
    card.focus()
    
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledWith(true)
  })
})
```

### Grid Layout Testing
```tsx
describe('CardGrid', () => {
  it('applies correct grid classes', () => {
    render(
      <CardGrid columns={3} gap="lg">
        <div>Card 1</div>
        <div>Card 2</div>
      </CardGrid>
    )
    
    const grid = screen.getByRole('grid', { hidden: true })
    expect(grid).toHaveClass('card-grid--3', 'gap-6')
  })

  it('handles responsive layout', () => {
    render(
      <CardGrid columns="auto" minCardWidth={280}>
        <div>Card 1</div>
      </CardGrid>
    )
    
    const grid = screen.getByRole('grid', { hidden: true })
    expect(grid).toHaveStyle({
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
    })
  })
})
```

## Migration Guide

### From List View to Card View
```tsx
// Before: List-based layout
const ProductList = ({ products }) => (
  <div className="space-y-2">
    {products.map(product => (
      <div key={product.id} className="flex items-center p-4 border rounded">
        <span className="font-medium">{product.name}</span>
        <span className="text-gray-500 ml-auto">{product.category}</span>
      </div>
    ))}
  </div>
)

// After: Card-based layout
const ProductCardView = ({ products }) => (
  <CardGrid columns="auto" minCardWidth={280}>
    {products.map(product => (
      <DataCard
        key={product.id}
        title={product.name}
        subtitle={product.category}
        description={product.description}
        metadata={[
          { label: 'SKU', value: product.sku },
          { label: 'Price', value: product.price }
        ]}
        status={{ 
          variant: product.isActive ? 'success' : 'secondary',
          label: product.isActive ? 'Active' : 'Inactive'
        }}
      />
    ))}
  </CardGrid>
)
```

This comprehensive card view design system provides a flexible, accessible, and performant foundation for implementing card-based layouts throughout your application.