import React, { useState, useMemo } from 'react'
import { Button } from '../../button'
import { Badge } from '../../badge'
import { Label } from '../../label'
import { Card, CardContent, CardHeader, CardTitle } from '../../card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../tabs'
import { Input } from '../../input'
import { 
  Eye, 
  Play, 
  AlertTriangle, 
  CheckCircle, 
  Search,
  Filter,
  Download,
  RefreshCw,
  Calendar,
  Type,
  Hash
} from 'lucide-react'
import { Tooltip } from '../../tooltip'
import { parseScheduleDate as parseDate, addCalendarDays } from '../../../../utils/relativeDateCalculations'
import { formatDate } from '../../../../utils/dateUtils'
import type { FieldUpdate } from '../types'

interface EnhancedPreviewTabProps {
  selectedItems: Record<string, unknown>[]
  fieldUpdates: FieldUpdate[]
  onExecute: () => Promise<void>
  isExecuting?: boolean
}

export const EnhancedPreviewTab: React.FC<EnhancedPreviewTabProps> = ({
  selectedItems,
  fieldUpdates,
  onExecute,
  isExecuting = false
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'changes' | 'skipped'>('all')
  const [activeTab, setActiveTab] = useState('summary')

  // Helper functions - defined before useMemo to avoid hoisting issues
  const checkConditionalRules = (item: any, update: FieldUpdate): boolean => {
    if (!update.conditionalRules?.length) return true

    const rule = update.conditionalRules[0]
    const currentValue = item[update.field]

    switch (rule.condition) {
      case 'empty':
        return !currentValue || currentValue === ''
      case 'weekend':
        if (!currentValue) return false
        const date = new Date(currentValue)
        return date.getDay() === 0 || date.getDay() === 6
      case 'weekday':
        if (!currentValue) return false
        const weekDate = new Date(currentValue)
        return weekDate.getDay() !== 0 && weekDate.getDay() !== 6
      case 'before':
        if (!currentValue || !rule.value) return false
        return new Date(currentValue) < new Date(rule.value as string)
      case 'after':
        if (!currentValue || !rule.value) return false
        return new Date(currentValue) > new Date(rule.value as string)
      case 'equals':
        return currentValue === rule.value
      case 'contains':
        return currentValue?.toString().includes(rule.value as string)
      default:
        return true
    }
  }

  const calculateNewValue = (currentValue: any, update: FieldUpdate): any => {
    switch (update.operation) {
      case 'set':
        return update.value

      case 'prepend':
        return `${update.value}${currentValue || ''}`

      case 'append':
        return `${currentValue || ''}${update.value}`

      case 'find-replace':
        if (!currentValue || !update.findText) return currentValue
        return currentValue.toString().replace(
          new RegExp(update.findText, 'g'), 
          update.replaceText || ''
        )

      case 'add':
        if (!currentValue || !update.total) return currentValue
        
        // Parse the current date using the proper MM/DD/YYYY format
        const currentDate = parseDate(currentValue)
        if (!currentDate) return currentValue
        
        const amount = parseInt(update.total)
        let newDate: Date
        
        switch (update.unit) {
          case 'days':
            newDate = addCalendarDays(currentDate, amount)
            break
          case 'weeks':
            newDate = addCalendarDays(currentDate, amount * 7)
            break
          case 'months':
            newDate = new Date(currentDate)
            newDate.setMonth(newDate.getMonth() + amount)
            break
          case 'years':
            newDate = new Date(currentDate)
            newDate.setFullYear(newDate.getFullYear() + amount)
            break
          default:
            return currentValue
        }
        
        // Return in MM/DD/YYYY format to match the schedule system
        return formatDate(newDate)

      case 'subtract':
        if (!currentValue || !update.total) return currentValue
        
        // Parse the current date using the proper MM/DD/YYYY format
        const currentDateSub = parseDate(currentValue)
        if (!currentDateSub) return currentValue
        
        const amountSub = parseInt(update.total)
        let newDateSub: Date
        
        switch (update.unit) {
          case 'days':
            newDateSub = addCalendarDays(currentDateSub, -amountSub)
            break
          case 'weeks':
            newDateSub = addCalendarDays(currentDateSub, -(amountSub * 7))
            break
          case 'months':
            newDateSub = new Date(currentDateSub)
            newDateSub.setMonth(newDateSub.getMonth() - amountSub)
            break
          case 'years':
            newDateSub = new Date(currentDateSub)
            newDateSub.setFullYear(newDateSub.getFullYear() - amountSub)
            break
          default:
            return currentValue
        }
        
        // Return in MM/DD/YYYY format to match the schedule system
        return formatDate(newDateSub)

      case 'cascade':
        // Cascade logic would be handled separately
        return currentValue

      default:
        return update.value || currentValue
    }
  }

  // Calculate preview data
  const previewData = useMemo(() => {
    const enabledUpdates = fieldUpdates.filter(update => update.enabled)
    
    return selectedItems.map(item => {
      const changes: Record<string, unknown> = {}
      const originalValues: Record<string, unknown> = {}
      let willBeUpdated = false

      enabledUpdates.forEach(update => {
        const currentValue = item[update.field]
        originalValues[update.field] = currentValue
        
        // Check if item meets conditional criteria
        const meetsConditions = checkConditionalRules(item, update)
        if (!meetsConditions) {
          changes[update.field] = { skipped: true, reason: 'Conditions not met' }
          return
        }

        willBeUpdated = true
        const newValue = calculateNewValue(currentValue, update)
        changes[update.field] = newValue
      })

      return {
        ...item,
        _originalValues: originalValues,
        _changes: changes,
        _willBeUpdated: willBeUpdated
      }
    })
  }, [selectedItems, fieldUpdates])

  // Filter preview data based on search and filter type
  const filteredData = useMemo(() => {
    let filtered = previewData

    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        Object.keys(item._changes).some(field => 
          field.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }

    switch (filterType) {
      case 'changes':
        filtered = filtered.filter(item => item._willBeUpdated)
        break
      case 'skipped':
        filtered = filtered.filter(item => !item._willBeUpdated)
        break
    }

    return filtered
  }, [previewData, searchTerm, filterType])

  // Calculate summary statistics
  const stats = useMemo(() => {
    const totalItems = selectedItems.length
    const itemsWithChanges = previewData.filter(item => item._willBeUpdated).length
    const skippedItems = totalItems - itemsWithChanges
    
    const fieldStats: Record<string, { changed: number; skipped: number }> = {}
    
    fieldUpdates.filter(u => u.enabled).forEach(update => {
      fieldStats[update.field] = { changed: 0, skipped: 0 }
      
      previewData.forEach(item => {
        const change = item._changes[update.field]
        if (change?.skipped) {
          fieldStats[update.field].skipped++
        } else if (change !== undefined) {
          fieldStats[update.field].changed++
        }
      })
    })

    return {
      totalItems,
      itemsWithChanges,
      skippedItems,
      fieldStats
    }
  }, [previewData, selectedItems.length, fieldUpdates])

  const formatValue = (value: any, field: string): string => {
    if (value === null || value === undefined || value === '') return 'Empty'
    
    // Format dates
    if (field.toLowerCase().includes('date') || field.toLowerCase().includes('due')) {
      try {
        return new Date(value).toLocaleDateString()
      } catch {
        return value.toString()
      }
    }
    
    return value.toString()
  }

  const getChangeIcon = (field: string) => {
    if (field.toLowerCase().includes('date')) return <Calendar className="h-4 w-4" />
    if (field.toLowerCase().includes('name') || field.toLowerCase().includes('title')) return <Type className="h-4 w-4" />
    return <Hash className="h-4 w-4" />
  }

  const renderSummaryTab = () => (
    <div className="space-y-6">
      {/* Overall Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-blue-600" />
            Update Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{stats.totalItems}</div>
              <div className="text-sm text-blue-800">Total Items</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{stats.itemsWithChanges}</div>
              <div className="text-sm text-green-800">Will Be Updated</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{stats.skippedItems}</div>
              <div className="text-sm text-yellow-800">Will Be Skipped</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Field-by-Field Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Field Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.entries(stats.fieldStats).map(([field, stat]) => (
              <div key={field} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getChangeIcon(field)}
                  <div>
                    <div className="font-medium">
                      {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </div>
                    <div className="text-sm text-gray-500">
                      {fieldUpdates.find(u => u.field === field)?.operation || 'set'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    {stat.changed} updated
                  </Badge>
                  {stat.skipped > 0 && (
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                      {stat.skipped} skipped
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Warnings */}
      {stats.skippedItems > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-800">Conditional Updates</h4>
                <p className="text-sm text-yellow-700 mt-1">
                  {stats.skippedItems} items will be skipped based on your conditional rules. 
                  Review the "Details" tab to see which items will be affected.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderDetailsTab = () => (
    <div className="space-y-4">
      {/* Search and Filter Controls */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={filterType === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterType('all')}
          >
            All ({previewData.length})
          </Button>
          <Button
            variant={filterType === 'changes' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterType('changes')}
          >
            Changes ({stats.itemsWithChanges})
          </Button>
          <Button
            variant={filterType === 'skipped' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterType('skipped')}
          >
            Skipped ({stats.skippedItems})
          </Button>
        </div>
      </div>

      {/* Items List */}
      <div className="max-h-96 overflow-y-auto border rounded-lg">
        <div className="divide-y">
          {filteredData.map((item, index) => (
            <div key={index} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium">{item.customerName || `Item ${index + 1}`}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    {item._willBeUpdated ? (
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Will Update
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Skipped
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {Object.entries(item._changes).map(([field, change]: [string, any]) => (
                  <div key={field} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      {getChangeIcon(field)}
                      <span className="font-medium">
                        {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {change.skipped ? (
                        <span className="text-yellow-600">Skipped - {change.reason}</span>
                      ) : (
                        <>
                          <span className="text-gray-500">
                            {formatValue(item._originalValues[field], field)}
                          </span>
                          <span className="text-gray-400">→</span>
                          <span className="text-blue-600 font-medium">
                            {formatValue(change, field)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p>No items match your current filters</p>
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Preview Changes</h3>
          <p className="text-sm text-gray-600">
            Review the changes that will be applied to {selectedItems.length} selected items
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Tooltip content="Export preview data to CSV">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Preview
            </Button>
          </Tooltip>
          
          <Button 
            onClick={onExecute} 
            disabled={isExecuting || stats.itemsWithChanges === 0}
            className="min-w-32"
          >
            {isExecuting ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Applying...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Apply Changes ({stats.itemsWithChanges})
              </>
            )}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          {renderSummaryTab()}
        </TabsContent>

        <TabsContent value="details">
          {renderDetailsTab()}
        </TabsContent>
      </Tabs>
    </div>
  )
}