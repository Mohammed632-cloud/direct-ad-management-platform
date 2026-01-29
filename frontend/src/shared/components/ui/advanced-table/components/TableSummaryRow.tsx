import React from 'react'
import { ColumnDefinition, ColumnState } from '../types'
import { getValueByAccessor } from '../utils/tableHelpers'

interface TableSummaryRowProps<T> {
  summaryRow: Partial<T>
  summaryRowLabel?: string
  columns: ColumnDefinition<T>[]
  columnStates: ColumnState[]
  enableSelection?: boolean
}

const TableSummaryRow = <T extends Record<string, unknown>>({
  summaryRow,
  summaryRowLabel = 'Total',
  columns,
  columnStates,
  enableSelection = false
}: TableSummaryRowProps<T>) => {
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

  // Render cell content - reuse the column's render function if available
  const renderCellContent = (column: ColumnDefinition<T>, isFirstColumn: boolean) => {
    // First column gets the label
    if (isFirstColumn) {
      return (
        <span style={{ 
          fontWeight: 'var(--font-bold)', 
          color: 'var(--color-gray-800)',
          fontSize: 'var(--text-sm)'
        }}>
          {summaryRowLabel}
        </span>
      )
    }

    const value = getValueByAccessor(summaryRow as T, column.accessor)
    
    // If no value in summary row for this column, show empty
    if (value === undefined || value === null) {
      return <span style={{ color: 'var(--color-gray-400)' }}>—</span>
    }

    // Use column's render function if available
    if (column.render) {
      return column.render(value, summaryRow as T, column)
    }
    
    // Check for 'cell' property (used by some reports like Revenue Forecasting)
    // @ts-ignore - cell property exists on some column definitions
    if (column.cell) {
      // @ts-ignore
      return column.cell(summaryRow as T)
    }
    
    // Default rendering based on column type with consistent decimal formatting
    switch (column.type) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        }).format(Number(value) || 0)
      
      case 'percentage':
        return `${(Number(value) || 0).toFixed(1)}%`
      
      case 'number':
        return Number(value).toLocaleString('en-US', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      
      default:
        return String(value ?? '')
    }
  }

  return (
    <tfoot>
      <tr 
        style={{ 
          height: '40px',
          backgroundColor: 'var(--color-gray-50)',
          borderTop: '2px solid var(--color-gray-300)',
          borderBottom: '1px solid var(--color-gray-300)'
        }}
      >
        {/* Selection checkbox column (empty) */}
        {enableSelection && (
          <td 
            className="table-cell table-cell--action"
            style={{
              paddingTop: '8px',
              paddingBottom: '8px',
              backgroundColor: 'var(--color-gray-50)'
            }}
          />
        )}
        
        {/* Data cells */}
        {visibleColumns.map(({ definition, state }, index) => {
          const isFirstColumn = index === 0
          const alignClass = definition.align === 'right' ? 'text-right' : 
                            definition.align === 'center' ? 'text-center' : 
                            'text-left'
          
          return (
            <td
              key={definition.id}
              className={`table-cell ${alignClass}`}
              style={{ 
                width: state.width,
                paddingTop: '8px',
                paddingBottom: '8px',
                paddingLeft: isFirstColumn ? '16px' : '12px',
                paddingRight: '12px',
                backgroundColor: 'var(--color-gray-50)',
                fontWeight: 'var(--font-semibold)'
              }}
            >
              {renderCellContent(definition, isFirstColumn)}
            </td>
          )
        })}
      </tr>
    </tfoot>
  )
}

export default TableSummaryRow

