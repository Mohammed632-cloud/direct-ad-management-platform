/**
 * BetterDatePicker - Simple, reliable date picker with proper positioning
 * No Radix Popover - direct DOM control for guaranteed positioning
 */

import React, { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, X } from 'lucide-react'
import { format } from 'date-fns'
import { createPortal } from 'react-dom'

interface BetterDatePickerProps {
  date?: Date
  onDateChange?: (date: Date | undefined) => void
  placeholder?: string
  tabIndex?: number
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
  
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(new Date(0))
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(new Date(year, month, day))
  }
  
  return days
}

export function BetterDatePicker({ date, onDateChange, placeholder = "Pick a date", tabIndex }: BetterDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [viewDate, setViewDate] = useState(date || new Date())
  const [position, setPosition] = useState({ top: 0, left: 0, openAbove: false })
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  
  const currentMonth = viewDate.getMonth()
  const currentYear = viewDate.getFullYear()
  const days = getDaysInMonth(currentYear, currentMonth)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Calculate position when opening
  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      const calendarHeight = 400
      const spaceBelow = window.innerHeight - rect.bottom
      const spaceAbove = rect.top
      
      const openAbove = spaceBelow < calendarHeight && spaceAbove > spaceBelow
      
      setPosition({
        left: rect.left,
        top: openAbove ? rect.top - calendarHeight - 8 : rect.bottom + 8,
        openAbove
      })

      console.log('📍 Calendar position:', {
        openAbove,
        spaceBelow,
        spaceAbove,
        top: openAbove ? rect.top - calendarHeight - 8 : rect.bottom + 8
      })
    }
  }, [isOpen])

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const handlePrevMonth = () => {
    setViewDate(new Date(currentYear, currentMonth - 1, 1))
  }

  const handleNextMonth = () => {
    setViewDate(new Date(currentYear, currentMonth + 1, 1))
  }

  const handleDateClick = (clickedDate: Date) => {
    if (clickedDate.getTime() === 0) return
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
    <>
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        tabIndex={tabIndex}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          height: 'var(--form-field-height-regular)',
          padding: '0 var(--space-3)',
          borderRadius: '6px',
          border: `1px solid ${date ? 'var(--color-ocean-600)' : 'var(--form-field-border)'}`,
          backgroundColor: 'var(--color-white)',
          color: date ? 'var(--color-gray-900)' : 'var(--color-gray-500)',
          fontSize: 'var(--text-sm)',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-ocean-600)'
        }}
        onMouseOut={(e) => {
          if (!date) {
            e.currentTarget.style.borderColor = 'var(--form-field-border)'
          }
        }}
      >
        <CalendarIcon 
          style={{ 
            width: '16px', 
            height: '16px', 
            marginRight: '8px',
            color: date ? 'var(--color-ocean-600)' : 'var(--color-gray-400)'
          }} 
        />
        <span>{date ? format(date, "PPP") : placeholder}</span>
      </button>

      {/* Calendar Dropdown */}
      {isOpen && createPortal(
        <div
          ref={dropdownRef}
          style={{
            position: 'fixed',
            top: `${position.top}px`,
            left: `${position.left}px`,
            zIndex: 99999,
            boxShadow: '0 10px 25px rgba(7, 89, 133, 0.15)',
            border: '1px solid var(--color-gray-200)',
            borderRadius: '8px',
            backgroundColor: 'var(--color-white)',
            padding: 'var(--space-4)',
            width: '320px',
            animation: 'fadeIn 0.15s ease-out',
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
              type="button"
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
              type="button"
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
                  type="button"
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
        </div>,
        document.body
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  )
}

