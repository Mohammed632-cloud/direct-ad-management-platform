/**
 * Schedule Export Hook
 * Handles exporting schedules in various formats with intelligent scope detection
 */

import { useCallback, useState } from 'react'
import { useDataExport, ExportFormat, ExportScope } from './useDataExport'

// Schedule interface (based on GeneratedSchedule from scheduleGenerator)
export interface Schedule {
  id: string
  product: string
  schedule: string
  description: string
  itemCount: number
  createdAt: string
  updatedAt: string
  productType?: 'print' | 'digital' | 'event'
  isActive?: boolean
}

export interface ScheduleExportOptions {
  format: ExportFormat
  scope: ExportScope
  selectedColumns?: string[]
  includeHeaders?: boolean
}

export interface ScheduleExportData {
  // Basic Information
  id: string
  product: string
  schedule: string
  description: string
  
  // Schedule Details
  itemCount: number
  productType?: string
  isActive: boolean
  
  // Dates
  createdAt: string
  updatedAt: string
}

// Available columns for export with user-friendly labels
export const SCHEDULE_EXPORT_COLUMNS = [
  { key: 'product', label: 'Product Name', category: 'basic' },
  { key: 'schedule', label: 'Schedule Name', category: 'basic' },
  { key: 'description', label: 'Description', category: 'basic' },
  
  { key: 'itemCount', label: 'Item Count', category: 'details' },
  { key: 'productType', label: 'Product Type', category: 'details' },
  { key: 'isActive', label: 'Status', category: 'status' },
  
  { key: 'createdAt', label: 'Created Date', category: 'dates' },
  { key: 'updatedAt', label: 'Updated Date', category: 'dates' },
] as const

// Default columns for quick export
export const DEFAULT_EXPORT_COLUMNS = [
  'product', 'schedule', 'description', 'itemCount', 'productType', 'isActive', 'createdAt'
]

export const useScheduleExport = () => {
  const dataExport = useDataExport()
  const [isExporting, setIsExporting] = useState(false)

  /**
   * Transform schedules to export format
   */
  const transformSchedulesForExport = useCallback((schedules: Schedule[]): ScheduleExportData[] => {
    return schedules.map(schedule => ({
      id: schedule.id,
      product: schedule.product,
      schedule: schedule.schedule,
      description: schedule.description,
      
      itemCount: schedule.itemCount,
      productType: schedule.productType || '',
      isActive: schedule.isActive ?? true,
      
      createdAt: schedule.createdAt,
      updatedAt: schedule.updatedAt
    }))
  }, [])

  /**
   * Determine export scope and data based on current state
   */
  const determineExportScope = useCallback((
    allSchedules: Schedule[],
    filteredSchedules: Schedule[],
    selectedSchedules: Schedule[]
  ): { scope: ExportScope; data: Schedule[]; description: string } => {
    
    if (selectedSchedules.length > 0) {
      return {
        scope: 'selected',
        data: selectedSchedules,
        description: `${selectedSchedules.length} selected schedules`
      }
    }
    
    if (filteredSchedules.length < allSchedules.length) {
      return {
        scope: 'filtered', 
        data: filteredSchedules,
        description: `${filteredSchedules.length} filtered schedules`
      }
    }
    
    return {
      scope: 'all',
      data: allSchedules,
      description: `All ${allSchedules.length} schedules`
    }
  }, [])

  /**
   * Quick export with smart scope detection
   */
  const quickExportSchedules = useCallback(async (
    allSchedules: Schedule[],
    filteredSchedules: Schedule[],
    selectedSchedules: Schedule[] = [],
    format: ExportFormat = 'csv'
  ) => {
    setIsExporting(true)
    
    try {
      const { data, description } = determineExportScope(
        allSchedules, 
        filteredSchedules, 
        selectedSchedules
      )
      
      const exportData = transformSchedulesForExport(data)
      
      // Generate filename with scope info
      const timestamp = new Date().toISOString().split('T')[0]
      const scopePrefix = selectedSchedules.length > 0 ? 'selected' : 
                         filteredSchedules.length < allSchedules.length ? 'filtered' : 'all'
      const filename = `schedules-${scopePrefix}-${data.length}-items-${timestamp}`
      
      await dataExport.quickExport(exportData as any[], format)
      
      return {
        success: true,
        message: `Successfully exported ${description}`,
        filename
      }
    } catch (error) {
      return {
        success: false,
        message: `Export failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        filename: null
      }
    } finally {
      setIsExporting(false)
    }
  }, [dataExport, transformSchedulesForExport, determineExportScope])

  /**
   * Advanced export with custom options
   */
  const exportSchedulesAdvanced = useCallback(async (
    schedules: Schedule[],
    options: ScheduleExportOptions
  ) => {
    setIsExporting(true)
    
    try {
      const exportData = transformSchedulesForExport(schedules)
      
      await dataExport.exportData(exportData as any[], {
        format: options.format,
        scope: options.scope,
        selectedColumns: options.selectedColumns || DEFAULT_EXPORT_COLUMNS,
        includeHeaders: options.includeHeaders ?? true
      })
      
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }
    } finally {
      setIsExporting(false)
    }
  }, [dataExport, transformSchedulesForExport])

  return {
    // Export functions
    quickExportSchedules,
    exportSchedulesAdvanced,
    
    // State
    isExporting,
    
    // Utilities
    transformSchedulesForExport,
    determineExportScope,
    
    // Configuration
    availableColumns: SCHEDULE_EXPORT_COLUMNS,
    defaultColumns: DEFAULT_EXPORT_COLUMNS,
    
    // Re-export data export utilities
    ...dataExport
  }
}