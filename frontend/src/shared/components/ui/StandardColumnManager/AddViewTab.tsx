import React, { useState, useEffect } from 'react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Switch } from '@/shared/components/ui/switch'
import { 
  Save, 
  AlertCircle,
  Plus,
  X,
  GripVertical
} from 'lucide-react'
import { ColumnDefinition, SavedView } from '@/shared/types/views'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import {
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface AddViewTabProps {
  columns: ColumnDefinition[]
  visibleColumns: string[]
  onToggleColumn: (columnKey: string) => void
  onReorderColumns?: (columnKeys: string[]) => void
  onSaveView: (name: string, description?: string, isGlobal?: boolean) => SavedView
  onSwitchToSaved: () => void
  editingView?: SavedView | null
}

// Sortable Column Chip Component
interface SortableColumnChipProps {
  columnKey: string
  columnTitle: string
  onRemove: (columnKey: string) => void
}

const SortableColumnChip: React.FC<SortableColumnChipProps> = ({ columnKey, columnTitle, onRemove }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: columnKey })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="inline-flex items-center gap-1 px-3 py-1 bg-ocean-500 text-white text-xs rounded-full"
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab hover:cursor-grabbing mr-1"
      >
        <GripVertical className="h-3 w-3" />
      </div>
      <span>{columnTitle}</span>
      <button
        onClick={() => onRemove(columnKey)}
        className="hover:bg-ocean-600 rounded-full p-0.5"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  )
}

