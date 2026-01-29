# CompactDataTable Component

## Overview

The `CompactDataTable` is a specialized table component designed for inline editing scenarios, particularly useful for asset management, schedules, and forms with tabular data. It's based on the characteristics of the original AssetManagementBasicTable but generalized for broader use cases.

## Key Features

- **Inline Editing**: Click-to-edit cells with support for text, date, and number fields
- **Placeholder Rows**: Automatically adds empty rows to align table heights
- **Striped Rows**: Alternating row colors for better readability
- **Action Buttons**: Built-in delete functionality with customizable actions
- **Date Formatting**: Automatic date field handling with proper input types
- **Flexible Columns**: Configurable column types, widths, and editability
- **Responsive Design**: Horizontal scrolling when content exceeds container width

## Usage

### Basic Implementation

```tsx
import { CompactDataTable, CompactTableColumn } from '@/shared/components/ui/CompactDataTable'

const MyTable = () => {
  const [data, setData] = useState([
    {
      id: '1',
      name: 'Item 1',
      date: '1/15/2024',
      status: 'Active'
    }
  ])

  const columns: CompactTableColumn[] = [
    {
      id: 'name',
      header: 'Name',
      accessor: 'name',
      type: 'text',
      editable: true
    },
    {
      id: 'date',
      header: 'Date',
      accessor: 'date',
      type: 'date',
      editable: true,
      width: 110
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      type: 'text',
      editable: false
    }
  ]

  return (
    <CompactDataTable
      data={data}
      columns={columns}
      onSave={(item) => {
        setData(prev => prev.map(d => d.id === item.id ? item : d))
      }}
      onDelete={(id) => {
        setData(prev => prev.filter(d => d.id !== id))
      }}
      showActions={true}
      enableInlineEditing={true}
    />
  )
}
```

## Props

### CompactDataTableProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `T[]` | Required | Array of data objects to display |
| `columns` | `CompactTableColumn<T>[]` | Required | Column definitions |
| `onSave` | `(item: T) => void` | Optional | Callback when item is saved |
| `onDelete` | `(id: string) => void` | Optional | Callback when item is deleted |
| `showActions` | `boolean` | `true` | Show action buttons column |
| `enableInlineEditing` | `boolean` | `true` | Enable click-to-edit functionality |
| `targetRowCount` | `number` | Optional | Minimum rows to display (adds placeholders) |

### CompactTableColumn

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | Required | Unique column identifier |
| `header` | `string` | Required | Column header text |
| `accessor` | `keyof T` | Required | Data accessor |
| `type` | `'text' \| 'date' \| 'number' \| 'readonly'` | `'text'` | Input type for editing |
| `editable` | `boolean` | `true` | Enable inline editing |
| `width` | `number` | Optional | Fixed column width |

## Best Practices

### When to Use
- ✅ Asset management tables
- ✅ Schedule editing interfaces  
- ✅ Form-like tabular data
- ✅ Small to medium datasets

### When Not to Use
- ❌ Large datasets requiring pagination
- ❌ Read-only data tables (use EnhancedDataTable)
- ❌ Tables requiring advanced filtering