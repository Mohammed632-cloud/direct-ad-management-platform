/**
 * Financial Export Button Component
 * Specialized export button for financial reports
 */
import React from 'react'
import { ExportButton } from '@/shared/components/ui/ExportButton'
import { useExport } from '@/shared/hooks/useExport'
import { ExportFormat } from '@/shared/services/exportService'
import { useToast } from '@/hooks/use-toast'

export interface FinancialExportButtonProps {
  orders: Array<Record<string, unknown>>
  sponsorships: Array<Record<string, unknown>>
  disabled?: boolean
  className?: string
  dateRange?: {
    start: Date
    end: Date
  }
}

/**
 * Export button for financial reports
 */
export const FinancialExportButton: React.FC<FinancialExportButtonProps> = ({
  orders,
  sponsorships,
  disabled = false,
  className = '',
  dateRange,
}) => {
  const { toast } = useToast()

  const { isExporting, exportFinancials } = useExport({
    onSuccess: () => {
      toast({
        title: 'Export Successful',
        description: 'Financial report has been exported successfully.',
      })
    },
    onError: (error) => {
      toast({
        title: 'Export Failed',
        description: error.message || 'Failed to export financial report.',
        variant: 'destructive',
      })
    },
  })

  const handleExport = async (format: ExportFormat) => {
    let filename = 'financial-report'
    
    if (dateRange) {
      const startStr = dateRange.start.toISOString().split('T')[0]
      const endStr = dateRange.end.toISOString().split('T')[0]
      filename = `financial-report-${startStr}-to-${endStr}`
    } else {
      filename = `financial-report-${Date.now()}`
    }

    await exportFinancials(orders, sponsorships, format, filename)
  }

  const totalTransactions = orders.length + 
    sponsorships.reduce((sum: number, s: Record<string, unknown>) => {
      const paymentSchedule = s.paymentSchedule as Array<{ status: string }> | undefined
      return sum + (paymentSchedule?.filter((p) => p.status === 'paid').length || 0)
    }, 0)

  if (totalTransactions === 0) {
    return null
  }

  return (
    <ExportButton
      onExport={handleExport}
      isExporting={isExporting}
      disabled={disabled}
      label="Export Financial Report"
      className={className}
    />
  )
}
