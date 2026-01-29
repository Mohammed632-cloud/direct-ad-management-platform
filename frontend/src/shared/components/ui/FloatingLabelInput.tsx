import React, { useState, useRef, useId } from 'react'
import { cn } from '../../utils/cn'
import { Tooltip } from './tooltip'
import { Info } from 'lucide-react'
import { Input } from './input'
import { formatDate, getDateFormat, getYMDFormat } from '../../utils/dateFormatters'


interface FloatingLabelInputProps {
  label: string
  value: string | number | boolean | Date | null
  onChange: (value: string) => void
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void
  onBlur?: () => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
  type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'tel' | 'url' | 'datetime-local'
  placeholder?: string
  required?: boolean
  error?: string
  disabled?: boolean
  className?: string
  modal?: boolean  // true = 36px height, false = 40px height
  step?: string
  min?: string
  max?: string
  autoComplete?: string
  'data-testid'?: string
  clearOnFocusIfZero?: boolean
  defaultToCurrentYear?: boolean
  labelTooltip?: string
  hideSpinners?: boolean
  tooltip?: string
}

const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
  label,
  value,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  type = 'text',
  placeholder,
  required = false,
  error,
  disabled = false,
  className = '',
  modal = false,  // false = 40px (regular), true = 36px (modal)
  step,
  min,
  max,
  autoComplete,
  'data-testid': testId,
  clearOnFocusIfZero,
  defaultToCurrentYear,
  labelTooltip,
  hideSpinners,
  tooltip,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const dateInputRef = useRef<HTMLInputElement>(null)
  const id = useId()
  const labelId = `${id}-label`
  const errorId = `${id}-error`
  const dateformat = getDateFormat();

  const hasValue = value !== null && value !== undefined && String(value).length > 0
  // For date inputs, always float the label to avoid conflicts with browser placeholder
  const isFloating = isFocused || hasValue || type === 'date'

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true)
    // If this is a date input and empty, optionally default to Jan 1 of current year
    if (type === 'date') {
      const normalized = String(value ?? '').trim()
      if (!normalized && defaultToCurrentYear) {
        const year = new Date().getFullYear()
        onChange(`${year}-01-01`)
      }
    }
    if (clearOnFocusIfZero) {
      const normalized = String(value ?? '').trim()
      if (normalized === '0' || normalized === '0.0' || normalized === '0.00') {
        onChange('')
      }
    }
    onFocus?.(e)
  }

  const handleBlur = () => {
    setIsFocused(false)
    onBlur?.()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const handleLabelClick = () => {
    inputRef.current?.focus()
  }

  // Format date for display in system format
  const formatDateForDisplay = (dateValue: string | number | boolean | Date | null): string => {
    if (!dateValue) return "";
    const dateString = typeof dateValue === 'string' ? dateValue : dateValue instanceof Date ? dateValue.toISOString().split('T')[0] : String(dateValue);
    return formatDate(dateString, dateformat);
  };

  // Format date for HTML date input (which requires YYYY-MM-DD)
  const formatDateForInput = (dateValue: string | number | boolean | Date | null): string => {
    if (!dateValue) return "";
    const dateString = typeof dateValue === 'string' ? dateValue : dateValue instanceof Date ? dateValue.toISOString().split('T')[0] : String(dateValue);
    return formatDate(dateString, getYMDFormat());
  };

  // Adjust floating label vertical position for date inputs so it clears the value text
  const floatingTopClass = type === 'date'
    ? (modal ? "-top-2 text-xs" : "-top-2.5 text-xs")
    : (modal ? "-top-2 text-xs" : "-top-2.5 text-xs")

  return (
    <div className={cn("relative", className)}>
        <div className="relative">
        {/* Date Picker for date type */}
        {type === 'date' ? (
          <div
            className="relative"
            onClick={() => {
              const el = dateInputRef.current
              if (el) {
                // Prefer showPicker when available
                // @ts-ignore
                if (typeof el.showPicker === 'function') {
                  // @ts-ignore
                  el.showPicker()
                } else {
                  el.click()
                  el.focus()
                }
              }
            }}
          >
          <Input
            ref={inputRef}
            type="text"
            value={formatDateForDisplay(value)}
            readOnly
            className="w-full h-12 px-3 text-sm border rounded-md focus:outline-none 
            bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500
            cursor-pointer"
            placeholder={dateformat.toLowerCase()}
          />
        <input
            type="date"
            value={formatDateForInput(value)}
            ref={dateInputRef}
            onChange={(e) =>
              onChange(e.target.value)
            }
            min={min}
            max={max}
            className="absolute inset-0 opacity-0 cursor-pointer z-10"
            style={{
              colorScheme: "light",
            }}
          />
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-500"
            >
              <path
                d="M4.5 1C4.77614 1 5 1.22386 5 1.5V2H10V1.5C10 1.22386 10.2239 1 10.5 1C10.7761 1 11 1.22386 11 1.5V2H12.5C13.3284 2 14 2.67157 14 3.5V12.5C14 13.3284 13.3284 14 12.5 14H2.5C1.67157 14 1 13.3284 1 12.5V3.5C1 2.67157 1.67157 2 2.5 2H4V1.5C4 1.22386 4.22386 1 4.5 1ZM10 3V3.5C10 3.77614 10.2239 4 10.5 4C10.7761 4 11 3.77614 11 3.5V3H12.5C12.7761 3 13 3.22386 13 3.5V5H2V3.5C2 3.22386 2.22386 3 2.5 3H4V3.5C4 3.77614 4.22386 4 4.5 4C4.77614 4 5 3.77614 5 3.5V3H10ZM2 6V12.5C2 12.7761 2.22386 13 2.5 13H12.5C12.7761 13 13 12.7761 13 12.5V6H2Z"
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
              ></path>
            </svg>
          </div>
        </div>
        ) : (
          <input
            ref={inputRef}
            id={id}
            type={type}
          value={typeof value === 'string' ? value : value === null || value === undefined ? '' : String(value)}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={onKeyDown}
            disabled={disabled}
          placeholder={isFloating ? placeholder : ''}
            step={step}
            min={min}
            max={max}
            autoComplete={autoComplete}
            data-testid={testId}
            aria-labelledby={labelId}
            aria-describedby={error ? errorId : undefined}
            aria-invalid={!!error}
            aria-required={required}
            className={cn(
              // Base styles
              "w-full px-3 border rounded-md transition-all duration-200 ease-out",
              "bg-white text-gray-900 placeholder-gray-400",
              "focus:outline-none focus:ring-0",

              // Exact height specifications with proper text centering
              modal
                ? "h-9 text-sm" // 36px height for modals
              : "h-10 text-base", // 40px height for regular pages

              // Padding adjustments based on floating state - better centering
              isFloating
                ? (modal ? "pt-2 pb-2" : "pt-2.5 pb-2.5") // Reduced top padding to lift text up
                : (modal ? "py-2" : "py-2.5"), // Perfectly centered when label is inside

              // Focus border colors - ocean blue
              "focus:border-ocean-600",

              // Error states
              error
                ? "border-red-300 focus:border-red-500"
                : "border-gray-300",

              // Disabled state
              disabled && "bg-gray-50 text-gray-500 cursor-not-allowed border-gray-200",

              // Ensure proper z-index for floating label
            "relative z-0",
            )}
            {...props}
          />
        )}

        {/* Floating Label */}
        <div
          className={cn(
            "absolute left-3 transition-all duration-200 ease-out cursor-text select-none",
            "pointer-events-none bg-white px-1 flex items-center gap-1 max-w-fit",

            // Floating state positioning
            isFloating
              ? cn(
                // Floating position - above the input
                floatingTopClass,
                "font-medium z-10",
                // Ocean blue color for active floating labels
                error ? "text-red-600" : "text-ocean-600"
              )
              : cn(
                // Inside input position - better centered
                modal ? "top-2 text-sm" : "top-2.5 text-base",
                "text-gray-500 z-10"
              ),

            // Disabled state
            disabled && "text-gray-400"
          )}
        >
          <label
            id={labelId}
            htmlFor={id}
            onClick={handleLabelClick}
            className="pointer-events-auto whitespace-nowrap"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {tooltip && (
            <Tooltip content={tooltip} theme="default">
              <Info className="h-4 w-4 text-gray-400 hover:text-gray-600 pointer-events-auto cursor-pointer flex-shrink-0" />
            </Tooltip>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <p id={errorId} className="text-red-600 text-sm mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export { FloatingLabelInput }
export default FloatingLabelInput