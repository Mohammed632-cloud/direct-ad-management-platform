import React, { useState, useCallback } from 'react'
import { Link2, Unlink, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react'
import { Button } from './button'
import { Tooltip } from './tooltip'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './dialog'
import { Label } from './label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'

interface LinkedSchedule {
  id: string
  name: string
  type: 'asset' | 'product'
  lastModified: string
  status: 'active' | 'draft' | 'synced' | 'out-of-sync'
}

interface AssetScheduleLinkerProps {
  productScheduleId: string
  productScheduleName: string
  linkedSchedules: LinkedSchedule[]
  availableAssetSchedules: LinkedSchedule[]
  onLinkSchedule: (assetScheduleId: string) => void
  onUnlinkSchedule: (assetScheduleId: string) => void
  onSyncSchedules: (scheduleIds: string[]) => void
  className?: string
}

const AssetScheduleLinker: React.FC<AssetScheduleLinkerProps> = ({
  productScheduleId,
  productScheduleName,
  linkedSchedules,
  availableAssetSchedules,
  onLinkSchedule,
  onUnlinkSchedule,
  onSyncSchedules,
  className = ''
}) => {
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [showSyncDialog, setShowSyncDialog] = useState(false)
  const [selectedAssetSchedule, setSelectedAssetSchedule] = useState('')
  const [syncing, setSyncing] = useState(false)

  const handleLinkSchedule = useCallback(async () => {
    if (!selectedAssetSchedule) return
    
    try {
      await onLinkSchedule(selectedAssetSchedule)
      setShowLinkDialog(false)
      setSelectedAssetSchedule('')
    } catch (error) {
      console.error('Failed to link schedule:', error)
    }
  }, [selectedAssetSchedule, onLinkSchedule])

  const handleSyncSchedules = useCallback(async () => {
    setSyncing(true)
    try {
      const scheduleIds = linkedSchedules.map(s => s.id)
      await onSyncSchedules(scheduleIds)
      setShowSyncDialog(false)
    } catch (error) {
      console.error('Failed to sync schedules:', error)
    } finally {
      setSyncing(false)
    }
  }, [linkedSchedules, onSyncSchedules])

  const outOfSyncCount = linkedSchedules.filter(s => s.status === 'out-of-sync').length
  const hasLinkedSchedules = linkedSchedules.length > 0

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header with link status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-medium text-gray-900">Asset Schedule Links</h3>
          {hasLinkedSchedules && (
            <Tooltip content={`${linkedSchedules.length} asset schedule${linkedSchedules.length > 1 ? 's' : ''} linked to this product schedule`}>
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-300">
                <Link2 className="h-3 w-3" />
                <span>{linkedSchedules.length} linked</span>
              </div>
            </Tooltip>
          )}
          {outOfSyncCount > 0 && (
            <Tooltip content={`${outOfSyncCount} linked schedule${outOfSyncCount > 1 ? 's are' : ' is'} out of sync`}>
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-300">
                <AlertTriangle className="h-3 w-3" />
                <span>{outOfSyncCount} out of sync</span>
              </div>
            </Tooltip>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {outOfSyncCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSyncDialog(true)}
              className="h-8 px-3 text-xs"
            >
              <RefreshCw className="h-3 w-3 mr-1" />
              Sync All
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowLinkDialog(true)}
            className="h-8 px-3 text-xs"
          >
            <Link2 className="h-3 w-3 mr-1" />
            Link Asset Schedule
          </Button>
        </div>
      </div>

      {/* Linked schedules list */}
      {hasLinkedSchedules && (
        <div className="space-y-2">
          {linkedSchedules.map((schedule) => (
            <div
              key={schedule.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">{schedule.customerName}</span>
                </div>
                
                {/* Status indicator */}
                <div className="flex items-center gap-1">
                  {schedule.status === 'synced' && (
                    <Tooltip content="Schedule is synchronized">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </Tooltip>
                  )}
                  {schedule.status === 'out-of-sync' && (
                    <Tooltip content="Schedule needs synchronization">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                    </Tooltip>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  Modified {new Date(schedule.lastModified).toLocaleDateString()}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onUnlinkSchedule(schedule.id)}
                  className="h-8 w-8 p-0 text-gray-400 hover:text-red-600"
                >
                  <Unlink className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!hasLinkedSchedules && (
        <div className="text-center py-6 text-gray-500">
          <Link2 className="h-8 w-8 mx-auto mb-2 text-gray-300" />
          <p className="text-sm">No asset schedules linked</p>
          <p className="text-xs text-gray-400 mt-1">
            Link asset schedules to automatically sync changes
          </p>
        </div>
      )}

      {/* Link Schedule Dialog */}
      <Dialog open={showLinkDialog} onOpenChange={setShowLinkDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Link Asset Schedule</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Product Schedule</Label>
              <div className="mt-1 p-2 bg-gray-50 rounded border text-sm text-gray-900">
                {productScheduleName}
              </div>
            </div>
            
            <div className="space-y-1">
              <Label htmlFor="asset-schedule">Asset Schedule</Label>
              <Select value={selectedAssetSchedule} onValueChange={setSelectedAssetSchedule}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an asset schedule to link" />
                </SelectTrigger>
                <SelectContent>
                  {availableAssetSchedules
                    .filter(schedule => !linkedSchedules.some(linked => linked.id === schedule.id))
                    .map((schedule) => (
                      <SelectItem key={schedule.id} value={schedule.id}>
                        <div className="flex items-center justify-between w-full">
                          <span>{schedule.customerName}</span>
                          <span className="text-xs text-gray-500 ml-2">
                            {schedule.type}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-blue-800">
                  <p className="font-medium">Linking will:</p>
                  <ul className="mt-1 space-y-1 list-disc list-inside">
                    <li>Sync changes from product schedule to asset schedule</li>
                    <li>Show visual indicators when schedules are out of sync</li>
                    <li>Allow bulk updates across linked schedules</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLinkDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleLinkSchedule}
              disabled={!selectedAssetSchedule}
            >
              Link Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Sync Confirmation Dialog */}
      <Dialog open={showSyncDialog} onOpenChange={setShowSyncDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Sync Linked Schedules</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              This will update all linked asset schedules with changes from the product schedule:
            </p>
            
            <div className="space-y-2">
              <div className="p-2 bg-gray-50 rounded border">
                <div className="text-sm font-medium text-gray-900">Source:</div>
                <div className="text-sm text-gray-600">{productScheduleName}</div>
              </div>
              
              <div className="text-sm font-medium text-gray-900">Will update:</div>
              {linkedSchedules
                .filter(s => s.status === 'out-of-sync')
                .map((schedule) => (
                  <div key={schedule.id} className="p-2 bg-amber-50 rounded border border-amber-200">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-3 w-3 text-amber-600" />
                      <span className="text-sm text-gray-900">{schedule.customerName}</span>
                    </div>
                  </div>
                ))}
            </div>
            
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-amber-800">
                  <p className="font-medium">Warning:</p>
                  <p>This action cannot be undone. Asset schedule changes will be overwritten.</p>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSyncDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSyncSchedules}
              disabled={syncing}
              className="bg-amber-600 hover:bg-amber-700"
            >
              {syncing ? (
                <>
                  <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                  Syncing...
                </>
              ) : (
                'Sync Schedules'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default AssetScheduleLinker