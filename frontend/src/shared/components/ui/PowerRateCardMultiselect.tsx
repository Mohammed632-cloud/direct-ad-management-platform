import React, { useState, useCallback, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, closestCenter } from '@dnd-kit/core'
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, ChevronDown, X, Pencil, AlertTriangle } from 'lucide-react'
import { Dialog, DialogHeader, DialogTitle, DialogFooter, DialogPortal, DialogOverlay } from './dialog'
import { Button } from './button'
import { Tooltip } from './tooltip'
import * as DialogPrimitive from '@radix-ui/react-dialog'

interface PowerMultiselectOption {
  value: string
  label: string
  description?: string
  category?: string
}

interface SortableChipProps {
  id: string
  label: string
  badge?: string
  onRemove: () => void
  onEdit?: () => void
  disabled?: boolean
}

interface PowerMultiselectProps {
  placeholder: string
  value: string[]
  options: PowerMultiselectOption[]
  onChange: (values: string[]) => void
  label?: string
  className?: string
  maxSelections?: number
  showChips?: boolean
  chipLabel?: string
  getChipLabel?: (value: string) => string
  getChipBadge?: (value: string) => string
  onRemoveChip?: (value: string) => void
  onEditChip?: (value: string) => void
  onEditOption?: (value: string) => void
  onDropdownClose?: (info: { changed: boolean; value: string[] }) => void
  showSelectAllControls?: boolean
  skipConfirmation?: boolean
  isChipDisabled?: (value: string) => boolean
  blockRemoveAll?: boolean
  onRemoveAll?: (remainingItems: string[]) => void
  onDragEnd?: (newOrder: string[]) => void
  sortable?: boolean
}

const ChipContent: React.FC<{ label: string; badge?: string; disabled: boolean }> = ({ label, badge, disabled }) => {
  const labelContent = <span className="truncate max-w-20">{label}</span>
  const tooltipContent = disabled ? (
    <Tooltip
      content={
        <div className="space-y-1">
          <div>{label}</div>
          <div>Note: This product has dependency with proposal(s) or orders(s)</div>
        </div>
      }
      maxWidth={300}
    >
      {labelContent}
    </Tooltip>
  ) : (
    <Tooltip content={label} maxWidth={250}>
      {labelContent}
    </Tooltip>
  )

  return (
    <>
      {tooltipContent}
      {badge && (
        <span className="text-xs bg-gray-200 text-gray-700 px-1 py-0.5 rounded">
          {badge}
        </span>
      )}
    </>
  )
}

const Chip: React.FC<SortableChipProps> = ({ id, label, badge, onRemove, onEdit, disabled = false }) => {
  const chipClassName = `inline-flex items-center gap-1 px-2 py-0.5 border rounded text-xs ${
    disabled 
      ? 'bg-gray-100 text-gray-500 border-gray-300 cursor-not-allowed' 
      : 'bg-ocean-50 text-ocean-800 border-ocean-200'
  }`

  return (
    <div className={chipClassName}>
      <ChipContent label={label} badge={badge} disabled={disabled} />
      {onEdit && !disabled && (
        <button
          onClick={(e) => { e.stopPropagation(); onEdit() }}
          className="text-ocean-600 hover:text-ocean-800 ml-0.5 text-xs"
          title="Edit"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
      )}
      {!disabled && (
        <button onClick={onRemove} className="text-ocean-600 hover:text-ocean-800 ml-0.5 text-xs">
          ×
        </button>
      )}
    </div>
  )
}

const SortableChip: React.FC<SortableChipProps> = ({ id, label, badge, onRemove, onEdit, disabled = false }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled })
  const chipClassName = `inline-flex items-center gap-1 px-2 py-0.5 border rounded text-xs ${
    disabled 
      ? 'bg-gray-100 text-gray-500 border-gray-300 cursor-not-allowed' 
      : 'bg-ocean-50 text-ocean-800 border-ocean-200'
  }`

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
      className={chipClassName}
    >
      <div
        {...attributes}
        {...listeners}
        className={disabled ? 'cursor-not-allowed text-gray-400' : 'cursor-grab active:cursor-grabbing text-ocean-600 hover:text-ocean-800'}
      >
        <GripVertical className="h-2.5 w-2.5" />
      </div>
      <ChipContent label={label} badge={badge} disabled={disabled} />
      {onEdit && !disabled && (
        <button
          onClick={(e) => { e.stopPropagation(); onEdit() }}
          className="text-ocean-600 hover:text-ocean-800 ml-0.5 text-xs"
          title="Edit"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
      )}
      {!disabled && (
        <button onClick={onRemove} className="text-ocean-600 hover:text-ocean-800 ml-0.5 text-xs">
          ×
        </button>
      )}
    </div>
  )
}

