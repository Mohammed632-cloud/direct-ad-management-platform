import React from 'react'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from './dropdown-menu'
import { Flag, CheckCircle2, XCircle, AlertCircle, MinusCircle, PhoneOff, ChevronDown } from 'lucide-react'

export type PhoneStatus = 'valid' | 'invalid' | 'questionable' | 'no_status' | 'dnc'

interface PhoneStatusDropdownProps {
  phoneNumber: string
  phoneType?: 'primary' | 'cell' | 'alt' | 'mobile' | 'extension'
  currentStatus?: PhoneStatus
  onStatusChange: (phoneNumber: string, phoneType: string, status: PhoneStatus) => void
  size?: 'sm' | 'md'
  disabled?: boolean
}

const statusConfig = {
  valid: {
    label: 'Valid',
    icon: CheckCircle2,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    hoverColor: 'hover:bg-green-100'
  },
  invalid: {
    label: 'Invalid',
    icon: XCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    hoverColor: 'hover:bg-red-100'
  },
  questionable: {
    label: 'Questionable',
    icon: AlertCircle,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    hoverColor: 'hover:bg-yellow-100'
  },
  no_status: {
    label: 'No Status',
    icon: MinusCircle,
    color: 'text-gray-500',
    bgColor: 'bg-gray-50',
    hoverColor: 'hover:bg-gray-100'
  },
  dnc: {
    label: 'DNC',
    icon: PhoneOff,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    hoverColor: 'hover:bg-purple-100'
  }
}

export const PhoneStatusDropdown: React.FC<PhoneStatusDropdownProps> = ({
  phoneNumber,
  phoneType = 'primary',
  currentStatus = 'no_status',
  onStatusChange,
  size = 'sm',
  disabled = false
}) => {
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  const buttonSize = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7'

  const handleStatusSelect = (status: PhoneStatus) => {
    onStatusChange(phoneNumber, phoneType, status)
  }

  if (!phoneNumber || disabled) {
    return null
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={`
            ${buttonSize} 
            inline-flex items-center justify-center rounded-md
            ${statusConfig[currentStatus].bgColor}
            ${statusConfig[currentStatus].hoverColor}
            ${statusConfig[currentStatus].color}
            transition-colors
            focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:ring-offset-1
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          title={`Phone Status: ${statusConfig[currentStatus].label} - Click to change`}
          disabled={disabled}
        >
          <ChevronDown className={iconSize} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 bg-white z-[9999]" sideOffset={4}>
        <div className="px-2 py-1.5">
          <p className="text-xs font-semibold text-gray-700" style={{ color: 'var(--color-gray-700)' }}>
            Mark Phone Status
          </p>
          <p className="text-xs text-gray-500 mt-0.5" style={{ color: 'var(--color-gray-500)' }}>
            {phoneNumber}
          </p>
        </div>
        <DropdownMenuSeparator />
        
        {(Object.keys(statusConfig) as PhoneStatus[]).map((status) => {
          const config = statusConfig[status]
          const Icon = config.icon
          const isSelected = currentStatus === status
          
          return (
            <DropdownMenuItem
              key={status}
              onClick={() => handleStatusSelect(status)}
              className={`
                flex items-center gap-2 px-2 py-2 cursor-pointer
                ${isSelected ? 'bg-ocean-50' : ''}
                ${config.hoverColor}
              `}
            >
              <Icon className={`h-4 w-4 ${config.color}`} />
              <span className={`text-sm ${isSelected ? 'font-medium' : ''}`} style={{ color: 'var(--color-gray-900)' }}>
                {config.label}
              </span>
              {isSelected && (
                <span className="ml-auto text-xs text-ocean-600">✓</span>
              )}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Get the status indicator component for inline display
 */
export const PhoneStatusIndicator: React.FC<{ status: PhoneStatus; size?: 'sm' | 'md' }> = ({ 
  status, 
  size = 'sm' 
}) => {
  const config = statusConfig[status]
  const Icon = config.icon
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  
  if (status === 'no_status') return null
  
  return (
    <div 
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded ${config.bgColor}`}
      title={`Phone Status: ${config.label}`}
    >
      <Icon className={`${iconSize} ${config.color}`} />
      <span className={`text-xs ${config.color} font-medium`}>
        {config.label}
      </span>
    </div>
  )
}


