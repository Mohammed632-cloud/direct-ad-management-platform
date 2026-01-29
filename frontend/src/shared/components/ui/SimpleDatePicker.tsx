/**
 * SimpleDatePicker - Clean, professional date picker
 * Built from scratch to avoid react-day-picker complexity
 */

import { useState, useRef } from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'
import { Button } from './button'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

interface SimpleDatePickerProps {
  date?: Date
  onDateChange?: (date: Date | undefined) => void
  placeholder?: string
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function getDaysInMonth(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startingDayOfWeek = firstDay.getDay()
  
  const days: Date[] = []
  
  // Add empty slots for days before month starts
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(new Date(0)) // placeholder
  }
  
  // Add actual days
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(new Date(year, month, day))
  }
  
  return days
}

export function SimpleDatePicker({ date, onDateChange, placeholder = "Pick a date" }: SimpleDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [viewDate, setViewDate] = useState(date || new Date())
  const triggerRef = useRef<HTMLButtonElement>(null)
  
  // Calculate position on demand
  const getPosition = (): 'top' | 'bottom' => {
    if (!triggerRef.current) return 'bottom'
    
    const rect = triggerRef.current.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom
    const calendarHeight = 400
    
    return spaceBelow < calendarHeight ? 'top' : 'bottom'
  }
  
  const [position, setPosition] = useState<'top' | 'bottom'>('bottom')
  
  const currentMonth = viewDate.getMonth()
  const currentYear = viewDate.getFullYear()
  const days = getDaysInMonth(currentYear, currentMonth)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Calculate position when opening
  const handleOpenChange = (open: boolean) => {
    if (open && triggerRef.current) {
      const newPosition = getPosition()
      console.log('📍 Setting position to:', newPosition)
      setPosition(newPosition)
    }
    setIsOpen(open)
  }

  const handlePrevMonth = () => {
    setViewDate(new Date(currentYear, currentMonth - 1, 1))
  }

  const handleNextMonth = () => {
    setViewDate(new Date(currentYear, currentMonth + 1, 1))
  }

  const handleDateClick = (clickedDate: Date) => {
    if (clickedDate.getTime() === 0) return // Skip placeholder dates
    onDateChange?.(clickedDate)
    setIsOpen(false)
  }

  const isSameDay = (date1: Date, date2: Date | undefined) => {
    if (!date2) return false
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    )
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          ref={triggerRef}
          variant="outline"
          className="w-full justify-start text-left font-normal"
          style={{
            height: 'var(--form-field-height-regular)',
            borderColor: date ? 'var(--color-ocean-600)' : 'var(--form-field-border)',
            color: date ? 'var(--color-gray-900)' : 'var(--color-gray-500)',
            backgroundColor: 'var(--color-white)',
          }}
        >
          <CalendarIcon 
            className="mr-2 h-4 w-4" 
            style={{ color: date ? 'var(--color-ocean-600)' : 'var(--color-gray-400)' }}
          />
          <span style={{ fontSize: 'var(--text-sm)' }}>
            {date ? format(date, "PPP") : placeholder}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className="w-auto p-0"
        align="start"
        side={position}
        sideOffset={8}
        avoidCollisions={true}
        collisionPadding={20}
        style={{
          boxShadow: '0 10px 25px rgba(7, 89, 133, 0.1)',
          border: '1px solid var(--color-gray-200)',
          borderRadius: '8px',
          backgroundColor: 'var(--color-white)',
          padding: 'var(--space-4)',
          width: '320px',
          maxHeight: '380px',
          zIndex: 50000,
        }}
      >
        {/* Calendar Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'var(--space-4)',
          paddingBottom: 'var(--space-3)',
          borderBottom: '1px solid var(--color-gray-200)',
        }}>
          <button
            onClick={handlePrevMonth}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-ocean-50)'
              e.currentTarget.style.transform = 'scale(1.1)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            <ChevronLeft style={{ width: '20px', height: '20px', color: 'var(--color-ocean-700)' }} />
          </button>
          
          <span style={{
            fontSize: 'var(--text-base)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--color-ocean-800)',
          }}>
            {MONTHS[currentMonth]} {currentYear}
          </span>
          
          <button
            onClick={handleNextMonth}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-ocean-50)'
              e.currentTarget.style.transform = 'scale(1.1)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            <ChevronRight style={{ width: '20px', height: '20px', color: 'var(--color-ocean-700)' }} />
          </button>
        </div>

        {/* Weekday Headers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '2px',
          marginBottom: 'var(--space-2)',
        }}>
          {DAYS.map(day => (
            <div
              key={day}
              style={{
                textAlign: 'center',
                fontSize: 'var(--text-xs)',
                fontWeight: 'var(--font-medium)',
                color: 'var(--color-gray-600)',
                padding: '4px',
              }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '2px',
        }}>
          {days.map((day, index) => {
            const isPlaceholder = day.getTime() === 0
            const isToday = isSameDay(day, today)
            const isSelected = isSameDay(day, date)
            
            if (isPlaceholder) {
              return <div key={`empty-${index}`} />
            }

            return (
              <button
                key={day.toISOString()}
                onClick={() => handleDateClick(day)}
                style={{
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: isToday ? '2px solid var(--color-ocean-600)' : 'none',
                  borderRadius: '6px',
                  backgroundColor: isSelected ? 'var(--color-ocean-600)' : isToday ? 'var(--color-ocean-50)' : 'transparent',
                  color: isSelected ? 'var(--color-white)' : isToday ? 'var(--color-ocean-800)' : 'var(--color-gray-700)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: isSelected || isToday ? 'var(--font-semibold)' : 'normal',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = 'var(--color-ocean-100)'
                    e.currentTarget.style.color = 'var(--color-ocean-800)'
                    e.currentTarget.style.transform = 'scale(1.05)'
                  }
                }}
                onMouseOut={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = isToday ? 'var(--color-ocean-50)' : 'transparent'
                    e.currentTarget.style.color = isToday ? 'var(--color-ocean-800)' : 'var(--color-gray-700)'
                    e.currentTarget.style.transform = 'scale(1)'
                  }
                }}
              >
                {day.getDate()}
              </button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

