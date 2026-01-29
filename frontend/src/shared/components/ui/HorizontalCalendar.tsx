import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'

interface HorizontalCalendarProps {
  value?: Date
  onChange?: (date: Date) => void
  className?: string
  showYearSelector?: boolean
  minYear?: number
  maxYear?: number
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export const HorizontalCalendar: React.FC<HorizontalCalendarProps> = ({
  value = new Date(),
  onChange,
  className = '',
  showYearSelector = true,
  minYear = 2020,
  maxYear = 2030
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

  const handleMonthSelect = (monthIndex: number) => {
    const newDate = new Date(currentYear, monthIndex, 1)
    setCurrentDate(newDate)
    onChange?.(newDate)
  }

  const handleYearSelect = (year: number) => {
    const newDate = new Date(year, currentMonth, 1)
    setCurrentDate(newDate)
    onChange?.(newDate)
  }

  const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i)

  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-4 ${className}`}>
      {/* Year Selector */}
      {showYearSelector && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleYearSelect(currentYear - 1)}
              disabled={currentYear <= minYear}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <select
              value={currentYear}
              onChange={(e) => handleYearSelect(parseInt(e.target.value))}
              className="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleYearSelect(currentYear + 1)}
              disabled={currentYear >= maxYear}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Month Navigation */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Month</label>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePreviousMonth}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <div className="flex-1 text-center">
            <span className="text-lg font-semibold text-ocean-800">
              {MONTHS[currentMonth]}
            </span>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleNextMonth}
            className="h-8 w-8 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Month Grid */}
      <div className="grid grid-cols-3 gap-2">
        {MONTHS.map((month, index) => (
          <Button
            key={month}
            variant={index === currentMonth ? "default" : "outline"}
            size="sm"
            onClick={() => handleMonthSelect(index)}
            className={`text-xs h-8 ${
              index === currentMonth 
                ? 'bg-ocean-600 text-white hover:bg-ocean-700' 
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            {month.slice(0, 3)}
          </Button>
        ))}
      </div>

      {/* Current Selection Display */}
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="text-center">
          <span className="text-sm text-gray-600">Selected: </span>
          <span className="text-sm font-semibold text-ocean-800">
            {MONTHS[currentMonth]} {currentYear}
          </span>
        </div>
      </div>
    </div>
  )
}

export default HorizontalCalendar