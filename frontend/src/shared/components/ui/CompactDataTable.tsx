import React, { useCallback, useMemo, useState } from 'react'
import { EnhancedDataTable } from './advanced-table'
import { Button } from './button'
import { Tooltip } from './tooltip'
import { Trash2, Plus } from 'lucide-react'

export interface CompactTableColumn<T = any> {
  id: string
  header: string
  accessor: keyof T | ((row: T) => any)
  type?: 'text' | 'date' | 'number' | 'readonly'
  sortable?: boolean
  resizable?: boolean
  width?: number
  minWidth?: number
  align?: 'left' | 'center' | 'right'
  editable?: boolean
  placeholder?: string
  render?: (value: any, row: T) => React.ReactNode
}

export interface CompactDataTableProps<T = any> {
  data: T[]
  columns: CompactTableColumn<T>[]
  onSave?: (item: T) => void
  onDelete?: (id: string) => void
  onAdd?: () => void
  className?: string
  targetRowCount?: number // Align height with another table by padding placeholders
  showActions?: boolean
  idField?: keyof T // Field to use as unique identifier (default: 'id')
  placeholderField?: keyof T // Field to check for placeholder rows (default: '__placeholder')
  enableInlineEditing?: boolean
  loading?: boolean
  error?: string | null
  emptyMessage?: string
}

