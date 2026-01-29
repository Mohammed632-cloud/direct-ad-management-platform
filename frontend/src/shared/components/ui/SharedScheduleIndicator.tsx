import React from 'react'
import { Users, AlertTriangle } from 'lucide-react'
import { Tooltip } from './tooltip'

interface SharedScheduleIndicatorProps {
  sharedWithCount: number
  isEditing?: boolean
  className?: string
}

const SharedScheduleIndicator: React.FC<SharedScheduleIndicatorProps> = ({
  sharedWithCount,
  isEditing = false,
  className = ''
}) => {
  if (sharedWithCount <= 1) return null

  const tooltipContent = isEditing 
    ? `⚠️ Warning: Changes will affect ${sharedWithCount - 1} other products using this schedule`
    : `This schedule is shared with ${sharedWithCount - 1} other products`

  return (
    <Tooltip content={tooltipContent}>
      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
        isEditing 
          ? 'bg-amber-100 text-amber-800 border border-amber-300' 
          : 'bg-blue-100 text-blue-800 border border-blue-300'
      } ${className}`}>
        {isEditing ? (
          <AlertTriangle className="h-3 w-3" />
        ) : (
          <Users className="h-3 w-3" />
        )}
        <span>
          Shared with {sharedWithCount - 1} product{sharedWithCount > 2 ? 's' : ''}
        </span>
      </div>
    </Tooltip>
  )
}

export default SharedScheduleIndicator