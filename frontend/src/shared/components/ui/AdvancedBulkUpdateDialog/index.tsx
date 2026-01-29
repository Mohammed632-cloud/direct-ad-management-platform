import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog'
import { Button } from '../button'
import { Badge } from '../badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../tabs'
import { Edit, Eye, Settings, Zap, Info } from 'lucide-react'
import { EnhancedFieldEditor } from './components/EnhancedFieldEditor'
import { EnhancedPreviewTab } from './components/EnhancedPreviewTab'
import { AVAILABLE_FIELDS } from './config/availableFields'
import type { ScheduleBulkUpdateDialogProps, FieldUpdate } from './types'

export const ScheduleBulkUpdateDialog: React.FC<ScheduleBulkUpdateDialogProps> = ({
  isOpen,
  onClose,
  selectedItems,
  onSuccess,
  onBulkUpdate,
  title,
  description,
  fields
}) => {
  const [activeTab, setActiveTab] = useState('fields')
  const [isExecuting, setIsExecuting] = useState(false)
  
  // Use provided fields or fall back to AVAILABLE_FIELDS
  const fieldDefinitions = fields || AVAILABLE_FIELDS
  
  const [fieldUpdates, setFieldUpdates] = useState<FieldUpdate[]>(() => 
    fieldDefinitions.map(field => ({
      field: field.key,
      value: '',
      enabled: false,
      operation: 'set' as const
    }))
  )

  // Reset field updates when fields prop changes or dialog opens
  React.useEffect(() => {
    if (isOpen) {
      setFieldUpdates(fieldDefinitions.map(field => ({
        field: field.key,
        value: '',
        enabled: false,
        operation: 'set' as const
      })))
    }
  }, [fields, isOpen, fieldDefinitions])

  const handleFieldUpdate = (fieldKey: string, updates: Partial<FieldUpdate>) => {
    setFieldUpdates(prev => prev.map(field => 
      field.field === fieldKey ? { ...field, ...updates } : field
    ))
  }

  const handleExecute = async () => {
    setIsExecuting(true)
    try {
      const enabledUpdates = fieldUpdates.filter(update => update.enabled)
      if (onBulkUpdate) {
        await onBulkUpdate(enabledUpdates)
      }
      onSuccess?.({ success: true, updatedCount: selectedItems.length })
      onClose()
    } catch (error) {
      console.error('Bulk update failed:', error)
      onSuccess?.({ success: false, error })
    } finally {
      setIsExecuting(false)
    }
  }

  const enabledUpdatesCount = fieldUpdates.filter(update => update.enabled).length

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-blue-600" />
            {title || 'Advanced Bulk Update'}
            <Badge variant="secondary" className="ml-2">
              {selectedItems.length} items
            </Badge>
            {enabledUpdatesCount > 0 && (
              <Badge variant="outline" className="bg-blue-50 text-blue-700">
                {enabledUpdatesCount} fields
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="fields" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Configure Fields
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Preview Changes
            </TabsTrigger>
            <TabsTrigger value="advanced" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Advanced Options
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fields" className="max-h-[60vh] overflow-y-auto">
            <div className="mb-3 rounded-md border border-blue-200 bg-blue-50 text-blue-800 px-3 py-2 text-sm flex items-start gap-2">
              <Info className="h-4 w-4 mt-0.5" />
              <div>
                <p>
                  Select a field card, choose an operation, and enter values. Only enabled cards
                  will be applied to the {selectedItems.length} selected item{selectedItems.length === 1 ? '' : 's'}.
                  Use Preview to verify changes before applying.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {fieldDefinitions.map((fieldDef) => {
                const fieldUpdate = fieldUpdates.find(f => f.field === fieldDef.key)
                if (!fieldUpdate) return null

                return (
                  <EnhancedFieldEditor
                    key={fieldDef.key}
                    field={fieldUpdate}
                    fieldDefinition={fieldDef}
                    onUpdate={(updates) => handleFieldUpdate(fieldDef.key, updates)}
                    selectedItems={selectedItems}
                  />
                )
              })}
            </div>
            
            {enabledUpdatesCount > 0 && (
              <div className="flex justify-center pt-4 border-t mt-2">
                <Button onClick={() => setActiveTab('preview')} size="lg">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview {enabledUpdatesCount} Field Updates
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="preview" className="max-h-[60vh] overflow-y-auto">
            <EnhancedPreviewTab
              selectedItems={selectedItems}
              fieldUpdates={fieldUpdates}
              onExecute={handleExecute}
              isExecuting={isExecuting}
            />
          </TabsContent>

          <TabsContent value="advanced" className="space-y-4">
            <div className="text-center py-8 text-gray-500">
              <Settings className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>Advanced options coming soon...</p>
              <p className="text-sm">Templates, batch operations, and automation rules</p>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-between items-center pt-4 border-t">
          <div className="text-sm text-gray-600">
            {enabledUpdatesCount > 0 ? (
              `${enabledUpdatesCount} field${enabledUpdatesCount === 1 ? '' : 's'} configured for ${selectedItems.length} items`
            ) : (
              'Select fields to update above'
            )}
          </div>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export const AdvancedBulkUpdateDialog = ScheduleBulkUpdateDialog

// Export types for backward compatibility
export type { ScheduleBulkUpdateDialogProps, FieldUpdate, AdvancedBulkUpdateState } from './types'