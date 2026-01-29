import React from 'react'
import { ColumnDefinition, ColumnState, RowDensity } from '../types'
import { getValueByAccessor, getRowId } from '../utils/tableHelpers'
import { GroupedDataItem } from '../hooks/useGrouping'
import { ChevronRight, ChevronDown } from 'lucide-react'

interface TableBodyProps<T> {
  data: T[] | GroupedDataItem<T>[] // Can be flat data or grouped data
  columns: ColumnDefinition<T>[]
  columnStates: ColumnState[]
  selectedRows: Set<string>
  // Global selection (Select All across all pages) support
  isAllSelectedGlobal?: boolean
  deselectedRows?: Set<string>
  rowDensity: RowDensity
  loading?: boolean
  error?: string | null
  onRowClick?: (row: T, index: number, event?: React.MouseEvent) => void
  onRowDoubleClick?: (row: T, index: number, event?: React.MouseEvent) => void
  onRowSelect?: (row: T) => void
  enableSelection?: boolean
  focusedRowIndex?: number
  className?: string
  idField?: keyof T
  disableBuiltInEmptyState?: boolean
  // Grouping props
  isGrouped?: boolean
  groupBy?: string | null
  expandedGroups?: Set<string>
  onGroupToggle?: (groupKey: string) => void
  groupStats?: Record<string, number>
}

