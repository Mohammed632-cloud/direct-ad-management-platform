/**
 * Lazy-loaded PDF Export Component
 * Dynamically imports jspdf only when PDF generation is triggered
 * This saves ~100KB+ from the initial bundle
 */
import { useState, useCallback } from 'react'
import { FileDown, Loader2 } from 'lucide-react'
import { Button } from '../ui/button'

interface LazyPDFExportProps {
  /**
   * Function that generates the PDF when jsPDF is loaded
   * Receives the jsPDF instance and autoTable plugin
   */
  generatePDF: (
    jsPDF: any,
    autoTable: any
  ) => Promise<void> | void
  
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
 * Lazy PDF Export Button
 * Only loads jsPDF library when user clicks the export button
 */
export const LazyPDFExport: React.FC<LazyPDFExportProps> = ({
  generatePDF,
  label = 'Export PDF',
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

      // Dynamically import jsPDF and autoTable only when needed
      const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([
        import('jspdf'),
        import('jspdf-autotable')
      ])

      // Generate the PDF
      await generatePDF(jsPDF, autoTable)

      onExportComplete?.()
    } catch (error) {
      console.error('PDF export failed:', error)
      onExportError?.(error as Error)
    } finally {
      setIsExporting(false)
    }
  }, [generatePDF, onExportStart, onExportComplete, onExportError])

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
          Generating PDF...
        </>
      ) : (
        <>
          <FileDown className="mr-2 h-4 w-4" />
          {label}
        </>
      )}
    </Button>
  )
}

/**
 * Hook for programmatic PDF generation
 * Use this when you need to generate PDFs without a button
 */
export const useLazyPDFExport = () => {
  const [isExporting, setIsExporting] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const exportPDF = useCallback(async (
    generatePDF: (jsPDF: any, autoTable: any) => Promise<void> | void
  ) => {
    try {
      setIsExporting(true)
      setError(null)

      // Dynamically import jsPDF and autoTable
      const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([
        import('jspdf'),
        import('jspdf-autotable')
      ])

      await generatePDF(jsPDF, autoTable)
    } catch (err) {
      const error = err as Error
      setError(error)
      throw error
    } finally {
      setIsExporting(false)
    }
  }, [])

  return {
    exportPDF,
    isExporting,
    error
  }
}

