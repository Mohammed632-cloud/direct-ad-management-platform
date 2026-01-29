import { logger } from '../../../utils/logger'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import './EnhancedDataTable.css'
import { AdvancedDataTableProps, SortConfig } from './types/table.types'
import { useSelection } from './hooks/useSelection'
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation'
import { useColumnDragDrop } from './hooks/useColumnDragDrop'
import { useTableData } from './hooks/useTableData'
import { useTableEvents } from './hooks/useTableEvents'
import { useTableConfiguration } from './hooks/useTableConfiguration'
import { useGrouping } from './hooks/useGrouping'
import TableHeader from './components/TableHeader'
import TableBody from './components/TableBody'
import { getRowId } from './utils/tableHelpers'
import BulkActionsToolbar from './components/BulkActionsToolbar'
import EnhancedTableFooter from '../EnhancedTableFooter'
import TableContainer from './components/TableContainer'
import TableControls from './components/TableControls'

/**
 * Enhanced Data Table Component - Refactored for better maintainability
 * 
 * Features:
 * - Drag-and-drop column reordering
 * - Column resizing with constraints
 * - Persistent column preferences
 * - All existing table functionality
 * 
 * Now organized with extracted hooks and components for better separation of concerns
 */
const EnhancedDataTable = React.memo(<T extends Record<string, any>>({
    data,
    columns,
    loading = false,
    error = null as string | null,
    onRowClick,
    onRowDoubleClick,
    onRowSelect,
    onBulkAction,
    onSort,
    onColumnReorder,
    enableSelection = true,
    enablePagination = true,
    initialPageSize = 25,
    rowDensity = 'compact',
    className = '',
    id,
    bulkActionContext = 'products',
    showTableControls = true,
    showInternalFooter = true,
    footerContent,
    customBulkToolbar,
    controlledSelectedRows,
    onControlledSelectedRowsChange,
    controlledIsAllSelected,
    onControlledIsAllSelectedChange,
    controlledDeselectedRows,
    onControlledDeselectedRowsChange,
    sortConfig: controlledSortConfig,
    enableGrouping = false,
    groupBy = null,
    defaultExpandedGroups = [],
    onGroupToggle
}: AdvancedDataTableProps<T>) => {
    const tableRef = useRef<HTMLTableElement>(null)
    const [selectedRows, setSelectedRows] = useState<Set<string>>(controlledSelectedRows ?? new Set())
    const [isAllSelected, setIsAllSelected] = useState<boolean>(controlledIsAllSelected ?? false)
    const [deselectedRows, setDeselectedRows] = useState<Set<string>>(controlledDeselectedRows ?? new Set())
    const [internalSortConfig, setInternalSortConfig] = useState<SortConfig[]>([])

    // Use controlled sortConfig if provided, otherwise use internal state
    const sortConfig = controlledSortConfig !== undefined ? controlledSortConfig : internalSortConfig

    // Create a setter that works for both controlled and uncontrolled modes
    const setSortConfig = useCallback((config: SortConfig[] | ((prev: SortConfig[]) => SortConfig[])) => {
        if (controlledSortConfig !== undefined) {
            // Controlled mode: call onSort callback to notify parent
            if (typeof config === 'function') {
                const newConfig = config(controlledSortConfig)
                onSort?.(newConfig)
      } else {
                onSort?.(config)
      }
        } else {
            // Uncontrolled mode: update internal state
            if (typeof config === 'function') {
                setInternalSortConfig(config)
            } else {
                setInternalSortConfig(config)
            }
        }
    }, [controlledSortConfig, onSort])

    // Persist selection global mode across remounts (e.g., page changes that remount the table)
    useEffect(() => {
        if (controlledSelectedRows) setSelectedRows(controlledSelectedRows)
    }, [controlledSelectedRows])

    useEffect(() => {
        if (controlledIsAllSelected !== undefined) setIsAllSelected(controlledIsAllSelected)
    }, [controlledIsAllSelected])

    useEffect(() => {
        if (controlledDeselectedRows) setDeselectedRows(controlledDeselectedRows)
    }, [controlledDeselectedRows])

    // Initialize drag-and-drop functionality
    const dragDrop = useColumnDragDrop({
        columns,
        storageKey: id ? `${id}-columns` : 'table-columns',
        onColumnReorder: onColumnReorder || ((newOrder) => {
            logger.log('Column order changed:', newOrder)
        })
    })

    // Table configuration and setup
    const { tableId, columnStates } = useTableConfiguration({
        id,
        columns,
        dragDrop
    })

    // Data processing and pagination
    // When sortConfig is controlled, sorting is handled server-side (by API), so skip client-side sorting
    const { displayData, pagination } = useTableData({
        data,
        columns,
        sortConfig,
        enablePagination: enablePagination && !enableGrouping, // Disable pagination when grouping is enabled
        initialPageSize,
        serverSideSorting: controlledSortConfig !== undefined // If sortConfig is controlled, it's server-side sorted
    })

    // Grouping functionality
    const grouping = useGrouping({
        data: displayData,
        columns,
        groupBy: enableGrouping ? groupBy : null,
        defaultExpandedGroups
    })

    // Handle group toggle with callback
    const handleGroupToggle = useCallback((groupKey: string) => {
        const wasExpanded = grouping.isGroupExpanded(groupKey)
        grouping.toggleGroup(groupKey)
        // Call callback with new state (opposite of what it was)
        onGroupToggle?.(groupKey, !wasExpanded)
    }, [grouping, onGroupToggle])

    // Determine which data to display
    const tableData = enableGrouping && groupBy ? grouping.groupedData : displayData

    // Initialize selection functionality
    const selection = useSelection({
        data: displayData,
        // idField: bulkActionContext === 'schedules' ? 'ProposalID' as keyof T : 'id' as keyof T,
        selectedRows: selectedRows,
        onSelectionChange: (s) => {
            setSelectedRows(s)
            onControlledSelectedRowsChange?.(s)
        },
        enableMultiSelect: enableSelection,
        enableSelectAll: enableSelection,
        persistAcrossPages: enablePagination
    })

    // Initialize keyboard navigation
    const keyboard = useKeyboardNavigation({
        data: displayData,
        selectedRows: selectedRows,
        onSelectionChange: setSelectedRows,
        onRowClick: onRowClick,
        enableMultiSelect: enableSelection,
        tableRef: tableRef
    })

    // Event handlers
    const selectionForEvents = {
        selectedRows: selectedRows as unknown as Set<string | number>,
        setSelectedRows: (rows: Set<string | number>) => setSelectedRows(rows as unknown as Set<string>)
    }

    const { handleRowClick, handleRowDoubleClick, handleSelectAll, handleBulkAction, handleSort } = useTableEvents({
        enableSelection,
        onRowClick,
        onRowDoubleClick,
        onRowSelect,
        onBulkAction,
        onSort,
        selection: selectionForEvents,
        setSortConfig
    })

    // Override header "Select All" to support global select-all-across-pages
    const handleHeaderSelectAll = useCallback(() => {
        if (!enableSelection) return

        // Toggle global select all mode
        if (isAllSelected) {
            // Turn off global select all and clear exceptions
            setIsAllSelected(false)
            setDeselectedRows(new Set())
            setSelectedRows(new Set())
            onControlledIsAllSelectedChange?.(false)
            onControlledDeselectedRowsChange?.(new Set())
            onControlledSelectedRowsChange?.(new Set())
        } else {
            // Enable global select all and clear per-row selections
            setIsAllSelected(true)
            setDeselectedRows(new Set())
            setSelectedRows(new Set())
            onControlledIsAllSelectedChange?.(true)
            onControlledDeselectedRowsChange?.(new Set())
            onControlledSelectedRowsChange?.(new Set())
        }
    }, [
            enableSelection,
            isAllSelected,
            setIsAllSelected,
            setDeselectedRows,
            setSelectedRows,
            onControlledIsAllSelectedChange,
            onControlledDeselectedRowsChange,
            onControlledSelectedRowsChange
        ])

    return (
        <TableContainer
            className={className}
            tableId={tableId}
            rowDensity={rowDensity}
            onKeyDown={keyboard.handleKeyDown}
        >
            {/* Bulk actions toolbar */}
            {enableSelection && (
                customBulkToolbar ? (
                    customBulkToolbar({
                        selectedCount: selection.selectionCount,
                        totalCount: enablePagination ? pagination.totalItems : data.length,
                        selectedData: selection.selectedRowData,
                        selectedRows: selection.selectedRows,
                        isAllSelected: isAllSelected || selection.isAllSelected,
                        deselectedRows: deselectedRows,
                        onClearSelection: selection.deselectAll
                    })
                ) : (
                        <BulkActionsToolbar
                            selectedCount={selection.selectionCount}
                            totalCount={displayData.length}
                            selectedData={selection.selectedRowData}
                            onAction={(actionId, data, inputValue) => handleBulkAction(actionId, data)}
                            onClearSelection={selection.deselectAll}
                            context={bulkActionContext}
                        />
                    )
            )}

            {/* Table container */}
            <div className="overflow-x-auto min-w-0">
                <table ref={tableRef} className="data-table" style={{ minWidth: '100%' }}>
                    <TableHeader
                        columns={dragDrop.orderedColumns}
                        columnStates={columnStates}
                        sortConfig={sortConfig}
                        onSort={handleSort}
                        onResize={dragDrop.handleColumnResize}
                        enableSelection={enableSelection}
                        isAllSelected={selection.isAllSelected || isAllSelected}
                        isPartiallySelected={selection.isPartiallySelected || (isAllSelected && deselectedRows.size > 0)}
                        onSelectAll={handleHeaderSelectAll}
                        dragState={dragDrop.dragState}
                        onDragStart={dragDrop.handleDragStart}
                        onDragOver={dragDrop.handleDragOver}
                        onDragLeave={dragDrop.handleDragLeave}
                        onDrop={dragDrop.handleDrop}
                        onDragEnd={dragDrop.handleDragEnd}
                        getColumnWidth={dragDrop.getColumnWidth}
                    />

                    <TableBody
                        data={tableData}
                        columns={dragDrop.orderedColumns}
                        columnStates={columnStates}
                        selectedRows={selection.selectedRows}
                        isAllSelectedGlobal={isAllSelected}
                        deselectedRows={deselectedRows}
                        rowDensity={rowDensity}
                        loading={loading}
                        error={error}
                        onRowClick={handleRowClick}
                        onRowDoubleClick={handleRowDoubleClick}
                        onRowSelect={enableSelection ? (row) => {
                            if (isAllSelected) {
                                const rowId = getRowId(row, 'id' as keyof T)
                                const newDeselected = new Set(deselectedRows)
                                if (newDeselected.has(rowId)) {
                                    newDeselected.delete(rowId)
                                } else {
                                    newDeselected.add(rowId)
                                }
                                setDeselectedRows(newDeselected)
                                onControlledDeselectedRowsChange?.(newDeselected as unknown as Set<string>)
                if (onRowSelect) {
                                    const newSelectedData = displayData.filter(r => {
                                        const rId = getRowId(r, 'id' as keyof T)
                                        return !newDeselected.has(rId)
                                    })
                                    onRowSelect(newSelectedData)
                                }
                            } else {
                                const rowId = getRowId(row, 'id' as keyof T)
                                const newSelected = new Set(selectedRows)
                                if (newSelected.has(rowId)) {
                                    newSelected.delete(rowId)
                                } else {
                                    newSelected.add(rowId)
                                }
                                setSelectedRows(newSelected)
                                onControlledSelectedRowsChange?.(newSelected as Set<string>)
                if (onRowSelect) {
                                    const newSelectedData = displayData.filter(r => {
                                        const rId = getRowId(r, 'id' as keyof T)
                                        return newSelected.has(rId)
                                    })
                                    onRowSelect(newSelectedData)
                                }
                            }
                        } : undefined}
                        enableSelection={enableSelection}
                        focusedRowIndex={keyboard.focusedRowIndex}
                        isGrouped={enableGrouping && !!groupBy}
                        groupBy={groupBy}
                        expandedGroups={grouping.expandedGroups}
                        onGroupToggle={handleGroupToggle}
                        groupStats={grouping.groupStats}
                    // idField={bulkActionContext === 'schedules' ? 'ProposalID' as keyof T : 'id' as keyof T}
                    />
                </table>
            </div>

            {/* Column management controls */}
            {showTableControls && (
                <TableControls
                    sortConfig={sortConfig}
                    dragState={dragDrop.dragState}
                    onClearSort={controlledSortConfig !== undefined
                        ? () => {} // No-op for controlled mode (sorting cannot be cleared)
                        : () => setSortConfig([]) // Only allow clearing in uncontrolled mode
                    }
                    onResetColumns={dragDrop.resetColumnOrder}
                />
            )}

            {/* Standardized footer */}
            {showInternalFooter && (
                <div className="mt-0">
                    <EnhancedTableFooter
                        currentPage={enablePagination ? pagination.currentPage : 1}
                        totalPages={enablePagination ? pagination.totalPages : 1}
                        totalItems={enablePagination ? pagination.totalItems : data.length}
                        pageSize={enablePagination ? pagination.pageSize : data.length || 1}
                        pageSizeOptions={[10, 25, 50, 100]}
                        onPageChange={enablePagination ? pagination.setPage : () => { }}
                        onPageSizeChange={enablePagination ? pagination.setPageSize : undefined}
                        selectedCount={enableSelection ? selection.selectionCount : 0}
                        onClearSelection={enableSelection ? selection.deselectAll : undefined}
                        showJumpToPage={enablePagination}
                        showPageSizeSelector={enablePagination}
                        showResetColumns={showTableControls}
                        onResetColumns={dragDrop.resetColumnOrder}
                    />
                </div>
            )}

            {/* Custom footer slot attached to the table container */}
            {footerContent}
        </TableContainer>
    )
}) as unknown as <T extends Record<string, any>>(props: AdvancedDataTableProps<T>) => React.ReactElement

export default EnhancedDataTable