const AddViewTab: React.FC<AddViewTabProps> = ({
  columns,
  visibleColumns,
  onToggleColumn: _onToggleColumn,
  onReorderColumns,
  onSaveView,
  onSwitchToSaved,
  editingView
}) => {
  const [viewName, setViewName] = useState('')
  const [isGlobal, setIsGlobal] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [showValidationError, setShowValidationError] = useState(false)

  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // Pre-populate form when editing a view
  useEffect(() => {
    if (editingView) {
      setViewName(editingView.customerName)
      setIsGlobal(editingView.isGlobal || false)
    } else {
      // Reset form when not editing
      setViewName('')
      setIsGlobal(true)
    }
  }, [editingView])

  const visibleColumnKeys = visibleColumns
  const visibleCount = visibleColumns.length

  const handleColumnSelectionChange = (selectedKeys: string[]) => {
    // Directly update the visible columns array - same as rate card edit page
    if (onReorderColumns) {
      onReorderColumns([...selectedKeys]) // Ensure fresh array reference
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (active.id !== over?.id) {
      const oldIndex = visibleColumnKeys.indexOf(active.id as string)
      const newIndex = visibleColumnKeys.indexOf(over?.id as string)

      const newOrder = arrayMove([...visibleColumnKeys], oldIndex, newIndex)
      handleColumnSelectionChange(newOrder)
    }
  }

  const handleSave = async () => {
    // Validate input and show error if invalid
    if (!viewName.trim()) {
      setShowValidationError(true)
      return
    }
    
    if (visibleCount === 0) {
      setShowValidationError(true)
      return
    }

    setShowValidationError(false)
    setIsSaving(true)
    try {
      // Pass isGlobal state to onSaveView
      await onSaveView(viewName.trim(), undefined, isGlobal)
      
      // Reset form
      setViewName('')
      setIsGlobal(true)
      
      // Switch to saved views tab
      onSwitchToSaved()
    } catch (error) {
      console.error('Failed to save view:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const canSave = viewName.trim().length > 0 && visibleCount > 0

  // Clear validation error when user starts typing
  const handleViewNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setViewName(e.target.value)
    if (showValidationError) {
      setShowValidationError(false)
    }
  }

  return (
    <div className="flex flex-col min-h-[600px]" onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()}>
      {/* Compact Header Form */}
      <div className="flex-shrink-0 p-3 border-b border-gray-200 space-y-2" onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()}>
        <div className="space-y-2">
          {/* View Type Toggle - Above View Name, Flush Right */}
          <div className="flex justify-end">
            <div className="flex items-center gap-3">
              <Switch
                checked={!isGlobal}
                onCheckedChange={(checked) => setIsGlobal(!checked)}
                className="h-5 w-9"
              />
              <span className="text-sm font-medium text-gray-700">
                {!isGlobal ? 'Private' : 'Public'}
              </span>
            </div>
          </div>
          
          {/* Save with Selected Columns Label */}
          <div>
            <h3 className="text-sm font-medium text-gray-900">Save with Selected Columns</h3>
          </div>
          
          {/* View Name and Save Button Row */}
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Input
                value={viewName}
                onChange={handleViewNameChange}
                placeholder="View name *"
                className={`h-7 text-sm ${showValidationError && !viewName.trim() ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                maxLength={50}
              />
            </div>
            <Button
              onClick={handleSave}
              disabled={!canSave || isSaving}
              className="bg-ocean-500 hover:bg-ocean-600 px-3 py-1 h-7 text-xs"
            >
              <Save className="h-3 w-3 mr-1" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
          </div>
          
          {showValidationError && !viewName.trim() && (
            <div className="flex items-center gap-1 text-red-600 text-xs">
              <AlertCircle className="h-3 w-3" />
              <span>View name is required</span>
            </div>
          )}
        </div>

        {showValidationError && visibleCount === 0 && (
          <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <span className="text-sm text-red-700">Select at least one column to save this view</span>
          </div>
        )}
        
        {!showValidationError && visibleCount === 0 && (
          <div className="flex items-center gap-2 p-2 bg-amber-50 border border-amber-200 rounded">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <span className="text-sm text-amber-700">Select at least one column</span>
          </div>
        )}
      </div>

      {/* Column Selector */}
      <div className="flex-1 p-3">
        {/* Select All Controls */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Columns</span>
            <span className="text-xs text-gray-500">({visibleCount} of {columns.length} selected)</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleColumnSelectionChange(columns.map(col => col.key))}
              className="h-6 px-2 text-xs"
            >
              Select All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleColumnSelectionChange([])}
              className="h-6 px-2 text-xs"
            >
              Clear All
            </Button>
          </div>
        </div>

        {/* Selected Columns Display */}
        {visibleCount > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Selected Columns ({visibleCount})</h4>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={visibleColumnKeys} strategy={verticalListSortingStrategy}>
                <div className="flex flex-wrap gap-2">
                  {visibleColumnKeys.map((columnKey) => {
                    const column = columns.find(col => col.key === columnKey);
                    return (
                      <SortableColumnChip
                        key={columnKey}
                        columnKey={columnKey}
                        columnTitle={column?.title || columnKey}
                        onRemove={(key) => {
                          const newSelection = visibleColumnKeys.filter(k => k !== key);
                          handleColumnSelectionChange(newSelection);
                        }}
                      />
                    );
                  })}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        )}

        {/* Available Columns Search */}
        <div className="mb-4">
          <Input
            placeholder="Search for columns..."
            className="h-8 text-sm"
          />
        </div>

        {/* Available Columns Bubbles */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">STANDARD FIELDS</h4>
          <div className="flex flex-wrap gap-2">
            {columns
              .filter(col => !visibleColumnKeys.includes(col.key))
              .map((column) => (
                <div
                  key={column.key}
                  className="group relative inline-flex items-center px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full cursor-pointer hover:bg-gray-300 transition-colors"
                  onClick={() => {
                    const newSelection = [...visibleColumnKeys, column.key];
                    handleColumnSelectionChange(newSelection);
                  }}
                >
                  <span>{column.title}</span>
                  <div className="absolute right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus className="h-3 w-3 text-gray-600" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Validation Messages */}
      {showValidationError && (
        <div className="flex-shrink-0 p-3 border-t border-gray-200" onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()}>
          <div className="p-2 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-center gap-2 text-red-700 text-sm">
              <AlertCircle className="h-4 w-4" />
              <div>
                {!viewName.trim() && visibleCount === 0 ? (
                  <span>Please enter a view name and select at least one column</span>
                ) : !viewName.trim() ? (
                  <span>Please enter a view name</span>
                ) : (
                  <span>Please select at least one column</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      
    </div>
  )
}

export default AddViewTab
