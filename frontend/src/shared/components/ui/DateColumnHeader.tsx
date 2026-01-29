import React from 'react'
import { Info } from 'lucide-react'
import { Tooltip } from './tooltip'

interface DateColumnHeaderProps {
  title: string
  className?: string
}

const DateColumnHeader: React.FC<DateColumnHeaderProps> = ({ title, className = '' }) => {
  const COLUMN_DESCRIPTIONS: Record<string, string> = {
    'Product Date': 'The go-live/fulfillment date for the product.',
    'Billing Date': 'The date the product is billed (owned by Product Schedule).',
    'Reservation Date': 'Commitment deadline to reserve space or placement.',
    'Material Due': 'When creative/materials are due for production.',
    'Accounting Date': 'Accounting close/processing milestone.',
    'Live Date': 'Target publish/go-live date for the asset.'
  }
  const COLUMN_SOURCE: Record<string, string> = {
    'Product Date': 'Product Schedule',
    'Billing Date': 'Product Schedule'
  }
  const description = COLUMN_DESCRIPTIONS[title] || 'Date milestone used in scheduling.'
  const source = COLUMN_SOURCE[title] || 'Asset Management'

  const tooltipContent = (
    <div className="text-xs space-y-2">
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-gray-700">{description}</div>
        <div className="text-[11px] text-gray-500">Source: {source}</div>
      </div>
      <div className="space-y-1">
        <div className="font-medium">Date Types:</div>
        <div className="flex items-center gap-1">
          <span>📅</span>
          <span>Fixed - Won't change automatically</span>
        </div>
        <div className="flex items-center gap-1">
          <span>🔗</span>
          <span>Relative - Updates when its source date changes</span>
        </div>
        <div className="flex items-center gap-1">
          <span>⚙️</span>
          <span>Calculated - Based on business logic</span>
        </div>
      </div>
    </div>
  )

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <span>{title}</span>
      <Tooltip content={tooltipContent} theme="default">
        <Info className="h-3 w-3 text-gray-400 cursor-help" />
      </Tooltip>
    </div>
  )
}

export default DateColumnHeader