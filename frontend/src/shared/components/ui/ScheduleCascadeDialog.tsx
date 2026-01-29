import React, { useState, useCallback } from 'react'
import { AlertTriangle, RefreshCw, CheckCircle, Link2, ArrowRight } from 'lucide-react'
import { Button } from './button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './dialog'
import { Checkbox } from './checkbox'
import { Label } from './label'

interface CascadeChange {
  scheduleId: string
  scheduleName: string
  scheduleType: 'asset' | 'product'
  changes: {
    field: string
    oldValue: string
    newValue: string
    affectedRows: number
  }[]
}

interface ScheduleCascadeDialogProps {
  isOpen: boolean
  onClose: () => void
  sourceScheduleName: string
  changedField: string
  changedValue: string
  cascadeChanges: CascadeChange[]
  onApplyChanges: (selectedScheduleIds: string[], createCopies: boolean) => void
  onCreateCopy: () => void
}

const ScheduleCascadeDialog: React.FC<ScheduleCascadeDialogProps> = ({
  isOpen,
  onClose,
  sourceScheduleName,
  changedField,
  changedValue,
  cascadeChanges,
  onApplyChanges,
  onCreateCopy
}) => {
  const [selectedSchedules, setSelectedSchedules] = useState<string[]>(
    cascadeChanges.map(change => change.scheduleId)
  )
  const [createCopies, setCreateCopies] = useState(false)
  const [applying, setApplying] = useState(false)

  const handleScheduleToggle = useCallback((scheduleId: string) => {
    setSelectedSchedules(prev => 
      prev.includes(scheduleId)
        ? prev.filter(id => id !== scheduleId)
        : [...prev, scheduleId]
    )
  }, [])

  const handleApplyChanges = useCallback(async () => {
    setApplying(true)
    try {
      await onApplyChanges(selectedSchedules, createCopies)
      onClose()
    } catch (error) {
      console.error('Failed to apply cascade changes:', error)
    } finally {
      setApplying(false)
    }
  }, [selectedSchedules, createCopies, onApplyChanges, onClose])

  const totalAffectedRows = cascadeChanges
    .filter(change => selectedSchedules.includes(change.scheduleId))
    .reduce((total, change) => total + change.changes.reduce((sum, c) => sum + c.affectedRows, 0), 0)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Link2 className="h-5 w-5 text-blue-600" />
            Update Linked Asset Schedules?
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto space-y-4">
          {/* Change summary */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-medium text-blue-900">Change Made</h4>
                <p className="text-sm text-blue-800 mt-1">
                  Updated <span className="font-medium">{changedField}</span> to{' '}
                  <span className="font-medium">{changedValue}</span> in{' '}
                  <span className="font-medium">{sourceScheduleName}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Cascade options */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-900">
              The following linked asset schedules can be updated:
            </h4>
            
            {cascadeChanges.map((change) => (
              <div
                key={change.scheduleId}
                className={`p-4 rounded-lg border transition-colors ${
                  selectedSchedules.includes(change.scheduleId)
                    ? 'bg-green-50 border-green-200'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Checkbox
                    id={`schedule-${change.scheduleId}`}
                    checked={selectedSchedules.includes(change.scheduleId)}
                    onCheckedChange={() => handleScheduleToggle(change.scheduleId)}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0">
                    <Label
                      htmlFor={`schedule-${change.scheduleId}`}
                      className="text-sm font-medium text-gray-900 cursor-pointer"
                    >
                      {change.scheduleName}
                    </Label>
                    <div className="text-xs text-gray-500 mt-1">
                      {change.scheduleType === 'asset' ? 'Asset Schedule' : 'Product Schedule'}
                    </div>
                    
                    {/* Show what will change */}
                    <div className="mt-2 space-y-1">
                      {change.changes.map((fieldChange, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs">
                          <span className="text-gray-600">{fieldChange.field}:</span>
                          <span className="text-gray-500 line-through">{fieldChange.oldValue}</span>
                          <ArrowRight className="h-3 w-3 text-gray-400" />
                          <span className="text-green-700 font-medium">{fieldChange.newValue}</span>
                          <span className="text-gray-500">
                            ({fieldChange.affectedRows} row{fieldChange.affectedRows !== 1 ? 's' : ''})
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Copy option */}
          <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
            <div className="flex items-start gap-3">
              <Checkbox
                id="create-copies"
                checked={createCopies}
                onCheckedChange={(checked) => setCreateCopies(checked === true)}
              />
              <div>
                <Label htmlFor="create-copies" className="text-sm font-medium text-amber-900 cursor-pointer">
                  Create copies instead of updating originals
                </Label>
                <p className="text-xs text-amber-800 mt-1">
                  This will create new versions of the selected schedules with your changes,
                  leaving the original schedules unchanged.
                </p>
              </div>
            </div>
          </div>

          {/* Impact summary */}
          {selectedSchedules.length > 0 && (
            <div className="p-4 bg-gray-50 rounded-lg border">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Impact Summary</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Schedules affected:</span>
                  <span className="ml-2 font-medium">{selectedSchedules.length}</span>
                </div>
                <div>
                  <span className="text-gray-600">Total rows updated:</span>
                  <span className="ml-2 font-medium">{totalAffectedRows}</span>
                </div>
              </div>
            </div>
          )}

          {/* Warning */}
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-medium text-red-900">Important</h4>
                <p className="text-sm text-red-800 mt-1">
                  {createCopies
                    ? 'New schedule copies will be created. Original schedules will remain unchanged.'
                    : 'This action cannot be undone. The selected schedules will be permanently updated.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <DialogFooter className="flex-shrink-0 border-t pt-4">
          <div className="flex items-center justify-between w-full">
            <Button variant="outline" onClick={onCreateCopy}>
              Create Copy Only
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                onClick={handleApplyChanges}
                disabled={selectedSchedules.length === 0 || applying}
                className={createCopies ? 'bg-amber-600 hover:bg-amber-700' : ''}
              >
                {applying ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    {createCopies ? 'Creating Copies...' : 'Updating...'}
                  </>
                ) : (
                  <>
                    {createCopies ? 'Create Copies' : 'Update Schedules'}
                    {selectedSchedules.length > 0 && (
                      <span className="ml-1">({selectedSchedules.length})</span>
                    )}
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ScheduleCascadeDialog