# Products Accordion View Design System

**Component Name:** 📦 **ProductsAccordionView**

This document defines the design standards for the Products Accordion View component, based on the actual implementation used in the Magazine Manager products page.

## 🎯 Overview

The Products Accordion View is a specialized layout that groups products by type in collapsible sections. Each section contains a compact table view of products within that type category.

## 📋 Component Structure

### Page Header
```tsx
<div className="mb-6">
  <h2 className="text-xl font-bold text-ocean-800 mb-2">
    Products by Type
  </h2>
  <p className="text-gray-600">
    Products organized by their type categories
  </p>
</div>
```

### Expand/Collapse All Control
```tsx
<div className="flex justify-end mb-4">
  <Button
    variant="ghost"
    onClick={handleExpandCollapseAll}
    className="inline-flex items-center gap-1 text-green-600 hover:text-green-700 text-base font-normal"
  >
    {isAllExpanded ? (
      <>
        <ChevronUp className="h-4 w-4" />
        Collapse All
      </>
    ) : (
      <>
        <ChevronDown className="h-4 w-4" />
        Expand All
      </>
    )}
  </Button>
</div>
```

### Accordion Sections
```tsx
<Accordion 
  type="multiple" 
  value={Array.from(expandedSections)}
  onValueChange={(value) => {
    setExpandedSections(new Set(value))
    setIsAllExpanded(value.length === productsByType.length)
  }}
  className="space-y-2"
>
  {productsByType.map(([type, typeProducts], index) => (
    <AccordionItem 
      key={type} 
      value={type}
      className="bg-white border-b border-gray-200"
    >
      <AccordionTrigger className="flex items-center w-full py-4 px-4 text-ocean-800 text-base leading-6 font-normal hover:no-underline">
        <div className="flex items-center flex-1">
          <div className={`w-1 h-6 rounded-full mr-3 ${getAccentColor(index)}`} />
          <span className="flex-1 text-left">
            {formatTypeLabel(type)} ({typeProducts.length})
          </span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pt-0 pb-4">
        <div className="overflow-hidden">
          <ProductsTable
            products={typeProducts}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
            compact={true}
            selectedRows={selectedRows}
            onRowSelect={onRowSelect}
            loading={loading}
            error={error}
            onSort={onSort}
            onBulkAction={onBulkAction}
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  ))}
</Accordion>
```

## 🎨 Design Specifications

### Typography
- **Page Title**: `text-xl font-bold text-ocean-800` (20px, bold, ocean-800)
- **Page Description**: `text-gray-600` (16px, gray-600)
- **Section Headers**: `text-blue-800 text-base leading-6 font-normal` (16px, blue-800, normal weight)
- **Control Button**: `text-green-600 hover:text-green-700 text-base font-normal` (16px, green-600/700)

### Colors & Accent Bars
```tsx
const getAccentColor = (index: number): string => {
  const colors = [
    'bg-green-500',    // First section
    'bg-blue-500',     // Second section  
    'bg-yellow-500',   // Third section
    'bg-purple-500',   // Fourth section
    'bg-orange-500',   // Fifth section
    'bg-pink-500',     // Sixth section
    'bg-indigo-500',   // Seventh section
    'bg-red-500',      // Eighth section
  ]
  return colors[index % colors.length]
}
```

### Spacing & Layout
- **Page header margin**: `mb-6` (24px bottom margin)
- **Title margin**: `mb-2` (8px bottom margin)
- **Control margin**: `mb-4` (16px bottom margin)
- **Accordion spacing**: `space-y-2` (8px between sections)
- **Section padding**: `py-4 px-4` (16px vertical, 16px horizontal)
- **Content padding**: `px-4 pt-0 pb-4` (16px horizontal, 16px bottom)

### Accent Bar Specifications
- **Width**: `w-1` (4px)
- **Height**: `h-6` (24px)
- **Border radius**: `rounded-full`
- **Margin**: `mr-3` (12px right margin)
- **Colors**: Rotating through 8 predefined colors

### Section Header Layout
```tsx
<div className="flex items-center flex-1">
  <div className={`w-1 h-6 rounded-full mr-3 ${getAccentColor(index)}`} />
  <span className="flex-1 text-left">
    {formatTypeLabel(type)} ({typeProducts.length})
  </span>
</div>
```

## 🔧 Functional Requirements

### Data Grouping
```tsx
// Group products by type
const productsByType = useMemo(() => {
  const groups: Record<string, Product[]> = {}

  // Initialize all product types
  Object.values(ProductType).forEach(type => {
    groups[type] = []
  })

  // Group products by type
  products.forEach(product => {
    if (product.type && groups[product.type]) {
      groups[product.type].push(product)
    }
  })

  // Filter out empty groups and sort by count
  return Object.entries(groups)
    .filter(([_, prods]) => prods.length > 0)
    .sort(([, a], [, b]) => b.length - a.length)
}, [products])
```

### Expand/Collapse State Management
```tsx
const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set())
const [isAllExpanded, setIsAllExpanded] = useState(false)

const handleExpandCollapseAll = () => {
  if (isAllExpanded) {
    setExpandedSections(new Set())
    setIsAllExpanded(false)
  } else {
    setExpandedSections(new Set(productsByType.map(([type]) => type)))
    setIsAllExpanded(true)
  }
}
```

