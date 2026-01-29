# StandardColumnManager

A comprehensive column management component that provides advanced functionality for managing table columns with saved views, global/personal view support, and an intuitive interface.

## Features

- **Saved Views**: Create, edit, and manage custom column layouts
- **Global/Personal Views**: Support for both shared (global) and personal views
- **PowerMultiselect Integration**: Advanced column selection with search and categories
- **Instructions Panel**: Auto-dismissing help panel for new users
- **Tabbed Interface**: Separate tabs for saved views and creating new views
- **View Management**: Copy, edit, and delete personal views
- **Responsive Design**: Optimized for different screen sizes

## Usage

```tsx
import { StandardColumnManager } from '@/shared/components/ui/StandardColumnManager'
import { ColumnDefinition, SavedView } from '@/shared/types/views'

const columns: ColumnDefinition[] = [
  { key: 'name', title: 'Product Name', category: 'Basic', dataType: 'string', width: 200 },
  { key: 'category', title: 'Category', category: 'Basic', dataType: 'string', width: 150 },
  { key: 'price', title: 'Price', category: 'Financial', dataType: 'number', width: 100 }
]

const savedViews: SavedView[] = [
  {
    id: '1',
    name: 'Default View',
    columns: ['name', 'category', 'price'],
    isDefault: true,
    isGlobal: true,
    createdAt: new Date()
  }
]

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false)
  const [visibleColumns, setVisibleColumns] = useState(['name', 'category'])
  const [activeView, setActiveView] = useState(savedViews[0])

  return (
    <StandardColumnManager
      isOpen={isOpen}
      columns={columns}
      visibleColumns={visibleColumns}
      savedViews={savedViews}
      activeView={activeView}
      onClose={() => setIsOpen(false)}
      onToggleColumn={(key) => {
        setVisibleColumns(prev => 
          prev.includes(key) 
            ? prev.filter(col => col !== key)
            : [...prev, key]
        )
      }}
      onReorderColumns={setVisibleColumns}
      onLoadView={(viewId) => {
        const view = savedViews.find(v => v.id === viewId)
        if (view) {
          setActiveView(view)
          setVisibleColumns(view.columns)
        }
      }}
      onSaveView={(name, description) => {
        const newView: SavedView = {
          id: Date.now().toString(),
          name,
          description,
          columns: visibleColumns,
          isGlobal: false,
          createdAt: new Date()
        }
        // Add to savedViews array
        return newView
      }}
      onUpdateView={(viewId, updates) => {
        // Update view in your state management
      }}
      onDeleteView={(viewId) => {
        // Remove view from your state management
      }}
      onResetToDefault={() => {
        const defaultView = savedViews.find(v => v.isDefault)
        if (defaultView) {
          setActiveView(defaultView)
          setVisibleColumns(defaultView.columns)
        }
      }}
    />
  )
}
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `isOpen` | `boolean` | Whether the side panel is open |
| `columns` | `ColumnDefinition[]` | Available columns for selection |
| `visibleColumns` | `string[]` | Currently visible column keys |
| `savedViews` | `SavedView[]` | Array of saved views |
| `activeView` | `SavedView \| null` | Currently active view |
| `onClose` | `() => void` | Called when panel should close |
| `onToggleColumn` | `(key: string) => void` | Called when a column is toggled |
| `onReorderColumns` | `(keys: string[]) => void` | Called when columns are reordered |
| `onLoadView` | `(viewId: string) => void` | Called when a view is loaded |
| `onSaveView` | `(name: string, description?: string) => SavedView` | Called when saving a new view |
| `onUpdateView` | `(viewId: string, updates: Partial<SavedView>) => void` | Called when updating a view |
| `onDeleteView` | `(viewId: string) => void` | Called when deleting a view |
| `onResetToDefault` | `() => void` | Called when resetting to default view |

## Types

### ColumnDefinition

```tsx
interface ColumnDefinition {
  key: string
  title: string
  category?: string
  description?: string
  dataType?: 'string' | 'number' | 'date' | 'boolean' | 'custom'
  locked?: boolean
  required?: boolean
  width?: number
}
```

### SavedView

```tsx
interface SavedView {
  id: string
  name: string
  description?: string
  columns: string[]
  isDefault?: boolean
  isGlobal?: boolean
  createdAt: Date
  updatedAt?: Date
}
```

## Design Features

- **Ocean Theme**: Uses the ocean color palette for consistency
- **Sheet Component**: Built on top of the shared Sheet component
- **Tabbed Interface**: Clean separation between saved views and creation
- **Instructions Panel**: Auto-dismissing help for better UX
- **Responsive Layout**: Adapts to different screen sizes
- **Loading States**: Visual feedback during operations
- **Accessibility**: Proper ARIA labels and keyboard navigation

## Integration

This component is designed to be the standard column management solution across the application. It replaces the previous `ColumnPickerSidePanel` and provides a more comprehensive and user-friendly interface for managing table columns.

The component integrates seamlessly with:
- `PowerMultiselect` for advanced column selection
- `Sheet` component for the side panel
- `Tabs` component for navigation
- Shared design tokens and styling
