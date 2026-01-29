/**
 * Export Hook
 * Provides easy-to-use export functionality for components
 */
import { useState } from 'react'
import {
  exportData,
  downloadFile as _downloadFile,
  ExportFormat,
} from '@/shared/services/exportService'

export interface UseExportOptions {
  onSuccess?: () => void
  onError?: (error: Error) => void
}

export interface UseExportReturn {
  isExporting: boolean
  error: Error | null
  exportAttendees: (
    tickets: Array<Record<string, unknown>>,
    ticketTypes: Array<Record<string, unknown>>,
    orders: Array<Record<string, unknown>>,
    format: ExportFormat,
    filename?: string
  ) => Promise<void>
  exportSponsorships: (
    sponsorships: Array<Record<string, unknown>>,
    packages: Array<Record<string, unknown>>,
    events: Array<Record<string, unknown>>,
    format: ExportFormat,
    filename?: string
  ) => Promise<void>
  exportFinancials: (
    orders: Array<Record<string, unknown>>,
    sponsorships: Array<Record<string, unknown>>,
    format: ExportFormat,
    filename?: string
  ) => Promise<void>
}

/**
 * Hook for exporting data in various formats
 */
export function useExport(options?: UseExportOptions): UseExportReturn {
  const [isExporting, setIsExporting] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  /**
   * Export attendee list
   */
  const exportAttendees = async (
    tickets: unknown[],
    ticketTypes: unknown[],
    orders: unknown[],
    format: ExportFormat,
    filename?: string
  ): Promise<void> => {
    setIsExporting(true)
    setError(null)

    try {
      // TODO: Implement attendee data preparation and export
      // For now, using exportData with basic structure
      const data = tickets.map((ticket, index) => ({
        ...ticket as Record<string, unknown>,
        ticketType: ticketTypes[index],
        order: orders[index]
      }))

      exportData({
        data,
        columns: Object.keys(data[0] || {}).map(key => ({ key, label: key })),
        filename: filename || `attendees-${Date.now()}`,
        format
      })

      options?.onSuccess?.()
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Export failed')
      setError(error)
      options?.onError?.(error)
    } finally {
      setIsExporting(false)
    }
  }

  /**
   * Export sponsorship report
   */
  const exportSponsorships = async (
    sponsorships: unknown[],
    packages: unknown[],
    events: unknown[],
    format: ExportFormat,
    filename?: string
  ): Promise<void> => {
    setIsExporting(true)
    setError(null)

    try {
      // TODO: Implement sponsorship data preparation and export
      const data = sponsorships.map((sponsorship, index) => ({
        ...sponsorship as Record<string, unknown>,
        package: packages[index],
        event: events[index]
      }))

      exportData({
        data,
        columns: Object.keys(data[0] || {}).map(key => ({ key, label: key })),
        filename: filename || `sponsorships-${Date.now()}`,
        format
      })

      options?.onSuccess?.()
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Export failed')
      setError(error)
      options?.onError?.(error)
    } finally {
      setIsExporting(false)
    }
  }

  /**
   * Export financial report
   */
  const exportFinancials = async (
    orders: unknown[],
    sponsorships: unknown[],
    format: ExportFormat,
    filename?: string
  ): Promise<void> => {
    setIsExporting(true)
    setError(null)

    try {
      // TODO: Implement financial data preparation and export
      const data = [...orders, ...sponsorships].map(item => ({
        ...item as Record<string, unknown>
      }))

      exportData({
        data,
        columns: Object.keys(data[0] || {}).map(key => ({ key, label: key })),
        filename: filename || `financial-report-${Date.now()}`,
        format
      })

      options?.onSuccess?.()
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Export failed')
      setError(error)
      options?.onError?.(error)
    } finally {
      setIsExporting(false)
    }
  }

  return {
    isExporting,
    error,
    exportAttendees,
    exportSponsorships,
    exportFinancials,
  }
}