### Type Label Formatting
```tsx
const formatTypeLabel = (type: string): string => {
  return type.charAt(0) + type.slice(1).toLowerCase().replace('_', ' ')
}
```

## 📊 Content Requirements

### Section Headers
- **Format**: `{TypeName} ({count})`
- **Example**: `Digital (15)`, `Print (8)`, `Subscription (12)`
- **Sorting**: Sections sorted by product count (descending)

### Embedded Tables
- **Component**: `ProductsTable` with `compact={true}`
- **Features**: Full table functionality within each section
- **Selection**: Maintains selection state across sections
- **Actions**: Edit, delete, view, bulk operations

### Empty State
```tsx
if (productsByType.length === 0) {
  return (
    <div className="text-center py-8 text-gray-500">
      No products found
    </div>
  )
}
```

## 🎯 Key Features

### 1. **Multi-Section Accordion**
- Uses Radix UI Accordion with `type="multiple"`
- Allows multiple sections to be open simultaneously
- Maintains state across user interactions

### 2. **Color-Coded Sections**
- Each section has a unique colored accent bar
- Colors rotate through 8 predefined options
- Provides visual distinction between product types

### 3. **Expand/Collapse All**
- Single control to expand or collapse all sections
- Updates button text and icon based on state
- Green color scheme for the control button

### 4. **Compact Table Integration**
- Each section contains a full ProductsTable
- Uses compact row height for better space utilization
- Maintains all table functionality (sorting, selection, actions)

### 5. **Dynamic Grouping**
- Automatically groups products by type
- Only shows sections with products
- Sorts sections by product count

## 🔄 State Management

### Required State
```tsx
interface AccordionViewState {
  expandedSections: Set<string>
  isAllExpanded: boolean
  selectedRows: Product[]
}
```

### Props Interface
```tsx
interface ProductsAccordionViewProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete?: (productId: string) => void
  onView?: (product: Product) => void
  selectedRows?: Product[]
  onRowSelect?: (selectedRows: Product[]) => void
  loading?: boolean
  error?: string | null
  onSort?: (sortConfig: any[]) => void
  onBulkAction?: (actionId: string, selectedRows: Product[], inputValue?: string) => void
}
```

## 🎨 CSS Classes Reference

### Layout Classes
```css
.accordion-page-header { margin-bottom: 24px; }
.accordion-title { font-size: 20px; font-weight: bold; color: rgb(7, 89, 133); margin-bottom: 8px; }
.accordion-description { color: rgb(75, 85, 99); }
.accordion-controls { display: flex; justify-content: flex-end; margin-bottom: 16px; }
.accordion-sections { gap: 8px; }
```

### Section Classes
```css
.accordion-section { background: white; border-bottom: 1px solid rgb(229, 231, 235); }
.accordion-trigger { 
  display: flex; 
  align-items: center; 
  width: 100%; 
  padding: 16px; 
  color: rgb(30, 64, 175); 
  font-size: 16px; 
  line-height: 24px; 
  font-weight: normal; 
}
.accordion-content { padding: 0 16px 16px 16px; }
```

### Accent Bar Classes
```css
.accent-bar { width: 4px; height: 24px; border-radius: 9999px; margin-right: 12px; }
.accent-green { background-color: rgb(34, 197, 94); }
.accent-blue { background-color: rgb(59, 130, 246); }
.accent-yellow { background-color: rgb(234, 179, 8); }
.accent-purple { background-color: rgb(168, 85, 247); }
.accent-orange { background-color: rgb(249, 115, 22); }
.accent-pink { background-color: rgb(236, 72, 153); }
.accent-indigo { background-color: rgb(99, 102, 241); }
.accent-red { background-color: rgb(239, 68, 68); }
```

## ♿ Accessibility

### ARIA Attributes
- Accordion uses proper ARIA attributes from Radix UI
- Section headers are properly labeled
- Expand/collapse state is announced
- Table content maintains accessibility within sections

### Keyboard Navigation
- Tab navigation through accordion triggers
- Enter/Space to expand/collapse sections
- Full keyboard support within embedded tables
- Focus management between sections

## 📱 Responsive Behavior

### Mobile Adaptations
- Accordion sections stack vertically
- Tables within sections use horizontal scroll
- Touch-friendly expand/collapse controls
- Reduced padding on smaller screens

### Breakpoint Considerations
```css
@media (max-width: 768px) {
  .accordion-trigger { padding: 12px; }
  .accordion-content { padding: 0 12px 12px 12px; }
  .accordion-title { font-size: 18px; }
}
```

## 🧪 Implementation Checklist

### Required Components
- [ ] Radix UI Accordion (type="multiple")
- [ ] ProductsTable with compact mode
- [ ] ChevronUp/ChevronDown icons
- [ ] Button component with ghost variant

### Required Features
- [ ] Product grouping by type
- [ ] Dynamic accent bar colors
- [ ] Expand/collapse all functionality
- [ ] Section count display
- [ ] Empty state handling
- [ ] Compact table integration

### Required State Management
- [ ] Expanded sections tracking
- [ ] All expanded state
- [ ] Selected rows across sections
- [ ] Loading and error states

---

**Implementation Reference**: `src/features/products/components/ProductsAccordionView.tsx`  
**Last Updated**: December 2024  
**Owner**: Products Team