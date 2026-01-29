import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog'
import { Button } from './button'
import { Checkbox } from './checkbox'
import { Eye, EyeOff, RotateCcw } from 'lucide-react'

interface ColumnState {
  id: string
  visible: boolean
  width: number
  order: number
}

interface ColumnDefinition {
  id: string
  header: string
  accessor?: string
}

interface ColumnVisibilityDialogProps {
  isOpen: boolean
  onClose: () => void
  columns: ColumnDefinition[]
  columnStates: ColumnState[]
  onColumnStateChange: (columnStates: ColumnState[]) => void
  onResetColumns?: () => void
}

export const ColumnVisibilityDialog: React.FC<ColumnVisibilityDialogProps> = ({
  isOpen,
  onClose,
  columns,
  columnStates,
  onColumnStateChange,
  onResetColumns
}) => {
  const [localColumnStates, setLocalColumnStates] = useState<ColumnState[]>(columnStates)

  // Update local state when props change
  React.useEffect(() => {
    setLocalColumnStates(columnStates)
  }, [columnStates])

  const toggleColumnVisibility = (columnId: string) => {
    const updatedStates = localColumnStates.map(state =>
      state.id === columnId ? { ...state, visible: !state.visible } : state
    )
    setLocalColumnStates(updatedStates)
  }

  const showAllColumns = () => {
    const updatedStates = localColumnStates.map(state => ({ ...state, visible: true }))
    setLocalColumnStates(updatedStates)
  }

  const hideAllColumns = () => {
    const updatedStates = localColumnStates.map(state => ({ ...state, visible: false }))
    setLocalColumnStates(updatedStates)
  }

  const handleApply = () => {
    onColumnStateChange(localColumnStates)
    onClose()
  }

  const handleReset = () => {
    if (onResetColumns) {
      onResetColumns()
      onClose()
    }
  }

  const visibleCount = localColumnStates.filter(state => state.visible).length
  const totalCount = localColumnStates.length

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Column Visibility
          </DialogTitle>
          <p className="text-sm text-gray-600">
            Show or hide table columns. {visibleCount} of {totalCount} columns visible.
          </p>
        </DialogHeader>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2 py-4 border-b">
          <Button
            variant="outline"
            size="sm"
            onClick={showAllColumns}
            className="flex items-center gap-1"
          >
            <Eye className="h-3 w-3" />
            Show All
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={hideAllColumns}
            className="flex items-center gap-1"
          >
            <EyeOff className="h-3 w-3" />
            Hide All
          </Button>
          
          {onResetColumns && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="flex items-center gap-1"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </Button>
          )}
        </div>

        {/* Column list */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-2">
            {localColumnStates
              .sort((a, b) => a.order - b.order)
              .map(state => {
                const column = columns.find(col => col.id === state.id)
                if (!column) return null

                return (
                  <div
                    key={state.id}
                    className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={state.visible}
                        onCheckedChange={() => toggleColumnVisibility(state.id)}
                      />
                      <div>
                        <div className="font-medium text-sm">{column.header}</div>
                        <div className="text-xs text-gray-500">{column.id}</div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-gray-400">
                      {state.visible ? (
                        <Eye className="h-4 w-4 text-green-600" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t flex justify-between">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleApply}>
            Apply Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}