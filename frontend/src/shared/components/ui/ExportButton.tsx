/**
 * ExportButton Component
 * Reusable export button with format selection
 */

import React, { useState } from 'react'
import { Button } from './button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from './dropdown-menu'
import { Download, FileText, FileSpreadsheet, FileJson, ChevronDown } from 'lucide-react'
import { exportData, ExportFormat, ExportColumn, generateFilename, estimateFileSize } from '@/shared/services/exportService'
import { useToast } from '@/shared/hooks/useToast'

interface ExportButtonProps {
  data: Record<string, unknown>[]
  columns: ExportColumn[]
  filename: string
  formats?: ExportFormat[]
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg'
  className?: string
  onExportStart?: () => void
  onExportComplete?: (format: ExportFormat) => void
  onExportError?: (error: Error) => void
}

const FORMAT_ICONS: Record<ExportFormat, React.ComponentType<any>> = {
  csv: FileText,
  excel: FileSpreadsheet,
  json: FileJson,
  pdf: FileText
}

const FORMAT_LABELS: Record<ExportFormat, string> = {
  csv: 'CSV',
  excel: 'Excel (XLSX)',
  json: 'JSON',
  pdf: 'PDF'
}

export const ExportButton: React.FC<ExportButtonProps> = ({
  data,
  columns,
  filename,
  formats = ['csv', 'excel', 'json'],
  variant = 'outline',
  size = 'default',
  className = '',
  onExportStart,
  onExportComplete,
  onExportError
}) => {
  const { success, error: showError } = useToast()
  const [exporting, setExporting] = useState(false)

  const handleExport = async (format: ExportFormat) => {
    if (data.length === 0) {
      showError('No data to export')
      return
    }

    setExporting(true)
    onExportStart?.()

    try {
      const exportFilename = generateFilename(filename, format)
      
      await exportData({
        filename: exportFilename,
        format,
        columns,
        data,
        includeHeaders: true
      })

      success(`Exported ${data.length} rows as ${FORMAT_LABELS[format]}`)
      onExportComplete?.(format)
    } catch (err) {
      const error = err as Error
      console.error('Export failed:', error)
      showError(`Export failed: ${error.message}`)
      onExportError?.(error)
    } finally {
      setExporting(false)
    }
  }

  const fileSize = data.length > 0 ? estimateFileSize(data, columns) : '0 B'

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          disabled={exporting || data.length === 0}
          className={className}
        >
          <Download className="h-4 w-4 mr-2" />
          {exporting ? 'Exporting...' : 'Export'}
          <ChevronDown className="h-4 w-4 ml-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          Export Format
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {formats.map(format => {
          const Icon = FORMAT_ICONS[format]
          return (
            <DropdownMenuItem
              key={format}
              onClick={() => handleExport(format)}
              disabled={exporting}
            >
              <Icon className="h-4 w-4 mr-2" />
              <span className="flex-1">{FORMAT_LABELS[format]}</span>
            </DropdownMenuItem>
          )
        })}
        
        <DropdownMenuSeparator />
        <div className="px-2 py-1.5 text-xs text-gray-500">
          {data.length} rows • ~{fileSize}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Simple export button that exports directly to CSV
 */
export const ExportCSVButton: React.FC<
  Omit<ExportButtonProps, 'formats'>
> = (props) => {
  const { success, error: showError } = useToast()
  const [exporting, setExporting] = useState(false)

  const handleExport = async () => {
    if (props.data.length === 0) {
      showError('No data to export')
      return
    }

    setExporting(true)
    props.onExportStart?.()

    try {
      const exportFilename = generateFilename(props.filename, 'csv')
      
      await exportData({
        filename: exportFilename,
        format: 'csv',
        columns: props.columns,
        data: props.data,
        includeHeaders: true
      })

      success(`Exported ${props.data.length} rows as CSV`)
      props.onExportComplete?.('csv')
    } catch (err) {
      const error = err as Error
      console.error('Export failed:', error)
      showError(`Export failed: ${error.message}`)
      props.onExportError?.(error)
    } finally {
      setExporting(false)
    }
  }

  return (
    <Button
      variant={props.variant || 'outline'}
      size={props.size || 'default'}
      disabled={exporting || props.data.length === 0}
      className={props.className}
      onClick={handleExport}
    >
      <Download className="h-4 w-4 mr-2" />
      {exporting ? 'Exporting...' : 'Export CSV'}
    </Button>
  )
}
