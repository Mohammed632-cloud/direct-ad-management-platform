import { logger } from '../../../../utils/logger'

import React, { useState } from 'react'
import { Button } from '../../button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../dialog'
import { ProductBulkUpdateDialog } from '../../ProductBulkUpdateDialog'
import { ScheduleBulkUpdateDialog } from '../../AdvancedBulkUpdateDialog'
import { PRINT_SCHEDULE_FIELDS } from '../../AdvancedBulkUpdateDialog/config/printScheduleFields'
import { Product } from '../../../../types/product'
// import { BulkSnoozeDialog } from '@/features/call-center/components/dialogs/BulkSnoozeDialog'

import { 
  Trash2, 
  Download, 
  Edit, 
  AlertTriangle,
  X,
  FileText,
  Printer,
  Settings,
  RotateCcw,
  Users,
  Clock,
  Pause
} from 'lucide-react'

export interface BulkAction {
  id: string
  label: string
  icon: React.ReactNode
  variant?: 'default' | 'destructive' | 'outline' | 'secondary'
  requiresConfirmation?: boolean
  confirmationMessage?: string
  requiresInput?: boolean
  inputType?: 'text' | 'select' | 'date'
  inputOptions?: { value: string; label: string }[]
  inputPlaceholder?: string
}

interface BulkActionsToolbarProps<T> {
  selectedCount: number
  totalCount: number
  selectedData: T[]
  onAction: (actionId: string, data: T[], inputValue?: string) => void
  onClearSelection: () => void
  customActions?: BulkAction[]
  className?: string
  context?: 'products' | 'schedules' | 'dnc' | 'call-center' // Add context to determine which dialog to use
  fullDataset?: T[] // Full dataset for select all operations
  selectionPersistence?: any // Selection persistence hook for full dataset operations
}

