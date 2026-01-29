import React from 'react'
import { ColumnDefinition, ColumnState, SortConfig, ColumnDragState } from '../types'
import { ChevronUp, ChevronDown, ArrowUpDown, Info, Move } from 'lucide-react'
import * as Tooltip from '@radix-ui/react-tooltip'
import { useColumnResize } from '../hooks/useColumnResize'
import { calculateHeaderWidth } from '../utils/tableHelpers'

interface TableHeaderProps<T> {
    columns: ColumnDefinition<T>[]
    columnStates: ColumnState[]
    sortConfig: SortConfig[]
    onSort?: (columnId: string) => void
    onResize?: (columnId: string, width: number) => void
    enableSelection?: boolean
    isAllSelected?: boolean
    isPartiallySelected?: boolean
    onSelectAll?: () => void
    className?: string
    getColumnWidth?: (columnId: string) => number
    dragState?: ColumnDragState
    onDragStart?: (e: React.DragEvent, columnId: string) => void
    onDragOver?: (e: React.DragEvent, columnId: string) => void
    onDragLeave?: (e: React.DragEvent) => void
    onDrop?: (e: React.DragEvent, columnId: string) => void
    onDragEnd?: (e: React.DragEvent) => void
}

const TableHeader = <T extends Record<string, any>>({
    columns,
    columnStates,
    sortConfig,
    onSort,
    onResize,
    enableSelection = false,
    isAllSelected = false,
    isPartiallySelected = false,
    onSelectAll,
    className = '',
    getColumnWidth,
    dragState,
    onDragStart,
    onDragOver,
    onDragLeave,
    onDrop,
    onDragEnd
}: TableHeaderProps<T>) => {

    const { ResizeHandle } = useColumnResize({
        onColumnResize: onResize || (() => {}),
        getColumnWidth:
            getColumnWidth ||
            ((id) => columns.find(col => col.id === id)?.width || 150)
    })

    const visibleColumns = columnStates.length
        ? columnStates
            .filter(s => s.visible)
            .sort((a, b) => a.order - b.order)
            .map(s => ({
                definition: columns.find(c => c.id === s.id)!,
                state: s
            }))
        : columns.map((column, index) => ({
            definition: column,
            state: {
                id: column.id,
                visible: true,
                width: column.width || calculateHeaderWidth(column.header, 150),
                order: index
            }
        }))

    const getSortDirection = (columnId: string) =>
        sortConfig.find(s => s.columnId === columnId)?.direction ?? null

  const renderSortIndicator = (columnId: string) => {
        const direction = getSortDirection(columnId)
        if (!direction) {
            return (
                <ArrowUpDown className="h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            )
        }
        return direction === 'asc'
            ? <ChevronUp className="h-4 w-4 text-ocean-600" />
            : <ChevronDown className="h-4 w-4 text-ocean-600" />
    }

    return (
        <thead className={`table-header ${className}`}>
            <tr className="table-header-row">

                {enableSelection && (
                    <th className="table-header-cell w-[50px] align-top pt-3 text-center">
                        <input
                            type="checkbox"
                            checked={isAllSelected}
                            ref={el => el && (el.indeterminate = isPartiallySelected)}
                            onChange={onSelectAll}
                            className="table-checkbox"
                        />
                    </th>
                )}

                {visibleColumns.map(({ definition, state }) => {
                    const width = getColumnWidth
                        ? getColumnWidth(definition.id)
                        : state.width

                    const align = definition.align || 'left'
                    const alignClasses = {
                        left: 'text-left',
                        center: 'text-center',
                        right: 'text-right'
                    }
                    const justifyClasses = {
                        left: 'justify-start',
                        center: 'justify-center',
                        right: 'justify-end'
                    }

                    const isDragging = dragState ?.draggedColumnId === definition.id
          const isDragOver = dragState?.dragOverColumnId === definition.id
          const dragDirection = dragState?.dragDirection
          const showLeftIndicator = isDragOver && dragDirection === 'left'
                    const showRightIndicator = isDragOver && dragDirection === 'right'

                    return (
                        <th
                            key={definition.id}
                            className={`table-header-cell relative group align-middle ${alignClasses[align]} ${
                                definition.sortable ? 'cursor-pointer hover:bg-gray-100' : ''
                                } ${isDragging ? 'opacity-60' : ''} ${
                                showLeftIndicator ? 'border-l-[1px] border-l-ocean-600' : ''
                                } ${showRightIndicator ? 'border-r-[1px] border-r-ocean-600' : ''}`}
                            style={{
                                width,
                                minWidth: definition.minWidth ?? width,
                                maxWidth: width,
                                paddingTop: '6px',
                                paddingBottom: '6px',
                                paddingLeft: '16px',
                                paddingRight: '16px'
                            }}
                            onClick={(e) => {
                                // Don't trigger sort if clicking on drag handle
                                const target = e.target as HTMLElement
                                if (!target.closest('.drag-handle')) {
                                    definition.sortable && onSort ?.(definition.id)
                }
                            }}
                            onDragOver={onDragOver ? (e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                onDragOver(e, definition.id)
                            } : undefined}
                            onDragLeave={onDragLeave ? (e) => {
                                e.stopPropagation()
                                onDragLeave(e)
                            } : undefined}
                            onDrop={onDrop ? (e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                onDrop(e, definition.id)
                            } : undefined}
                        >
                            {/* Drop indicator lines */}
                            {showLeftIndicator && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-ocean-500 z-10" />
                            )}
                            {showRightIndicator && (
                                <div className="absolute right-0 top-0 bottom-0 w-1 bg-ocean-500 z-10" />
                            )}

                            {/* DRAG HANDLE - Top Left Corner */}
                            {onDragStart && (
                                <div
                                    className="absolute left-0 top-0 drag-handle opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing z-10 p-1"
                                    title="Drag to reorder column"
                                    draggable={true}
                                    onDragStart={(e) => {
                                        e.stopPropagation()
                                        onDragStart(e, definition.id)
                                    }}
                                    onDragEnd={(e) => {
                                        e.stopPropagation()
                                        onDragEnd ?.(e)
                  }}
                                    onClick={(e) => e.stopPropagation()}
                                    onMouseDown={(e) => e.stopPropagation()}
                                    style={{ touchAction: 'none' }}
                                >
                                    <Move className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                                </div>
                            )}

                            {/* SORT ICON - Top Right */}
                            {definition.sortable && (
                                <div className="absolute right-2 top-0 flex-shrink-0 z-10">
                                    {renderSortIndicator(definition.id)}
                                </div>
                            )}

                            {/* HEADER CONTENT - Aligned with body cells */}
                            <div className={`flex items-center ${justifyClasses[align]} min-h-[48px]`}>
                                {/* TEXT + INFO */}
                                <div className="flex items-center">
                                    <span className="text-sm font-semibold text-gray-900 leading-none">
                                        {definition.header}
                                    </span>

                                    {definition.description && (
                                        <Tooltip.Provider delayDuration={200}>
                                            <Tooltip.Root>
                                                <Tooltip.Trigger asChild>
                                                    <span
                                                        className="inline-flex items-center justify-center cursor-pointer hover:opacity-70 ml-3 pr-4"
                                                        aria-label={`Info about ${
                                                            typeof definition.header === 'string'
                                                                ? definition.header
                                                                : 'column'
                                                            }`}
                                                        onClick={e => e.stopPropagation()}
                                                        onMouseDown={e => e.stopPropagation()}
                                                    >
                                                        <Info
                                                            className="h-3.5 w-3.5 text-gray-400"
                                                            strokeWidth={1.5}
                                                            fill="none"
                                                        />
                                                    </span>
                                                </Tooltip.Trigger>

                                                <Tooltip.Portal>
                                                    <Tooltip.Content
                                                        side="top"
                                                        sideOffset={6}
                                                        className="max-w-xs bg-white text-gray-900 text-xs font-normal px-3 py-2 rounded-md shadow-md border border-gray-200 z-50"
                                                    >
                                                        <p className="whitespace-normal leading-relaxed">
                                                            {definition.description}
                                                        </p>
                                                        <Tooltip.Arrow className="fill-white" />
                                                    </Tooltip.Content>
                                                </Tooltip.Portal>
                                            </Tooltip.Root>
                                        </Tooltip.Provider>
                                    )}
                                </div>
                            </div>

                            {/* RESIZE HANDLE */}
                            {definition.resizable !== false && onResize && (
                                <ResizeHandle
                                    columnId={definition.id}
                                    className="resize-handle"
                                />
                            )}
                        </th>
                    )
                })}
            </tr>
        </thead>
    )
}

export default TableHeader
