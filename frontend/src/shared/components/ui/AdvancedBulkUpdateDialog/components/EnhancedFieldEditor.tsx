import React, { useState, useEffect } from 'react'
import { Input } from '../../input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../select'
import { Button } from '../../button'
import { Label } from '../../label'
import { Card, CardContent, CardHeader, CardTitle } from '../../card'
import { 
  Calendar, 
  ChevronDown, 
  ChevronRight
} from 'lucide-react'
import type { FieldUpdate, FieldDefinition } from '../types'

interface EnhancedFieldEditorProps {
  field: FieldUpdate
  fieldDefinition: FieldDefinition
  onUpdate: (updates: Partial<FieldUpdate>) => void
  selectedItems: Record<string, unknown>[]
  previewData?: Record<string, unknown>[]
}

export const EnhancedFieldEditor: React.FC<EnhancedFieldEditorProps> = ({
  field,
  fieldDefinition,
  onUpdate,
  selectedItems,
  previewData = []
}) => {
  const [isExpanded, setIsExpanded] = useState(field.enabled)
  
  const isInteractive = (el: HTMLElement | null): boolean => {
    if (!el) return false
    const interactiveSelector = 'input, select, textarea, button, [role="combobox"], [role="button"], [data-interactive]'
    return !!el.closest(interactiveSelector)
  }
  
  // Palette helper to match Product Type selector aesthetics
  const getPalette = (key: string) => {
    const k = (key || '').toLowerCase()
    // Billing Date → indigo like Subscription card
    if (k.includes('bill')) {
      return {
        cardColor: 'border-2 border-indigo-200 hover:border-indigo-300 hover:bg-indigo-50',
        iconColor: 'text-indigo-500'
      }
    }
    // Product Date → blue like Digital card
    return {
      cardColor: 'border-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50',
      iconColor: 'text-blue-500'
    }
  }
  const palette = getPalette(fieldDefinition.key)
  
  // Ensure unit is set for add/subtract operations
  useEffect(() => {
    if ((field.operation === 'add' || field.operation === 'subtract') && !field.unit) {
      onUpdate({ unit: 'days' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [field.operation, field.unit])

  const handleOperationChange = (operation: string) => {
    const updates: Partial<FieldUpdate> = {
      operation: operation as any,
      enabled: true, // Auto-enable field when operation is selected
      // Reset operation-specific data when changing operations
      findText: '',
      replaceText: '',
      cascadeRules: [],
      conditionalRules: []
    }
    
    // Set default unit for add/subtract operations
    if (operation === 'add' || operation === 'subtract') {
      updates.unit = field.unit || 'days'
    }
    
    // Auto-expand when enabled
    setIsExpanded(true)
    
    onUpdate(updates)
  }

  const renderBasicEditor = () => {
    switch (fieldDefinition.type) {
      case 'advanced-text':
        return (
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-ocean-600">Operation</Label>
              <Select value={field.operation} onValueChange={handleOperationChange}>
                <SelectTrigger modal>
                  <SelectValue placeholder="Select operation" />
                </SelectTrigger>
                <SelectContent>
                  {fieldDefinition.operations?.map(op => (
                    <SelectItem key={op.value} value={op.value}>
                      {op.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {field.operation === 'find-replace' ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-ocean-600">Find text</Label>
                  <Input
                    value={field.findText || ''}
                    onChange={(e) => onUpdate({ findText: e.target.value })}
                    className="w-full"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-ocean-600">Replace with</Label>
                  <Input
                    value={field.replaceText || ''}
                    onChange={(e) => onUpdate({ replaceText: e.target.value })}
                    className="w-full"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <Label className="text-xs font-medium text-ocean-600">
                  {field.operation === 'prepend' ? 'Text to prepend' : field.operation === 'append' ? 'Text to append' : 'New value'}
                </Label>
                <Input
                  value={field.value as any}
                  onChange={(e) => onUpdate({ value: e.target.value })}
                  className="w-full"
                />
              </div>
            )}
          </div>
        )

      case 'advanced-date':
        return (
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-ocean-600">Operation</Label>
              <Select value={field.operation} onValueChange={handleOperationChange}>
                <SelectTrigger modal>
                  <SelectValue placeholder="Select operation" />
                </SelectTrigger>
                <SelectContent>
                  {fieldDefinition.operations?.map(op => (
                    <SelectItem key={op.value} value={op.value}>
                      {op.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {field.operation === 'set' && (
              <div className="space-y-1">
                <Label className="text-xs font-medium text-ocean-600">Date</Label>
                <Input
                  type="date"
                  value={(field.value as any) || ''}
                  onChange={(e) => onUpdate({ value: e.target.value })}
                  className="w-full"
                />
              </div>
            )}

            {(field.operation === 'add' || field.operation === 'subtract') && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-ocean-600">Amount</Label>
                  <Input
                    type="number"
                    value={field.total || ''}
                    onChange={(e) => onUpdate({ amount: e.target.value })}
                    className="h-10"
                  />
                </div>
                <div className="relative w-full">
                  <Label className="text-xs font-medium text-ocean-600">Unit</Label>
                  <Select 
                    value={field.unit || 'days'} 
                    onValueChange={(unit) => onUpdate({ unit })}
                  >
                    <SelectTrigger modal className="h-10 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {fieldDefinition.units?.map(unit => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>
        )

      default:
        return (
          <div className="space-y-1">
            <Label className="text-xs font-medium text-ocean-600">Value</Label>
            <Input
              value={field.value as string}
              onChange={(e) => onUpdate({ value: e.target.value })}
              className="w-full"
            />
          </div>
        )
    }
  }

  return (
    <Card 
      className={`cursor-pointer transition-all duration-200 rounded-lg bg-white min-h-[220px] ${
        palette.cardColor
      } ${field.enabled ? 'shadow-md' : 'shadow-sm'}`}
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (isInteractive(target)) return
        if (!field.enabled) {
          onUpdate({ enabled: true })
          setIsExpanded(true)
          return
        }
        setIsExpanded(!isExpanded)
      }}
    >
      <CardHeader className="pb-3 pt-3 px-4">
        <div className="flex items-start gap-3">
          <Calendar className={`h-9 w-9 ${palette.iconColor}`} />
          <div className="flex-1 min-w-0">
            <CardTitle className="text-[15px] font-semibold text-ocean-800 truncate">
              {fieldDefinition.label}
            </CardTitle>
            {/* No chips; clean header to match square cards */}
          </div>
          
          {field.enabled && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                setIsExpanded(!isExpanded)
              }}
              className="h-6 w-6 p-0 flex-shrink-0 text-gray-500"
            >
              {isExpanded ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
            </Button>
          )}
        </div>
      </CardHeader>

      {field.enabled && isExpanded && (
        <CardContent className="pt-2 px-4 pb-4">
          <div className="space-y-3">
            {renderBasicEditor()}
          </div>
        </CardContent>
      )}
    </Card>
  )
}
