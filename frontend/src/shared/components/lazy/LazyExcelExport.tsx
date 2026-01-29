/**
 * Lazy-loaded Excel Export Component
 * Dynamically imports xlsx only when Excel generation is triggered
 * This saves ~80KB+ from the initial bundle
 */
import { useState, useCallback } from 'react'
import { FileSpreadsheet, Loader2 } from 'lucide-react'
import { Button } from '../ui/button'

interface LazyExcelExportProps {
  /**
   * Function that generates the Excel file when XLSX is loaded
   * Receives the XLSX instance
   */
  generateExcel: (XLSX: any) => Promise<void> | void
  
  /**
   * Button text
   */
  label?: string
  
  /**
   * Button variant
   */
  variant?: 'default' | 'outline' | 'ghost' | 'link'
  
  /**
   * Button size
   */
  size?: 'default' | 'sm' | 'lg' | 'icon'
  
  /**
   * Custom class name
   */
  className?: string
  
  /**
   * Callback when export starts
   */
  onExportStart?: () => void
  
  /**
   * Callback when export completes
   */
  onExportComplete?: () => void
  
  /**
   * Callback when export fails
   */
  onExportError?: (error: Error) => void
}

/**
 * Lazy Excel Export Button
 * Only loads XLSX library when user clicks the export button
 */
export const LazyExcelExport: React.FC<LazyExcelExportProps> = ({
  generateExcel,
  label = 'Export Excel',
  variant = 'outline',
  size = 'default',
  className,
  onExportStart,
  onExportComplete,
  onExportError
}) => {
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = useCallback(async () => {
    try {
      setIsExporting(true)
      onExportStart?.()

      // Dynamically import XLSX only when needed
      const XLSX = await import('xlsx')

      // Generate the Excel file
      await generateExcel(XLSX)

      onExportComplete?.()
    } catch (error) {
      console.error('Excel export failed:', error)
      onExportError?.(error as Error)
    } finally {
      setIsExporting(false)
    }
  }, [generateExcel, onExportStart, onExportComplete, onExportError])

  return (
    <Button
      onClick={handleExport}
      disabled={isExporting}
      variant={variant}
      size={size}
      className={className}
    >
      {isExporting ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating Excel...
        </>
      ) : (
        <>
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          {label}
        </>
      )}
    </Button>
  )
}

/**
 * Hook for programmatic Excel generation
 * Use this when you need to generate Excel files without a button
 */
export const useLazyExcelExport = () => {
  const [isExporting, setIsExporting] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const exportExcel = useCallback(async (
    generateExcel: (XLSX: any) => Promise<void> | void
  ) => {
    try {
      setIsExporting(true)
      setError(null)

      // Dynamically import XLSX
      const XLSX = await import('xlsx')

      await generateExcel(XLSX)
    } catch (err) {
      const error = err as Error
      setError(error)
      throw error
    } finally {
      setIsExporting(false)
    }
  }, [])

  return {
    exportExcel,
    isExporting,
    error
  }
}

/**
 * Utility function to export data as Excel
 * Handles common Excel export patterns
 */
export const exportDataToExcel = async (
  data: any[],
  filename: string,
  sheetName: string = 'Sheet1'
) => {
  const XLSX = await import('xlsx')
  
  // Create worksheet from data
  const ws = XLSX.utils.json_to_sheet(data)
  
  // Create workbook
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, sheetName)
  
  // Generate and download file
  XLSX.writeFile(wb, filename)
}

