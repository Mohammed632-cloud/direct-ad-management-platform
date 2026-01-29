import React from 'react'
import { Calendar, Link, Settings, Info } from 'lucide-react'
import { Tooltip } from './tooltip'

export type DateType = 'fixed' | 'relative' | 'calculated'

interface DateTypeIndicatorProps {
  type: DateType
  date: string
  logic?: string // Optional logic description like "Product Date + 14 days"
  className?: string
  compact?: boolean // when true, show icon-only and put logic in tooltip
}

const DateTypeIndicator: React.FC<DateTypeIndicatorProps> = ({ 
  type, 
  date, 
  logic, 
  className = '',
  compact = true
}) => {
  const getIcon = () => {
    switch (type) {
      case 'fixed':
        return <Calendar className="h-3 w-3 text-gray-500" />
      case 'relative':
        return <Link className="h-3 w-3 text-blue-500" />
      case 'calculated':
        return <Settings className="h-3 w-3 text-purple-500" />
      default:
        return <Calendar className="h-3 w-3 text-gray-500" />
    }
  }

  const getTooltipContent = () => {
    switch (type) {
      case 'fixed':
        return 'Fixed date - won\'t change automatically'
      case 'relative':
        return logic ? `Relative date - ${logic}` : 'Relative date - updates when product date changes'
      case 'calculated':
        return logic ? `Calculated date - ${logic}` : 'Calculated date - based on business logic'
      default:
        return 'Date type unknown'
    }
  }

  const indicator = (
    <Tooltip content={getTooltipContent()} theme="default">
      <span className="inline-flex items-center cursor-help">
        {getIcon()}
      </span>
    </Tooltip>
  )

  const normalizeDate = (input: string): string => {
    if (!input) return ''
    // If ISO (YYYY-MM-DD)
    if (/^\d{4}-\d{2}-\d{2}$/.test(input)) {
      const [y, m, d] = input.split('-')
      return `${m}/${d}/${y}`
    }
    // If M/D/YYYY or MM/DD/YYYY, pad to two digits
    const slash = input.split('/')
    if (slash.length === 3) {
      const [m, d, y] = slash
      const mm = String(parseInt(m || '0', 10)).padStart(2, '0')
      const dd = String(parseInt(d || '0', 10)).padStart(2, '0')
      return `${mm}/${dd}/${y}`
    }
    return input
  }

  if (compact) {
    // Icon only, with date shown separately by caller
    return (
      <div className={`inline-flex items-center gap-1 ${className}`}>
        {date && <span className="text-sm">{normalizeDate(date)}</span>}
        {indicator}
      </div>
    )
  }

  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      {date && <span className="text-sm">{normalizeDate(date)}</span>}
      {indicator}
      {logic && (
        <span className="text-[11px] text-gray-500 truncate max-w-[160px]" title={logic}>
          {logic}
        </span>
      )}
    </div>
  )
}

export default DateTypeIndicator