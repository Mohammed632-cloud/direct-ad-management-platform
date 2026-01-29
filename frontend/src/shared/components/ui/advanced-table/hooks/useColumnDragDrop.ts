import { useState, useCallback, useRef } from 'react'
import { ColumnDefinition } from '../types/column.types'
import { calculateHeaderWidth } from '../utils/tableHelpers'

interface UseColumnDragDropProps<T> {
    columns: ColumnDefinition<T>[]
    onColumnReorder?: (newOrder: string[]) => void
    storageKey?: string
}

interface DragState {
    draggedColumnId: string | null
    dragOverColumnId: string | null
    dragDirection: 'left' | 'right' | null
    isDragging: boolean
}

export const useColumnDragDrop = <T>({
    columns,
    onColumnReorder,
    storageKey = 'table-column-order'
}: UseColumnDragDropProps<T>) => {
    const [dragState, setDragState] = useState<DragState>({
        draggedColumnId: null,
        dragOverColumnId: null,
        dragDirection: null,
        isDragging: false
    })

    const [columnOrder, setColumnOrder] = useState<string[]>(() => {
        // Try to load saved column order from localStorage
        if (storageKey) {
            try {
                const saved = localStorage.getItem(`${storageKey}-order`)
                if (saved) {
                    const savedOrder = JSON.parse(saved)
                    // Validate that all columns exist and no extra columns
                    const currentColumnIds = columns.map(col => col.id)
                    const isValidOrder = savedOrder.length === currentColumnIds.length &&
                        savedOrder.every((id: string) => currentColumnIds.includes(id))

                    if (isValidOrder) {
                        return savedOrder
                    }
                }
            } catch (error) {
                // Silently fail if localStorage is not available or data is corrupted
            }
        }

        // Default to original column order
        return columns.map(col => col.id)
    })

    const [columnWidths, setColumnWidths] = useState<Record<string, number>>(() => {
        // Always calculate widths based on header text first to ensure headers are fully visible
        const headerBasedWidths: Record<string, number> = {}
        columns.forEach(col => {
            const minWidth = col.minWidth || 0
            // Calculate width from header text only - ensures th content is visible, not td content
            const calculatedWidth = col.width || calculateHeaderWidth(col.header)
            headerBasedWidths[col.id] = Math.max(calculatedWidth, minWidth)
        })

        // Try to load saved column widths from localStorage
        if (storageKey) {
            try {
                const saved = localStorage.getItem(`${storageKey}-widths`)
                if (saved) {
                    const savedWidths = JSON.parse(saved)
                    // Merge saved widths with header-based widths
                    // Use saved width only if it's >= header-based width (user may have expanded)
                    // Otherwise use header-based width to ensure header is fully visible
                    const mergedWidths: Record<string, number> = {}
                    columns.forEach(col => {
                        const savedWidth = savedWidths[col.id]
                        const headerWidth = headerBasedWidths[col.id]
                        const minWidth = col.minWidth || 0

                        if (savedWidth && typeof savedWidth === 'number' && savedWidth >= headerWidth) {
                            // Use saved width if it's at least as wide as header (user expanded)
                            mergedWidths[col.id] = Math.max(savedWidth, minWidth)
                        } else {
                            // Use header-based width to ensure header is fully visible
                            mergedWidths[col.id] = headerWidth
                        }
                    })
                    return mergedWidths
                }
            } catch (error) {
                // Silently fail if localStorage is not available or data is corrupted
            }
        }

        // Return header-based widths (no saved widths found)
        return headerBasedWidths
    })

    // Save column order to localStorage
    const saveColumnOrder = useCallback((order: string[]) => {
        if (storageKey) {
            try {
                localStorage.setItem(`${storageKey}-order`, JSON.stringify(order))
            } catch (error) {
                // Silently fail if localStorage is not available
            }
        }
    }, [storageKey])

    // Save column widths to localStorage
    const saveColumnWidths = useCallback((widths: Record<string, number>) => {
        if (storageKey) {
            try {
                localStorage.setItem(`${storageKey}-widths`, JSON.stringify(widths))
            } catch (error) {
                // Silently fail if localStorage is not available
            }
        }
    }, [storageKey])

    // Clear localStorage for this table
    const clearStorage = useCallback(() => {
        if (storageKey) {
            try {
                localStorage.removeItem(`${storageKey}-order`)
                localStorage.removeItem(`${storageKey}-widths`)
            } catch (error) {
                // Silently fail if localStorage is not available
            }
        }
    }, [storageKey])

    // Get ordered columns based on current order
    const orderedColumns = useCallback(() => {
        const columnMap = new Map(columns.map(col => [col.id, col]))
        return columnOrder
            .map(id => columnMap.get(id))
            .filter(Boolean) as ColumnDefinition<T>[]
    }, [columns, columnOrder])

    // Handle drag start
    const handleDragStart = useCallback((e: React.DragEvent, columnId: string) => {
        const column = columns.find(col => col.id === columnId)
        if (!column) return

        setDragState({
            draggedColumnId: columnId,
            dragOverColumnId: null,
            dragDirection: null,
            isDragging: true
        })

        // Use default browser drag image

        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/plain', columnId)
    }, [columns])

    // Handle drag over
    const handleDragOver = useCallback((e: React.DragEvent, columnId: string) => {
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'

        if (dragState.draggedColumnId === columnId) return

        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
        const midpoint = rect.left + rect.width / 2
        const direction = e.clientX < midpoint ? 'left' : 'right'

        setDragState(prev => ({
            ...prev,
            dragOverColumnId: columnId,
            dragDirection: direction
        }))
    }, [dragState.draggedColumnId])

    // Handle drag leave
    const handleDragLeave = useCallback((e: React.DragEvent) => {
        // Only clear drag over state if we're leaving the entire column header
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
        const { clientX, clientY } = e

        if (
            clientX < rect.left ||
            clientX > rect.right ||
            clientY < rect.top ||
            clientY > rect.bottom
        ) {
            setDragState(prev => ({
                ...prev,
                dragOverColumnId: null,
                dragDirection: null
            }))
        }
    }, [])

    // Handle drop
    const handleDrop = useCallback((e: React.DragEvent, targetColumnId: string) => {
        e.preventDefault()

        const draggedColumnId = dragState.draggedColumnId
        if (!draggedColumnId || draggedColumnId === targetColumnId) {
            setDragState({
                draggedColumnId: null,
                dragOverColumnId: null,
                dragDirection: null,
                isDragging: false
            })
            return
        }

        const newOrder = [...columnOrder]
        const draggedIndex = newOrder.indexOf(draggedColumnId)
        const targetIndex = newOrder.indexOf(targetColumnId)

        if (draggedIndex === -1 || targetIndex === -1) return

        // Remove dragged column from its current position
        newOrder.splice(draggedIndex, 1)

        // Insert at new position based on drag direction
        const insertIndex = dragState.dragDirection === 'left' ? targetIndex : targetIndex + 1
        newOrder.splice(insertIndex, 0, draggedColumnId)

        setColumnOrder(newOrder)
        saveColumnOrder(newOrder)
        onColumnReorder ?.(newOrder)

    setDragState({
            draggedColumnId: null,
            dragOverColumnId: null,
            dragDirection: null,
            isDragging: false
        })
    }, [dragState, columnOrder, saveColumnOrder, onColumnReorder])

    // Handle drag end
    const handleDragEnd = useCallback(() => {
        setDragState({
            draggedColumnId: null,
            dragOverColumnId: null,
            dragDirection: null,
            isDragging: false
        })
    }, [])

    // Handle column resize
    // Minimum width: 50px to ensure at least one character is visible
    // But respect column-specific minWidth if defined
    const MIN_COLUMN_WIDTH = 50
    const handleColumnResize = useCallback((columnId: string, newWidth: number) => {
        setColumnWidths(prev => {
            const column = columns.find(col => col.id === columnId)
            const minWidth = column ?.minWidth || MIN_COLUMN_WIDTH
      const newWidths = { ...prev, [columnId]: Math.max(minWidth, newWidth) }
            saveColumnWidths(newWidths)
            return newWidths
        })
    }, [columns, saveColumnWidths])

    // Reset columns to default state (order and widths)
    const resetColumnOrder = useCallback(() => {
        // Reset column order to original
        const defaultOrder = columns.map(col => col.id)
        setColumnOrder(defaultOrder)
        saveColumnOrder(defaultOrder)
        onColumnReorder ?.(defaultOrder)

    // Reset column widths to defaults from column definitions or calculate from header
    const defaultWidths: Record<string, number> = {}
        columns.forEach(col => {
            const minWidth = col.minWidth || 0
            const width = col.width || calculateHeaderWidth(col.header)
            defaultWidths[col.id] = Math.max(width, minWidth)
        })
        setColumnWidths(defaultWidths)
        saveColumnWidths(defaultWidths)

        // Clear localStorage to remove saved preferences
        clearStorage()
    }, [columns, saveColumnOrder, saveColumnWidths, clearStorage, onColumnReorder])

    // Get column width, respecting minWidth
    // If no width is set, calculate based on header text to ensure it's fully visible
    const getColumnWidth = useCallback((columnId: string) => {
        const column = columns.find(col => col.id === columnId)
        if (!column) return 150

        // Check if we have a saved width or explicit width
        let baseWidth = columnWidths[columnId] || column.width

        // If no width is set, calculate based on header text ONLY (not cell content)
        if (!baseWidth) {
            baseWidth = calculateHeaderWidth(column.header)
        }

        const minWidth = column.minWidth || 0
        return Math.max(baseWidth, minWidth)
    }, [columnWidths, columns])

    return {
        // State
        dragState,
        columnOrder,
        columnWidths,
        orderedColumns: orderedColumns(),

        // Drag handlers
        handleDragStart,
        handleDragOver,
        handleDragLeave,
        handleDrop,
        handleDragEnd,

        // Resize handlers
        handleColumnResize,
        getColumnWidth,

        // Utilities
        resetColumnOrder,
        clearStorage
    }
}