export const CompactDataTable = <T extends Record<string, any>>({
  data,
  columns,
  onSave,
  onDelete,
  onAdd,
  className = '',
  targetRowCount,
  showActions = true,
  idField = 'id' as keyof T,
  placeholderField = '__placeholder' as keyof T,
  enableInlineEditing = true,
  loading = false,
  error = null,
  emptyMessage = 'No data available'
}: CompactDataTableProps<T>) => {
  const [editingCell, setEditingCell] = useState<{ rowId: string; field: keyof T } | null>(null)
  const [tempValues, setTempValues] = useState<Record<string, string>>({})

  // Build display data with placeholder rows to align heights with other tables
  const displayData = useMemo(() => {
    const current = Array.isArray(data) ? data : []
    const desired = Math.max(0, targetRowCount || 0)
    if (current.length >= desired) return current
    
    // Create placeholder rows
    const placeholders: T[] = Array.from({ length: desired - current.length }).map((_, idx) => {
      const placeholder = {} as T
      ;(placeholder as any)[idField as any] = `placeholder-${idx}`
      ;(placeholder as any)[placeholderField as any] = true
      
      // Initialize all column fields as empty
      columns.forEach(col => {
        if (typeof col.accessor === 'string') {
          (placeholder as any)[col.accessor as any] = ''
        }
      })
      
      return placeholder
    })
    
    return [...current, ...placeholders]
  }, [data, targetRowCount, idField, placeholderField, columns])

  const handleCellClick = useCallback((rowId: string, field: keyof T) => {
    if (!enableInlineEditing) return
    
    const item = displayData.find(i => String(i[idField]) === rowId)
    if (!item || item[placeholderField]) return
    
    const column = columns.find(col => col.accessor === field)
    if (!column || column.editable === false || column.type === 'readonly') return
    
    setEditingCell({ rowId, field })
    setTempValues(prev => ({ 
      ...prev, 
      [`${rowId}-${String(field)}`]: String((item as any)?.[field] || '') 
    }))
  }, [displayData, enableInlineEditing, idField, placeholderField, columns])

  const handleTempValueChange = useCallback((rowId: string, field: keyof T, value: string) => {
    setTempValues(prev => ({ ...prev, [`${rowId}-${String(field)}`]: value }))
  }, [])

  const handleCellSave = useCallback((rowId: string, field: keyof T, value?: string) => {
    const current = displayData.find(i => String(i[idField]) === rowId)
    if (!current || current[placeholderField]) {
      setEditingCell(null)
      return
    }
    
    const newValue = value ?? tempValues[`${rowId}-${String(field)}`]
    const updated: T = { ...current, [field]: newValue }
    onSave?.(updated)
    setEditingCell(null)
  }, [displayData, onSave, tempValues, idField, placeholderField])

  const handleCellKeyPress = useCallback((e: React.KeyboardEvent<HTMLInputElement>, rowId: string, field: keyof T) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleCellSave(rowId, field)
    } else if (e.key === 'Escape') {
      setEditingCell(null)
    }
  }, [handleCellSave])

  const EditableCell: React.FC<{ 
    value: any
    field: keyof T
    rowId: string
    column: CompactTableColumn<T>
    className?: string 
  }> = React.memo(({ value, field, rowId, column, className = '' }) => {
    const isEditing = editingCell?.rowId === rowId && editingCell?.field === field
    const tempValue = tempValues[`${rowId}-${String(field)}`]
    const displayValue = isEditing ? tempValue : value
    const row = displayData.find(i => String(i[idField]) === rowId)
    const isPlaceholder = row?.[placeholderField]

    // Custom render function takes precedence
    if (column.render && !isEditing) {
      if (isPlaceholder) {
        return (
          <div className={`px-3 py-2 text-sm min-h-[32px] flex items-center text-transparent select-none ${className}`}>
            —
          </div>
        )
      }
      return <div className={`px-3 py-2 text-sm min-h-[32px] flex items-center ${className}`}>
        {column.render(value, row!)}
      </div>
    }

    if (!isEditing) {
      if (isPlaceholder) {
        return (
          <div className={`px-3 py-2 text-sm min-h-[32px] flex items-center text-transparent select-none ${className}`}>
            —
          </div>
        )
      }
      
      const isEditable = enableInlineEditing && column.editable !== false && column.type !== 'readonly'
      
      return (
        <div
          className={`px-3 py-2 text-sm min-h-[32px] flex items-center ${
            isEditable ? 'cursor-pointer hover:bg-blue-50 transition-colors' : ''
          } ${className}`}
          onClick={isEditable ? () => handleCellClick(rowId, field) : undefined}
          title={isEditable ? "Click to edit" : undefined}
        >
          {value || (isEditable ? <span className="text-gray-400 italic">Click to edit</span> : '')}
        </div>
      )
    }

    // Editing mode
    const inputType = column.type === 'number' ? 'number' : column.type === 'date' ? 'date' : 'text'
    
    if (column.type === 'date') {
      const toInput = (str: string) => {
        if (!str) return ''
        const [m, d, y] = str.split('/')
        if (!m || !d || !y) return ''
        return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
      }
      const fromInput = (str: string) => {
        if (!str) return ''
        const [y, m, d] = str.split('-')
        if (!m || !d || !y) return ''
        return `${m}/${d}/${y}`
      }
      
      return (
        <input
          type="date"
          value={toInput(displayValue || '')}
          onChange={(e) => handleTempValueChange(rowId, field, fromInput(e.target.value))}
          onBlur={() => handleCellSave(rowId, field, tempValue)}
          onKeyDown={(e) => handleCellKeyPress(e, rowId, field)}
          className="w-full h-8 px-2 text-xs border border-ocean-300 rounded focus:border-ocean-500 focus:outline-none bg-white"
          autoFocus
        />
      )
    }

    return (
      <input
        type={inputType}
        value={displayValue || ''}
        onChange={(e) => handleTempValueChange(rowId, field, e.target.value)}
        onBlur={() => handleCellSave(rowId, field, tempValue)}
        onKeyDown={(e) => handleCellKeyPress(e, rowId, field)}
        className="w-full h-8 px-2 text-xs border border-ocean-300 rounded focus:border-ocean-500 focus:outline-none bg-white"
        placeholder={column.placeholder || "Enter value..."}
        autoFocus
      />
    )
  })

  // Build table columns
  const tableColumns = useMemo(() => {
    const cols: any[] = []
    
    // Actions column
    if (showActions && onDelete) {
      cols.push({
        id: 'actions',
        header: '',
        accessor: (): any => null,
        sortable: false,
        resizable: false,
        width: 40,
        minWidth: 40,
        align: 'center' as const,
        render: (_: any, row: T) => (
          row[placeholderField] ? (
            <div className="h-7 w-7" />
          ) : (
            <Tooltip content="Delete Row" theme="default">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(String(row[idField]))}
                className="h-7 w-7 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </Tooltip>
          )
        )
      })
    }
    
    // Data columns
    columns.forEach(column => {
      cols.push({
        id: column.id,
        header: column.header,
        accessor: column.accessor,
        sortable: column.sortable ?? true,
        resizable: column.resizable ?? true,
        width: column.width,
        minWidth: column.minWidth,
        align: column.align || 'left',
        render: (_: any, row: T) => {
          const value = typeof column.accessor === 'function' 
            ? column.accessor(row) 
            : row[column.accessor]
          
          return (
            <EditableCell 
              value={value} 
              field={column.accessor as keyof T} 
              rowId={String(row[idField])} 
              column={column}
            />
          )
        }
      })
    })
    
    return cols
  }, [columns, showActions, onDelete, idField, placeholderField, handleCellClick, editingCell, tempValues])

  return (
    <div className={`compact-data-table ${className}`}>
      <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <style>{`
            .compact-data-table tbody tr:nth-child(even) {
              background-color: #f9fafb !important;
            }
            .compact-data-table tbody tr:nth-child(odd) {
              background-color: white !important;
            }
            .compact-data-table tbody tr {
              height: 48px !important;
            }
          `}</style>
          <div className="w-full overflow-hidden">
            <EnhancedDataTable
              data={displayData}
              columns={tableColumns}
              loading={loading}
              error={error}
              enableSelection={false}
              enablePagination={false}
              showInternalFooter={false}
              className="[&_table]:min-w-full [&_th]:bg-gray-50 [&_th]:border-b [&_th]:border-r [&_th]:border-gray-300 [&_th]:px-2 [&_th]:py-2 [&_th]:text-xs [&_th]:font-medium [&_th]:text-gray-700 [&_td]:border-b [&_td]:border-r [&_td]:border-gray-200 [&_td]:px-0 [&_td]:py-0"
              rowDensity="compact"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

CompactDataTable.displayName = 'CompactDataTable'

export default CompactDataTable