const BulkActionsToolbar = <T extends Record<string, unknown>>({
  selectedCount,
  totalCount,
  selectedData,
  onAction,
  onClearSelection,
  customActions = [],
  context = 'products', // Default to products
  className = '',
  fullDataset,
  selectionPersistence
}: BulkActionsToolbarProps<T>) => {
  const [confirmAction, setConfirmAction] = useState<BulkAction | null>(null)
  const [inputAction, setInputAction] = useState<BulkAction | null>(null)
  const [inputValue, setInputValue] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showAdvancedUpdate, setShowAdvancedUpdate] = useState(false)
  const [showLargeSelectionWarning, setShowLargeSelectionWarning] = useState(false)
  const [showSnoozeDialog, setShowSnoozeDialog] = useState(false)
  // Check for large selection and show warning
  React.useEffect(() => {
    setShowLargeSelectionWarning(selectedCount > 1000)
  }, [selectedCount])

  // Default bulk actions - context-aware
  const defaultActions: BulkAction[] = React.useMemo(() => {
    const deleteAction = {
      id: 'delete',
      label: 'Delete',
      icon: <Trash2 className="h-4 w-4" />,
      variant: 'destructive' as const,
      requiresConfirmation: true,
      confirmationMessage: `Are you sure you want to delete ${selectedCount} item${selectedCount > 1 ? 's' : ''}? This action cannot be undone.`
    }

    const batchUpdateAction = {
      id: 'batch-update',
      label: 'Batch Update',
      icon: <Settings className="h-4 w-4" />,
      variant: 'default' as const
    }

    const snoozeAction = {
      id: 'snooze',
      label: 'Snooze',
      icon: <Clock className="h-4 w-4" />,
      variant: 'default' as const
    }

    // For call center, show batch update, snooze, delete, print (removed pause)
    if (context === 'call-center') {
      return [
        batchUpdateAction,
        snoozeAction,
        deleteAction,
        {
          id: 'print',
          label: 'Print',
          icon: <Printer className="h-4 w-4" />,
          variant: 'default' as const
        }
      ]
    }

    // For schedules, show batch update and delete
    if (context === 'schedules') {
      return [batchUpdateAction, deleteAction]
    }

    // For DNC, show print and remove from list
    if (context === 'dnc') {
      return [
        {
          id: 'remove-from-dnc',
          label: 'Remove from List',
          icon: <X className="h-4 w-4" />,
          variant: 'default' as const,
          requiresConfirmation: true,
          confirmationMessage: `Are you sure you want to remove ${selectedCount} contact${selectedCount > 1 ? 's' : ''} from the DNC list? They will become callable again.`
        },
        {
          id: 'print',
          label: 'Print',
          icon: <Printer className="h-4 w-4" />,
          variant: 'default' as const
        }
      ]
    }

    // For products, show all actions
    return [
      batchUpdateAction,
      {
        id: 'print',
        label: 'Print',
        icon: <Printer className="h-4 w-4" />,
        variant: 'default' as const
      },
      deleteAction
    ]
  }, [context, selectedCount])

  // Combine default and custom actions
  const allActions = [...defaultActions, ...customActions]

  // Handle action click
  const handleActionClick = (action: BulkAction) => {
    // Special handling for batch update
    if (action.id === 'batch-update') {
      setShowAdvancedUpdate(true)
      return
    }

    // Special handling for snooze
    if (action.id === 'snooze') {
      setShowSnoozeDialog(true)
      return
    }

    if (action.requiresInput) {
      setInputAction(action)
      setInputValue('')
    } else if (action.requiresConfirmation) {
      setConfirmAction(action)
    } else {
      executeAction(action)
    }
  }

  // Execute action
  const executeAction = async (action: BulkAction, inputVal?: string) => {
    setIsProcessing(true)
    try {
      await onAction(action.id, selectedData, inputVal)
    } finally {
      setIsProcessing(false)
      setConfirmAction(null)
      setInputAction(null)
      setInputValue('')
    }
  }

  // Get action button variant
  const getButtonVariant = (variant?: string) => {
    switch (variant) {
      case 'destructive': return 'destructive'
      case 'outline': return 'outline'
      case 'secondary': return 'secondary'
      default: return 'default'
    }
  }

  if (selectedCount === 0) {
    return null
  }

  return (
    <>
      {/* Large Selection Warning */}
      {showLargeSelectionWarning && (
        <div className="bg-orange-50 border-b border-orange-200 px-4 py-2">
          <div className="flex items-center gap-2 text-orange-800">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-sm">
              <strong>Large Selection:</strong> {selectedCount.toLocaleString()} items selected. 
              Operations will be processed in chunks for optimal performance.
            </span>
          </div>
        </div>
      )}

      {/* Bulk actions toolbar positioned above table */}
      <div className={`bg-white border-b border-gray-200 px-4 py-3 ${className}`}>
        <div className="flex items-center justify-between">
          {/* Left side - Selection info and actions */}
          <div className="flex items-center gap-3">
            {/* Selection count */}
            <span className="text-sm text-gray-600">
              {selectedCount.toLocaleString()} of {totalCount.toLocaleString()} selected
              {showLargeSelectionWarning && (
                <span className="text-orange-600 ml-2">• Large dataset</span>
              )}
            </span>

            {/* Action buttons with context-aware rendering */}
            <div className="flex items-center gap-2">
              {/* Render all available actions dynamically */}
              {allActions.map((action) => {
                // Determine button styling based on action type
                let buttonClass = ''
                switch (action.id) {
                  case 'export':
                    buttonClass = 'bg-emerald-100 hover:bg-emerald-200 text-emerald-700 border border-emerald-200'
                    break
                  case 'batch-update':
                    buttonClass = 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700 border border-indigo-200'
                    break
                  case 'snooze':
                    buttonClass = 'bg-blue-100 hover:bg-blue-200 text-blue-700 border border-blue-200'
                    break
                  case 'pause':
                    buttonClass = 'bg-orange-100 hover:bg-orange-200 text-orange-700 border border-orange-200'
                    break
                  case 'print':
                    buttonClass = 'bg-orange-100 hover:bg-orange-200 text-orange-700 border border-orange-200'
                    break
                  case 'delete':
                    buttonClass = 'bg-red-100 hover:bg-red-200 text-red-700 border border-red-200'
                    break
                  default:
                    buttonClass = action.variant === 'destructive' 
                      ? 'bg-red-100 hover:bg-red-200 text-red-700 border border-red-200'
                      : 'bg-blue-100 hover:bg-blue-200 text-blue-700 border border-blue-200'
                }

                return (
                  <Button
                    key={action.id}
                    size="sm"
                    onClick={() => handleActionClick(action)}
                    disabled={isProcessing}
                    className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium ${buttonClass}`}
                  >
                    {action.icon}
                    {action.label}
                  </Button>
                )
              })}

              {/* Select All Button - Only show if we have a full dataset and selection persistence */}
              {fullDataset && selectionPersistence && fullDataset.length > totalCount && selectionPersistence.totalSelectionStats && (
                <Button
                  size="sm"
                  onClick={() => {
                    if (selectionPersistence.totalSelectionStats.isAllSelected) {
                      onClearSelection()
                    } else {
                      selectionPersistence.selectAllPages()
                    }
                  }}
                  disabled={isProcessing}
                  className="bg-purple-100 hover:bg-purple-200 text-purple-700 border border-purple-200 flex items-center gap-2 px-3 py-1.5 text-sm font-medium"
                >
                  <Users className="h-4 w-4" />
                  {selectionPersistence.totalSelectionStats.isAllSelected ? 'Deselect All' : `Select All (${fullDataset.length})`}
                </Button>
              )}

            </div>
          </div>

          {/* Right side - Clear selection */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            disabled={isProcessing}
            className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Confirmation dialog */}
      {confirmAction && (
        <Dialog open={!!confirmAction} onOpenChange={() => setConfirmAction(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                Confirm Action
              </DialogTitle>
            </DialogHeader>
            
            <div className="py-4">
              <p className="text-gray-700">
                {confirmAction.confirmationMessage || `Are you sure you want to ${confirmAction.label.toLowerCase()} the selected items?`}
              </p>
              
              {confirmAction.variant === 'destructive' && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-800">
                    <strong>Warning:</strong> This action cannot be undone.
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setConfirmAction(null)}
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button
                variant={getButtonVariant(confirmAction.variant)}
                onClick={() => executeAction(confirmAction)}
                disabled={isProcessing}
                className="flex items-center gap-2"
              >
                {isProcessing ? (
                  <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  confirmAction.icon
                )}
                {isProcessing ? 'Processing...' : confirmAction.label}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Input dialog */}
      {inputAction && (
        <Dialog open={!!inputAction} onOpenChange={() => setInputAction(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {inputAction.icon}
                {inputAction.label}
              </DialogTitle>
            </DialogHeader>
            
            <div className="py-4">
              <p className="text-gray-700 mb-4">
                {inputAction.label} for {selectedCount} selected item{selectedCount > 1 ? 's' : ''}
              </p>
              
              {inputAction.inputType === 'select' ? (
                <Select value={inputValue} onValueChange={setInputValue}>
                  <SelectTrigger>
                    <SelectValue placeholder={inputAction.inputPlaceholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {inputAction.inputOptions?.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <input
                  type={inputAction.inputType || 'text'}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={inputAction.inputPlaceholder}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500"
                />
              )}
            </div>

            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setInputAction(null)}
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button
                onClick={() => executeAction(inputAction, inputValue)}
                disabled={isProcessing || !inputValue}
                className="flex items-center gap-2"
              >
                {isProcessing ? (
                  <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  inputAction.icon
                )}
                {isProcessing ? 'Processing...' : inputAction.label}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Batch Update Dialog - Context-aware */}
      {showAdvancedUpdate && (context === 'products' || context === 'call-center') && (
        <ProductBulkUpdateDialog
          isOpen={showAdvancedUpdate}
          onClose={() => setShowAdvancedUpdate(false)}
          selectedItems={selectedData as unknown as Product[]}
          onSuccess={(result) => {
            logger.log('Batch update completed:', result)
            onAction('batch-update-completed', selectedData, String(result))
          }}
        />
      )}
      
      {showAdvancedUpdate && context === 'schedules' && (
        <ScheduleBulkUpdateDialog
          isOpen={showAdvancedUpdate}
          onClose={() => setShowAdvancedUpdate(false)}
          selectedItems={selectedData}
          fields={PRINT_SCHEDULE_FIELDS}
          title="Batch Update Print Schedule Items"
          description="Update multiple schedule items at once"
          onBulkUpdate={async (updates) => {
            logger.log('🔄 Bulk update requested with updates:', updates)
            // Execute the bulk update through the parent action handler
            await onAction('batch-update', selectedData, JSON.stringify(updates))
          }}
          onSuccess={(result) => {
            logger.log('Schedule batch update completed:', result)
            onAction('batch-update-completed', selectedData, String(result))
          }}
        />
      )}

      {/* Snooze Dialog - For call-center context */}
      {/* {showSnoozeDialog && context === 'call-center' && (
        <BulkSnoozeDialog
          isOpen={showSnoozeDialog}
          onClose={() => setShowSnoozeDialog(false)}
        />
      )} */}

    </>
  )
}

export { BulkActionsToolbar }
export default BulkActionsToolbar