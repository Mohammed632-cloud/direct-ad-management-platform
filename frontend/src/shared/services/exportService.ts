/**
 * Export Service
 * Handles exporting data to various formats (CSV, Excel, PDF)
 */

export type ExportFormat = 'csv' | 'excel' | 'json' | 'pdf'

export interface ExportColumn {
  key: string
  label: string
  format?: (value: unknown) => string
}

export interface ExportOptions {
  filename: string
  format: ExportFormat
  columns: ExportColumn[]
  data: Record<string, unknown>[]
  includeHeaders?: boolean
  dateFormat?: string
}

/**
 * Convert data to CSV format
 */
export const convertToCSV = (
  data: Record<string, unknown>[],
  columns: ExportColumn[],
  includeHeaders: boolean = true
): string => {
  const rows: string[] = []

  // Add headers
  if (includeHeaders) {
    const headers = columns.map(col => escapeCSVValue(col.label))
    rows.push(headers.join(','))
  }

  // Add data rows
  data.forEach(item => {
    const values = columns.map(col => {
      const value = item[col.key]
      const formatted = col.format ? col.format(value) : value
      return escapeCSVValue(formatted)
    })
    rows.push(values.join(','))
  })

  return rows.join('\n')
}

/**
 * Escape CSV value (handle commas, quotes, newlines)
 */
const escapeCSVValue = (value: unknown): string => {
  if (value === null || value === undefined) return ''
  
  const stringValue = String(value)
  
  // If value contains comma, quote, or newline, wrap in quotes and escape quotes
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`
  }
  
  return stringValue
}

/**
 * Convert data to JSON format
 */
export const convertToJSON = (
  data: Record<string, unknown>[],
  columns: ExportColumn[]
): string => {
  const formatted = data.map(item => {
    const obj: any = {}
    columns.forEach(col => {
      const value = item[col.key]
      obj[col.label] = col.format ? col.format(value) : value
    })
    return obj
  })

  return JSON.stringify(formatted, null, 2)
}

/**
 * Download file to user's device
 */
export const downloadFile = (
  content: string | Blob,
  filename: string,
  mimeType: string
): void => {
  const blob = content instanceof Blob 
    ? content 
    : new Blob([content], { type: mimeType })
  
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'
  
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  
  // Clean up
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/**
 * Export data to CSV
 */
export const exportToCSV = (options: ExportOptions): void => {
  const csv = convertToCSV(options.data, options.columns, options.includeHeaders)
  const filename = options.filename.endsWith('.csv') 
    ? options.filename 
    : `${options.filename}.csv`
  
  downloadFile(csv, filename, 'text/csv;charset=utf-8;')
}

/**
 * Export data to JSON
 */
export const exportToJSON = (options: ExportOptions): void => {
  const json = convertToJSON(options.data, options.columns)
  const filename = options.filename.endsWith('.json') 
    ? options.filename 
    : `${options.filename}.json`
  
  downloadFile(json, filename, 'application/json')
}

/**
 * Export data to Excel (XLSX)
 * Note: This is a simplified version. For production, consider using a library like xlsx or exceljs
 */
export const exportToExcel = (options: ExportOptions): void => {
  // For now, export as CSV with .xlsx extension
  // In production, integrate with xlsx library for true Excel format
  const csv = convertToCSV(options.data, options.columns, options.includeHeaders)
  const filename = options.filename.endsWith('.xlsx') 
    ? options.filename 
    : `${options.filename}.xlsx`
  
  // Create a simple Excel-compatible format
  const excelContent = '\ufeff' + csv // Add BOM for Excel UTF-8 recognition
  downloadFile(excelContent, filename, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
}

/**
 * Main export function - routes to appropriate format
 */
export const exportData = (options: ExportOptions): void => {
  try {
    switch (options.format) {
      case 'csv':
        exportToCSV(options)
        break
      case 'excel':
        exportToExcel(options)
        break
      case 'json':
        exportToJSON(options)
        break
      case 'pdf':
        // PDF export would require additional library (jsPDF with autoTable)
        throw new Error('PDF export not yet implemented')
      default:
        throw new Error(`Unsupported export format: ${options.format}`)
    }
  } catch (error) {
    console.error('Export failed:', error)
    throw error
  }
}

/**
 * Format helpers for common data types
 */
export const formatters = {
  date: (value: any, format: string = 'MM/DD/YYYY'): string => {
    if (!value) return ''
    const date = new Date(value)
    if (isNaN(date.getTime())) return String(value)
    
    // Simple date formatting
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const year = date.getFullYear()
    
    return format
      .replace('MM', month)
      .replace('DD', day)
      .replace('YYYY', String(year))
  },
  
  dateTime: (value: unknown): string => {
    if (!value) return ''
    const date = new Date(value)
    if (isNaN(date.getTime())) return String(value)
    
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  },
  
  currency: (value: any, currency: string = 'USD'): string => {
    if (value === null || value === undefined) return ''
    const num = Number(value)
    if (isNaN(num)) return String(value)
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency
    }).format(num)
  },
  
  number: (value: any, decimals: number = 0): string => {
    if (value === null || value === undefined) return ''
    const num = Number(value)
    if (isNaN(num)) return String(value)
    
    return num.toFixed(decimals)
  },
  
  boolean: (value: unknown): string => {
    return value ? 'Yes' : 'No'
  },
  
  array: (value: Record<string, unknown>[], separator: string = ', '): string => {
    if (!Array.isArray(value)) return String(value)
    return value.join(separator)
  },
  
  phone: (value: unknown): string => {
    if (!value) return ''
    const cleaned = String(value).replace(/\D/g, '')
    
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
    }
    
    return String(value)
  }
}

/**
 * Generate filename with timestamp
 */
export const generateFilename = (
  prefix: string,
  format: ExportFormat,
  includeTimestamp: boolean = true
): string => {
  const timestamp = includeTimestamp 
    ? new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)
    : ''
  
  const parts = [prefix, timestamp].filter(Boolean)
  return `${parts.join('_')}.${format}`
}

/**
 * Get file size estimate
 */
export const estimateFileSize = (data: Record<string, unknown>[], columns: ExportColumn[]): string => {
  const csv = convertToCSV(data, columns)
  const bytes = new Blob([csv]).size
  
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