export const PowerRateCardMultiselect: React.FC<PowerMultiselectProps> = ({
  placeholder,
  value,
  options,
  onChange,
  label,
  className = '',
  maxSelections,
  showChips = true,
  chipLabel = 'Selected Items',
  getChipLabel,
  getChipBadge,
  onRemoveChip,
  onEditChip,
  onEditOption,
  onDropdownClose,
  showSelectAllControls = false,
  skipConfirmation = false,
  isChipDisabled,
  blockRemoveAll = false,
  onRemoveAll,
  onDragEnd,
  sortable = true
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0, maxHeight: 320 })
  const [openSnapshot, setOpenSnapshot] = useState<string[] | null>(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [confirmAction, setConfirmAction] = useState<'selectAll' | 'removeAll' | null>(null)
  const [showBlockingAlert, setShowBlockingAlert] = useState(false)
  
  const buttonRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const filteredOptions = options.filter(option => 
    option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    option.description?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const calculateDropdownPosition = useCallback(() => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const dropdownMaxHeight = 320
      
      const searchHeight = 48
      const itemHeight = 44
      const padding = 8
      const emptyStateHeight = 56
      
      const estimatedContentHeight = filteredOptions.length > 0
        ? searchHeight + (filteredOptions.length * itemHeight) + padding
        : searchHeight + emptyStateHeight
      
      const neededHeight = Math.min(estimatedContentHeight, dropdownMaxHeight)
      const spaceBelow = window.innerHeight - rect.bottom
      const spaceAbove = rect.top
      const shouldOpenAbove = spaceBelow < neededHeight && spaceAbove > spaceBelow
      
      const position = {
        top: shouldOpenAbove ? rect.top - Math.min(neededHeight, spaceAbove - 10) - 4 : rect.bottom + 4,
        left: rect.left,
        width: rect.width,
        maxHeight: shouldOpenAbove ? Math.min(spaceAbove - 10, dropdownMaxHeight) : Math.min(spaceBelow - 10, dropdownMaxHeight)
      }
      setDropdownPosition(position)
    }
  }, [filteredOptions.length])

  const arraysEqualIgnoringOrder = useCallback((a: string[] = [], b: string[] = []) => {
    if (a.length !== b.length) return false
    const as = [...a].sort()
    const bs = [...b].sort()
    for (let i = 0; i < as.length; i++) {
      if (as[i] !== bs[i]) return false
    }
    return true
  }, [])

  const closeDropdown = useCallback(() => {
    if (!isOpen) return
    const changed = openSnapshot ? !arraysEqualIgnoringOrder(openSnapshot, value) : false
    if (onDropdownClose) {
      onDropdownClose({ changed, value })
    }
    setIsOpen(false)
    setOpenSnapshot(null)
    setSearchTerm('')
  }, [isOpen, openSnapshot, value, onDropdownClose, arraysEqualIgnoringOrder])

  const handleToggleDropdown = useCallback(() => {
    if (!isOpen) {
      calculateDropdownPosition()
      setIsOpen(true)
      setOpenSnapshot([...value])
      setSearchTerm('')
    } else {
      closeDropdown()
    }
  }, [isOpen, calculateDropdownPosition, value, closeDropdown])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        closeDropdown()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, closeDropdown])

  useEffect(() => {
    if (isOpen) {
      const handleScroll = () => calculateDropdownPosition()
      const handleResize = () => calculateDropdownPosition()
      
      window.addEventListener('scroll', handleScroll, true)
      window.addEventListener('resize', handleResize)
      
      return () => {
        window.removeEventListener('scroll', handleScroll, true)
        window.removeEventListener('resize', handleResize)
      }
    }
  }, [isOpen, calculateDropdownPosition])

  useEffect(() => {
    if (isOpen) {
      calculateDropdownPosition()
    }
  }, [isOpen, filteredOptions.length, calculateDropdownPosition])

  const handleSelectOption = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter(v => v !== optionValue))
    } else {
      if (!maxSelections || value.length < maxSelections) {
        onChange([...value, optionValue])
      }
    }
  }
  const handleRemoveChip = (chipValue: string) => {
    if (onRemoveChip) {
      onRemoveChip(chipValue)
    } else {
      onChange(value.filter(v => v !== chipValue))
    }
  }

  const getDisplayLabel = (value: string) => 
    getChipLabel?.(value) ?? String(options.find(opt => opt.value === value)?.label || value)

  const getDisplayBadge = (value: string) => {
    if (getChipBadge) return getChipBadge(value)
    const option = options.find(opt => opt.value === value)
    return String(option?.category || option?.description || '')
  }

  const handleDragStart = (event: DragStartEvent) => setActiveId(event.active.id as string)

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      const oldIndex = value.indexOf(active.id as string)
      const newIndex = value.indexOf(over.id as string)
      const newOrder = arrayMove(value, oldIndex, newIndex)
      onChange(newOrder)
      onDragEnd?.(newOrder)
    }
    setActiveId(null)
  }

  const openBlockingAlert = () => setShowBlockingAlert(true)

  const handleClearAll = () => {
    if (blockRemoveAll) return openBlockingAlert()
    const disabledItems = isChipDisabled ? value.filter(isChipDisabled) : []
    if (disabledItems.length !== value.length) onChange(disabledItems)
  }

  const executeSelectAll = () => {
    const filteredValues = filteredOptions.map(opt => opt.value)
    const newValues = [...new Set([...value, ...filteredValues])]
    if (maxSelections && newValues.length > maxSelections) {
      const remainingSlots = maxSelections - value.length
      const toAdd = filteredValues.filter(v => !value.includes(v)).slice(0, remainingSlots)
      onChange([...value, ...toAdd])
    } else {
      onChange(newValues)
    }
  }

  const executeDeselectAll = () => {
    const filteredValues = filteredOptions.map(opt => opt.value)
    onChange(value.filter(v => !filteredValues.includes(v)))
  }

  const handleSelectAll = () => {
    if (showSelectAllControls && !skipConfirmation) {
      setConfirmAction('selectAll')
      setShowConfirmDialog(true)
    } else {
      executeSelectAll()
    }
  }

  const handleDeselectAll = () => {
    if (showSelectAllControls && !skipConfirmation) {
      setConfirmAction('selectAll')
      setShowConfirmDialog(true)
    } else {
      executeDeselectAll()
    }
  }

  const areAllFilteredSelected = filteredOptions.length > 0 && 
    filteredOptions.every(opt => value.includes(opt.value))

  const executeRemoveAll = () => {
    if (blockRemoveAll) return openBlockingAlert()
    const disabledItems = isChipDisabled ? value.filter(isChipDisabled) : []
    if (disabledItems.length !== value.length) {
      onChange(disabledItems)
      onRemoveAll?.(disabledItems)
    }
  }

  const handleRemoveAll = () => {
    if (blockRemoveAll) return openBlockingAlert()
    if (showSelectAllControls && !skipConfirmation) {
      setConfirmAction('removeAll')
      setShowConfirmDialog(true)
    } else {
      executeRemoveAll()
    }
  }

  const handleConfirm = () => {
    if (confirmAction === 'selectAll') {
      if (areAllFilteredSelected) {
        executeDeselectAll()
      } else {
        executeSelectAll()
      }
    } else if (confirmAction === 'removeAll') {
      executeRemoveAll()
    }
    setShowConfirmDialog(false)
    setConfirmAction(null)
  }

  const handleCancel = () => {
    setShowConfirmDialog(false)
    setConfirmAction(null)
  }

  const content = (
    <div className={`space-y-4 ${className}`}>
        {label && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-ocean-600">{label}</label>
            <p className="text-xs text-gray-500">
              Choose which items to select. You can search and filter selections.
            </p>
          </div>
        )}

        <div className="relative" style={{ position: 'relative' }}>
          <div
            ref={buttonRef}
            onClick={handleToggleDropdown}
            className="w-full h-10 px-3 text-base border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-ocean-500/20 focus:border-ocean-500 hover:border-gray-400 flex items-center justify-between cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleToggleDropdown()
              }
            }}
          >
            <span className="truncate text-gray-500">
              {value.length > 0 ? `${value.length} selected` : placeholder}
            </span>
            <div className="flex items-center gap-1 ml-2">
              {value.length > 0 && (
                <div
                  onClick={(e) => {
                    e.stopPropagation()
                    handleClearAll()
                  }}
                  className="p-0.5 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 cursor-pointer"
                  aria-label="Clear all selections"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleClearAll()
                    }
                  }}
                >
                  <X className="h-3 w-3" />
                </div>
              )}
              <ChevronDown 
                className={`h-4 w-4 transition-transform duration-200 text-gray-400 ${
                  isOpen ? 'rotate-180' : ''
                }`} 
              />
            </div>
          </div>

        {isOpen && createPortal(
          <div
            ref={dropdownRef}
            className={`fixed z-[9999] bg-white border border-gray-300 rounded-md shadow-lg overflow-y-auto min-w-[300px]`}
            style={{
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: Math.max(dropdownPosition.width, 300),
              maxHeight: dropdownPosition.maxHeight,
              minWidth: '300px',
              zIndex: 9999
            }}
            onClick={(e) => e.stopPropagation()}
            data-testid="power-multiselect-dropdown"
          >
              <div className="p-2 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  {showSelectAllControls && (
                    <div className="flex-shrink-0" title={areAllFilteredSelected ? "Deselect all" : "Select all"}>
                      <input
                        type="checkbox"
                        checked={areAllFilteredSelected}
                        onChange={(e) => {
                          e.stopPropagation()
                          if (areAllFilteredSelected) {
                            handleDeselectAll()
                          } else {
                            handleSelectAll()
                          }
                        }}
                        className="h-4 w-4 text-ocean-600 border-gray-300 rounded focus:ring-ocean-500 focus:ring-1 cursor-pointer"
                      />
                    </div>
                  )}
                  
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search options..."
                    className="flex-1 h-8 px-3 text-sm border border-gray-300 rounded focus:border-ocean-500 focus:outline-none focus:ring-1 focus:ring-ocean-500"
                    autoFocus
                  />
                </div>
              </div>

              <div className="py-1">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option) => {
                    const isSelected = value.includes(option.value)
                    return (
                      <div
                        key={option.value}
                        onClick={() => handleSelectOption(option.value)}
                        className={`w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-3 cursor-pointer ${
                          isSelected ? 'bg-ocean-50 text-ocean-700' : 'text-gray-700'
                        }`}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            handleSelectOption(option.value)
                          }
                        }}
                      >
                        <div className="flex-shrink-0">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {}}
                            className="h-4 w-4 text-ocean-600 border-gray-300 rounded focus:ring-ocean-500 focus:ring-1"
                            readOnly
                          />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{option.label}</div>
                          {option.description && (
                            <div className="text-xs text-gray-500 truncate">{option.description}</div>
                          )}
                        </div>
                        {onEditOption && (
                            <button
                            onClick={(e) => { e.stopPropagation(); closeDropdown(); onEditOption(option.value) }}
                            className="ml-auto p-1 text-ocean-600 hover:text-ocean-800"
                            title="Edit"
                            aria-label={`Edit ${option.label}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    )
                  })
                ) : (
                  <div className="p-3 text-center text-sm text-gray-500">
                    {searchTerm ? 'No options match your search' : 'No options available'}
                  </div>
                )}
              </div>
            </div>,
            document.body
          )}
        </div>

        {showChips && value.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                {chipLabel} ({value.length})
              </div>
              {showSelectAllControls && (
                <button
                  onClick={handleRemoveAll}
                  className="text-xs px-2 py-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded border border-red-300 hover:border-red-400 transition-colors"
                  title="Remove all selected items"
                >
                  Remove All
                </button>
              )}
            </div>
            {sortable ? (
              <SortableContext items={value} strategy={verticalListSortingStrategy}>
                <div className="flex flex-wrap items-center gap-2">
                  {value.map((itemValue) => {
                    const displayLabel = getDisplayLabel(itemValue)
                    const displayBadge = getDisplayBadge(itemValue)
                    const isDisabled = isChipDisabled ? isChipDisabled(itemValue) : false
                    
                    return (
                      <SortableChip
                        key={itemValue}
                        id={itemValue}
                        label={displayLabel}
                        badge={displayBadge}
                        onRemove={() => handleRemoveChip(itemValue)}
                        onEdit={onEditChip ? () => onEditChip(itemValue) : undefined}
                        disabled={isDisabled}
                      />
                    )
                  })}
                </div>
              </SortableContext>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {value.map((itemValue) => {
                  const displayLabel = getDisplayLabel(itemValue)
                  const displayBadge = getDisplayBadge(itemValue)
                  const isDisabled = isChipDisabled ? isChipDisabled(itemValue) : false
                  
                  return (
                    <Chip
                      key={itemValue}
                      id={itemValue}
                      label={displayLabel}
                      badge={displayBadge}
                      onRemove={() => handleRemoveChip(itemValue)}
                      onEdit={onEditChip ? () => onEditChip(itemValue) : undefined}
                      disabled={isDisabled}
                    />
                  )
                })}
              </div>
            )}
          </div>
        )}

        {sortable && (
          <DragOverlay>
            {activeId ? (
              <SortableChip
                id={activeId}
                label={getDisplayLabel(activeId)}
                badge={getDisplayBadge(activeId)}
                onRemove={() => {}}
                disabled={isChipDisabled ? isChipDisabled(activeId) : false}
              />
            ) : null}
          </DragOverlay>
        )}

        {showSelectAllControls && (
          <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
            <DialogPortal>
              <DialogOverlay className="z-[10000]" />
              <DialogPrimitive.Content
                className="fixed left-[50%] top-[50%] z-[10000] grid w-full max-w-[425px] translate-x-[-50%] translate-y-[-50%] gap-4 border border-gray-200 bg-white p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg"
              >
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    Confirm Action
                  </DialogTitle>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-gray-600">
                    {confirmAction === 'selectAll' 
                      ? areAllFilteredSelected
                        ? `Are you sure you want to deselect ${filteredOptions.length === options.length ? 'all' : 'all filtered'} items?`
                        : `Are you sure you want to select ${filteredOptions.length === options.length ? 'all' : 'all filtered'} items?`
                      : `Are you sure you want to remove all ${value.length} selected item${value.length !== 1 ? 's' : ''}? This action cannot be undone.`
                    }
                  </p>
                </div>
                <DialogFooter className="flex gap-2 sm:gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    onClick={handleConfirm}
                    className="flex-1 bg-ocean-600 hover:bg-ocean-700"
                  >
                    Continue
                  </Button>
                </DialogFooter>
                <DialogPrimitive.Close asChild>
                  <button
                    className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-gray-100"
                    aria-label="Close dialog"
                    onClick={handleCancel}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </DialogPrimitive.Close>
              </DialogPrimitive.Content>
            </DialogPortal>
          </Dialog>
        )}

        <Dialog open={showBlockingAlert} onOpenChange={setShowBlockingAlert}>
          <DialogPortal>
            <DialogOverlay className="z-[10000]" />
            <DialogPrimitive.Content
              className="fixed left-[50%] top-[50%] z-[10000] grid w-full max-w-[425px] translate-x-[-50%] translate-y-[-50%] gap-4 border border-gray-200 bg-white p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg"
            >
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Action not allowed
                </DialogTitle>
              </DialogHeader>
              <div className="py-2">
                <p className="text-sm text-gray-600">All the items in a mandatory section cannot be removed</p>
              </div>
              <DialogFooter className="flex gap-2 sm:gap-2">
                <Button
                  type="button"
                  onClick={() => setShowBlockingAlert(false)}
                  className="flex-1 bg-ocean-600 hover:bg-ocean-700"
                >
                  OK
                </Button>
              </DialogFooter>
              <DialogPrimitive.Close asChild>
                <button
                  className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-gray-100"
                  aria-label="Close dialog"
                  onClick={() => setShowBlockingAlert(false)}
                >
                  <X className="h-4 w-4" />
                </button>
              </DialogPrimitive.Close>
            </DialogPrimitive.Content>
          </DialogPortal>
        </Dialog>
      </div>
  )

  if (sortable) {
    return (
      <DndContext
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {content}
      </DndContext>
    )
  }

  return content
}

export default PowerRateCardMultiselect