const TableBody = <T extends Record<string, any>>({
  data,
  columns,
  columnStates,
  selectedRows = new Set<string>() as Set<string>,
  isAllSelectedGlobal = false,
  deselectedRows = new Set<string>() as Set<string>,
  rowDensity,
  loading = false,
  error = null,
  onRowClick,
  onRowDoubleClick,
  onRowSelect,
  enableSelection = false,
  focusedRowIndex = -1,
  className = '',
  idField = 'id' as keyof T,
  disableBuiltInEmptyState = false,
  isGrouped = false,
  groupBy = null,
  expandedGroups = new Set<string>(),
  onGroupToggle,
  groupStats = {}
}: TableBodyProps<T>) => {
  // Get visible columns in correct order
  const visibleColumns = columnStates.length > 0
    ? columnStates
      .filter(state => state.visible)
      .sort((a, b) => a.order - b.order)
      .map(state => ({
        definition: columns.find(col => col.id === state.id)!,
        state
      }))
      .filter(item => item.definition)
    : columns.map((column, index) => ({
      definition: column,
      state: {
        id: column.id,
        visible: true,
        width: column.width || 150,
        order: index
      }
    }))

  // Get row density classes and inline styles to bypass CSS conflicts
  const getRowClasses = (isSelected: boolean, isFocused: boolean = false) => {
    const baseClasses = 'table-row'
    
    let classes = baseClasses
    
    if (isSelected) {
      classes += ' selected'
    }
    
    if (isFocused) {
      classes += ' ring-2 ring-ocean-300'
    }
    
    return classes
  }

  // Get inline styles for row density to bypass CSS conflicts
  const getRowStyles = (): React.CSSProperties => {
    const densityStyles = {
      compact: { height: '32px', minHeight: '32px', maxHeight: '32px' },
      normal: { height: '48px', minHeight: '48px', maxHeight: '48px' },
      comfortable: { height: '64px', minHeight: '64px', maxHeight: '64px' }
    }
    
    return densityStyles[rowDensity]
  }

  // Get inline styles for cell density
  const getCellStyles = (): React.CSSProperties => {
    const cellPadding = {
      compact: { paddingTop: '6px', paddingBottom: '6px' },
      normal: { paddingTop: '12px', paddingBottom: '12px' },
      comfortable: { paddingTop: '16px', paddingBottom: '16px' }
    }
    
    return cellPadding[rowDensity]
  }

  // Get cell classes using standardized table styling
  const getCellClasses = (column: ColumnDefinition<T>) => {
    const baseClasses = 'table-cell'
    const alignClasses = {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right'
    }
    
    // Add action cell class for edit columns
    const actionClass = column.cellClassName || ''

    return `${baseClasses} ${alignClasses[column.align || 'left']} ${actionClass}`.trim()
  }

  // Render cell content
  const renderCellContent = (row: T, column: ColumnDefinition<T>) => {
    const value = getValueByAccessor(row, column.accessor)
    
    if (column.render) {
      return column.render(value, row, column)
    }
    
    // Default rendering based on column type
    switch (column.type) {
      case 'boolean':
        return (
          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
            value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {value ? 'Yes' : 'No'}
          </span>
        )
      
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD'
        }).format(Number(value) || 0)
      
      case 'percentage':
        return `${(Number(value) || 0).toFixed(1)}%`
      
      case 'date':
        return value ? new Date(value).toLocaleDateString() : ''
      
      case 'datetime':
        return value ? new Date(value).toLocaleString() : ''
      
      case 'number':
        return Number(value).toLocaleString()
      
      default:
        return String(value ?? '')
    }
  }

  // Handle row selection checkbox
  const handleRowSelect = (e: React.ChangeEvent<HTMLInputElement>, row: T) => {
    e.stopPropagation()
    onRowSelect?.(row)
  }

  // Handle row click
  const handleRowClick = (row: T, index: number, event: React.MouseEvent) => {
    onRowClick?.(row, index, event)
  }

  // Handle row double-click
  const handleRowDoubleClick = (row: T, index: number, event: React.MouseEvent) => {
    onRowDoubleClick?.(row, index, event)
  }

  // Loading state
  if (loading) {
    return (
      <tbody className={`table-body ${className}`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <tr key={`skeleton-${index}`} className={getRowClasses(false)} style={getRowStyles()}>
            {enableSelection && (
              <td
                className="table-cell table-cell--action"
                style={{
                  ...getCellStyles(),
                  width: '50px',
                  minWidth: '50px',
                  maxWidth: '50px',
                  padding: '8px',
                  textAlign: 'center'
                }}
              >
                <div className="w-4 h-4 bg-gray-200 rounded animate-pulse" style={{ margin: '0 auto' }} />
              </td>
            )}
            {visibleColumns.map(({ definition }) => (
              <td key={definition.id} className={getCellClasses(definition)} style={getCellStyles()}>
                <div className="h-3 bg-gray-200 rounded animate-pulse" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    )
  }

  // Error state
  if (error) {
    return (
      <tbody className={className}>
        <tr>
          <td 
            colSpan={visibleColumns.length + (enableSelection ? 1 : 0)}
            className="px-4 py-8 text-center text-red-600"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-lg">⚠️</span>
              <span>Error: {error}</span>
            </div>
          </td>
        </tr>
      </tbody>
    )
  }

  // Empty state
  const isEmpty = isGrouped ? (data as GroupedDataItem<T>[]).length === 0 : (data as T[]).length === 0
  
  if (isEmpty) {
    if (disableBuiltInEmptyState) {
      return <tbody className={`table-body ${className}`}></tbody>
    }

    return (
      <tbody className={`table-body ${className}`}>
        <tr>
          <td
            colSpan={visibleColumns.length + (enableSelection ? 1 : 0)}
            className="px-4 py-12 text-center text-gray-500"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl">📋</span>
              <span className="text-lg font-medium">No data available</span>
              <span className="text-sm">Try adjusting your filters or add some data</span>
            </div>
          </td>
        </tr>
      </tbody>
    )
  }

  // Render grouped data
  if (isGrouped && Array.isArray(data) && data.length > 0 && 'type' in data[0]) {
    const groupedData = data as GroupedDataItem<T>[]
    const groupColumn = groupBy ? columns.find(col => col.id === groupBy) : null
    
    return (
      <tbody className={`table-body ${className}`}>
        {groupedData.map((item, index) => {
          if (item.type === 'group') {
            // Render group header
            const isExpanded = expandedGroups.has(item.groupKey || '')
            const rowCount = groupStats[item.groupKey || ''] || 0
            
            return (
              <tr
                key={`group-${item.groupKey}`}
                className="table-row table-row--group bg-gray-50 hover:bg-gray-100 border-b border-gray-200"
                style={getRowStyles()}
              >
                <td
                  colSpan={visibleColumns.length + (enableSelection ? 1 : 0)}
                  className="table-cell"
                  style={{
                    ...getCellStyles(),
                    paddingLeft: `${(item.level || 0) * 24 + 16}px`,
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                  onClick={() => item.groupKey && onGroupToggle?.(item.groupKey)}
                >
                  <div className="flex items-center gap-2">
                    <button
                      className="flex items-center justify-center w-5 h-5 rounded hover:bg-gray-200 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation()
                        item.groupKey && onGroupToggle?.(item.groupKey)
                      }}
                      aria-label={isExpanded ? 'Collapse group' : 'Expand group'}
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-gray-600" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-600" />
                      )}
                    </button>
                    <span className="text-sm font-semibold text-gray-900">
                      {groupColumn && item.groupValue !== undefined
                        ? String(item.groupValue)
                        : item.groupKey || 'Ungrouped'}
                    </span>
                    <span className="text-xs text-gray-500 font-normal">
                      ({rowCount} {rowCount === 1 ? 'item' : 'items'})
                    </span>
                  </div>
                </td>
              </tr>
            )
          } else {
            // Render data row
            if (!item.row) return null
            
            const rowId = getRowId(item.row, idField)
            const isSelected = isAllSelectedGlobal ? !deselectedRows.has(rowId) : selectedRows.has(rowId)
            const isFocused = focusedRowIndex === index
            const indentLevel = (item.level || 0) * 24

            return (
              <tr
                key={rowId}
                className={`${getRowClasses(isSelected, isFocused)} ${onRowClick || onRowDoubleClick ? 'cursor-pointer' : ''}`}
                style={{ ...getRowStyles(), height: '32px', minHeight: '32px', maxHeight: '32px' }}
                onClick={(e) => handleRowClick(item.row!, item.rowIndex || index, e)}
                onDoubleClick={(e) => handleRowDoubleClick(item.row!, item.rowIndex || index, e)}
                role={onRowClick || onRowDoubleClick ? 'button' : undefined}
                tabIndex={isFocused ? 0 : -1}
                title="Click to edit"
                onKeyDown={(e) => {
                  if (onRowClick && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault()
                    handleRowClick(item.row!, item.rowIndex || index, e as any)
                  }
                }}
              >
                {/* Selection checkbox */}
                {enableSelection && (
                  <td
                    className="table-cell table-cell--action"
                    style={{
                      ...getCellStyles(),
                      width: '50px',
                      minWidth: '50px',
                      maxWidth: '50px',
                      padding: '8px',
                      textAlign: 'center'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => handleRowSelect(e, item.row!)}
                      className="table-checkbox"
                      style={{
                        width: '16px',
                        height: '16px',
                        margin: '0 auto',
                        display: 'block',
                        visibility: 'visible',
                        opacity: 1,
                        position: 'relative',
                        zIndex: 50,
                        accentColor: 'rgb(14, 165, 233)', // ocean-500
                        cursor: 'pointer'
                      }}
                      aria-label={`Select row ${item.rowIndex || index + 1}`}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                )}
                
                {/* Data cells */}
                {visibleColumns.map(({ definition, state }, colIndex) => (
                  <td
                    key={definition.id}
                    className={getCellClasses(definition)}
                    style={{
                      width: `${state.width}px`,
                      minWidth: definition.minWidth ? `${definition.minWidth}px` : 0,
                      maxWidth: `${state.width}px`,
                      ...getCellStyles(),
                      paddingLeft: colIndex === 0 ? `${indentLevel + 16}px` : undefined
                    }}
                  >
                    <div className="truncate min-w-0" title={String(getValueByAccessor(item.row!, definition.accessor) ?? '')}>
                      {renderCellContent(item.row!, definition)}
                    </div>
                  </td>
                ))}
              </tr>
            )
          }
        })}
      </tbody>
    )
  }

  // Render flat data (non-grouped)
  const flatData = data as T[]
  return (
    <tbody className={`table-body ${className}`}>
      {flatData.map((row, index) => {
        const rowId = getRowId(row, idField)
        // When global "Select All" is active, a row is selected unless explicitly deselected.
        const isSelected = isAllSelectedGlobal ? !deselectedRows.has(rowId) : selectedRows.has(rowId)
        const isFocused = focusedRowIndex === index

        return (
          <tr
            key={rowId}
            className={`${getRowClasses(isSelected, isFocused)} ${onRowClick || onRowDoubleClick ? 'cursor-pointer' : ''}`}
            style={{ ...getRowStyles(), height: '32px', minHeight: '32px', maxHeight: '32px' }}
            onClick={(e) => handleRowClick(row, index, e)}
            onDoubleClick={(e) => handleRowDoubleClick(row, index, e)}
            role={onRowClick || onRowDoubleClick ? 'button' : undefined}
            tabIndex={isFocused ? 0 : -1}
            title="Click to edit"
            onKeyDown={(e) => {
              if (onRowClick && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                handleRowClick(row, index, e as any)
              }
            }}
          >
            {/* Selection checkbox */}
            {enableSelection && (
              <td
                className="table-cell table-cell--action"
                style={{
                  ...getCellStyles(),
                  width: '50px',
                  minWidth: '50px',
                  maxWidth: '50px',
                  padding: '8px',
                  textAlign: 'center'
                }}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={(e) => handleRowSelect(e, row)}
                  className="table-checkbox"
                  style={{
                    width: '16px',
                    height: '16px',
                    margin: '0 auto',
                    display: 'block',
                    visibility: 'visible',
                    opacity: 1,
                    position: 'relative',
                    zIndex: 50,
                    accentColor: 'rgb(14, 165, 233)', // ocean-500
                    cursor: 'pointer'
                  }}
                  aria-label={`Select row ${index + 1}`}
                  onClick={(e) => e.stopPropagation()}
                />
              </td>
            )}
            
            {/* Data cells */}
            {visibleColumns.map(({ definition, state }) => (
              <td
                key={definition.id}
                className={getCellClasses(definition)}
                style={{
                  width: `${state.width}px`,
                  minWidth: definition.minWidth ? `${definition.minWidth}px` : 0,
                  maxWidth: `${state.width}px`,
                  ...getCellStyles()
                }}
              >
                <div className="truncate min-w-0" title={String(getValueByAccessor(row, definition.accessor) ?? '')}>
                  {renderCellContent(row, definition)}
                </div>
              </td>
            ))}
          </tr>
        )
      })}
    </tbody>
  )
}

export default TableBody