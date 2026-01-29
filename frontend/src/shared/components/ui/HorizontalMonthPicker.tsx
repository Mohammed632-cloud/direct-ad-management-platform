import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'

interface HorizontalMonthPickerProps {
  value?: Date
  onChange?: (date: Date) => void
  className?: string
  compact?: boolean
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
]

const FULL_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export const HorizontalMonthPicker: React.FC<HorizontalMonthPickerProps> = ({
  value = new Date(),
  onChange,
  className = '',
  compact = false
}) => {
  const [currentDate, setCurrentDate] = useState(value)
  
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const handlePreviousMonth = () => {
    const newDate = new Date(currentYear, currentMonth - 1, 1)
    setCurrentDate(newDate)
    onChange?.(newDate)
  }

  const handleNextMonth = () => {
    const newDate = new Date(currentYear, currentMonth + 1, 1)
    setCurrentDate(newDate)
    onChange?.(newDate)
  }

  const handlePreviousYear = () => {
    const newDate = new Date(currentYear - 1, currentMonth, 1)
    setCurrentDate(newDate)
    onChange?.(newDate)
  }

  const handleNextYear = () => {
    const newDate = new Date(currentYear + 1, currentMonth, 1)
    setCurrentDate(newDate)
    onChange?.(newDate)
  }

  if (compact) {
    return (
      <div className={`flex items-center gap-1 ${className}`}>
        <Button
          variant="ghost"
          size="sm"
          onClick={handlePreviousMonth}
          className="h-6 w-6 p-0 hover:bg-gray-100"
        >
          <ChevronLeft className="h-3 w-3" />
        </Button>
        
        <span className="text-sm font-medium text-gray-700 min-w-[80px] text-center">
          {MONTHS[currentMonth]} {currentYear}
        </span>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleNextMonth}
          className="h-6 w-6 p-0 hover:bg-gray-100"
        >
          <ChevronRight className="h-3 w-3" />
        </Button>
      </div>
    )
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-3 ${className}`}>
      {/* Year Navigation */}
      <div className="flex items-center justify-between mb-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={handlePreviousYear}
          className="h-7 w-7 p-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <span className="text-lg font-semibold text-ocean-800">
          {currentYear}
        </span>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleNextYear}
          className="h-7 w-7 p-0"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={handlePreviousMonth}
          className="h-7 w-7 p-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <span className="text-base font-medium text-gray-700 min-w-[100px] text-center">
          {FULL_MONTHS[currentMonth]}
        </span>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleNextMonth}
          className="h-7 w-7 p-0"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Month Grid - Horizontal Layout */}
      <div className="grid grid-cols-6 gap-1">
        {MONTHS.map((month, index) => (
          <Button
            key={month}
            variant={index === currentMonth ? "default" : "ghost"}
            size="sm"
            onClick={() => {
              const newDate = new Date(currentYear, index, 1)
              setCurrentDate(newDate)
              onChange?.(newDate)
            }}
            className={`text-xs h-7 ${
              index === currentMonth 
                ? 'bg-ocean-600 text-white hover:bg-ocean-700' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {month}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default HorizontalMonthPicker