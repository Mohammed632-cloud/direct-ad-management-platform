import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { Button } from './button'
import { Calendar } from './calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger, 
} from './popover'

interface DatePickerProps {
  date?: Date
  onDateChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
}

export function DatePicker({ date, onDateChange, placeholder = "Pick a date", className }: DatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={`w-full justify-start text-left font-normal ${
            !date && "text-muted-foreground"
          } ${className || ""}`}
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
      <PopoverContent className="w-auto p-0"
      align="start"
      side="bottom"
      sideOffset={4}
      avoidCollisions={true}
      collisionPadding={10}
      style={{
        boxShadow: '0 10px 25px rgba(7, 89, 133, 0.1)',
        border: '1px solid var(--color-gray-200)',
        borderRadius: 'var(--radius-lg)',
        maxHeight: 'calc(100vh - 120px)',
        overflow: 'visible',
        zIndex: 9999,
      }}
      >
        <Calendar
          mode="single"
          selected={date}
          onSelect={onDateChange}
          defaultMonth={date}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}

interface DateRangePickerProps {
  startDate?: Date
  endDate?: Date
  onDateRangeChange?: (startDate?: Date, endDate?: Date) => void
}

export function DateRangePicker({ startDate, endDate, onDateRangeChange }: DateRangePickerProps) {
  return (
    <div className="flex items-center gap-2">
      <DatePicker
        date={startDate}
        onDateChange={(date) => onDateRangeChange?.(date, endDate)}
        placeholder="Start date"
      />
      <span className="text-gray-500">to</span>
      <DatePicker
        date={endDate}
        onDateChange={(date) => onDateRangeChange?.(startDate, date)}
        placeholder="End date"
      />
    </div>
  )
}