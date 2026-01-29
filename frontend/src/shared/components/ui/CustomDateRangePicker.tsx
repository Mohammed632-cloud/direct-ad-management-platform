/**
 * Custom Date Range Picker Component
 * 
 * Modal with dual date pickers for precise date range selection.
 * Calculates duration and suggests appropriate aggregation.
 * 
 * Features:
 * - Start and end date selection
 * - Duration calculation and display
 * - Suggested aggregation based on range
 * - Validation (end date must be after start date)
 * - Design system tokens for all styling
 */

import React, { useState, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { X, Calendar, Info } from 'lucide-react';
import { Button } from './button';
import 'react-day-picker/style.css';

interface CustomDateRangePickerProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (startDate: Date, endDate: Date) => void;
  initialStartDate?: Date;
  initialEndDate?: Date;
  minDate?: Date;
  maxDate?: Date;
}

/**
 * Calculate duration between two dates
 */
const calculateDuration = (start: Date, end: Date): number => {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.ceil((end.getTime() - start.getTime()) / msPerDay);
};

/**
 * Format duration as human-readable label
 */
const formatDuration = (days: number): string => {
  if (days === 1) return '1 day';
  if (days < 7) return `${days} days`;
  if (days < 30) {
    const weeks = Math.floor(days / 7);
    return weeks === 1 ? '1 week' : `${weeks} weeks`;
  }
  if (days < 365) {
    const months = Math.floor(days / 30);
    return months === 1 ? '1 month' : `${months} months`;
  }
  const years = Math.floor(days / 365);
  const remainingMonths = Math.floor((days % 365) / 30);
  if (remainingMonths === 0) {
    return years === 1 ? '1 year' : `${years} years`;
  }
  return `${years}y ${remainingMonths}m`;
};

/**
 * Get suggested aggregation based on duration
 */
const getSuggestedAggregation = (days: number): string => {
  if (days < 28) return 'Weekly (too short for monthly)';
  if (days < 75) return 'Monthly';
  if (days < 300) return 'Monthly or Quarterly';
  if (days < 730) return 'Quarterly';
  return 'Quarterly or Yearly';
};

/**
 * Custom Date Range Picker Component
 */
export const CustomDateRangePicker: React.FC<CustomDateRangePickerProps> = ({
  isOpen,
  onClose,
  onApply,
  initialStartDate,
  initialEndDate,
  minDate,
  maxDate = new Date()
}) => {
  const [startDate, setStartDate] = useState<Date | undefined>(initialStartDate);
  const [endDate, setEndDate] = useState<Date | undefined>(initialEndDate);
  const [selectingStart, setSelectingStart] = useState(true);

  // Reset dates when modal opens
  useEffect(() => {
    if (isOpen) {
      setStartDate(initialStartDate);
      setEndDate(initialEndDate);
      setSelectingStart(true);
    }
  }, [isOpen, initialStartDate, initialEndDate]);

  // Handle date selection
  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;

    if (selectingStart) {
      setStartDate(date);
      // If end date is before new start date, clear it
      if (endDate && date > endDate) {
        setEndDate(undefined);
      }
      setSelectingStart(false);
    } else {
      // Only allow end date after start date
      if (startDate && date >= startDate) {
        setEndDate(date);
      }
    }
  };

  // Handle apply
  const handleApply = () => {
    if (startDate && endDate) {
      onApply(startDate, endDate);
      onClose();
    }
  };

  // Handle cancel
  const handleCancel = () => {
    onClose();
  };

  // Calculate duration and suggestions
  const duration = startDate && endDate ? calculateDuration(startDate, endDate) : null;
  const durationLabel = duration ? formatDuration(duration) : null;
  const suggestedAggregation = duration ? getSuggestedAggregation(duration) : null;

  // Validation
  const isValid = startDate && endDate && endDate >= startDate;

  if (!isOpen) return null;

  return (
    <div
        style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: 'var(--space-4)'
      }}
      onClick={handleCancel}
    >
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '12px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          maxWidth: '900px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'var(--space-6)',
            borderBottom: '1px solid var(--color-gray-200)'
          }}
        >
          <div className="flex items-center gap-3">
            <Calendar
              className="h-6 w-6"
              style={{ color: 'var(--color-ocean-600)' }}
            />
            <h2
              style={{
                fontSize: 'var(--text-xl)',
                fontWeight: 'var(--font-semibold)',
                color: 'var(--color-gray-900)',
                margin: 0
              }}
            >
              Select Custom Date Range
            </h2>
          </div>
          <button
            onClick={handleCancel}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 'var(--space-2)',
              borderRadius: '6px',
              transition: 'background-color var(--duration-fast) var(--ease-out)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-gray-100)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <X className="h-5 w-5" style={{ color: 'var(--color-gray-500)' }} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: 'var(--space-6)' }}>
          {/* Instructions */}
          <div
            style={{
              padding: 'var(--space-4)',
              backgroundColor: 'var(--color-ocean-50)',
              borderRadius: '8px',
              marginBottom: 'var(--space-6)',
            display: 'flex',
              gap: 'var(--space-3)'
            }}
          >
            <Info
              className="h-5 w-5 flex-shrink-0"
              style={{ color: 'var(--color-ocean-600)' }}
            />
            <div>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-ocean-900)',
                  fontWeight: 'var(--font-medium)',
                  marginBottom: 'var(--space-1)'
                }}
              >
                {selectingStart ? 'Step 1: Select start date' : 'Step 2: Select end date'}
              </p>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-ocean-700)',
                  margin: 0
                }}
              >
                {selectingStart
                  ? 'Choose the first day of your date range'
                  : 'Choose the last day of your date range (must be after start date)'}
              </p>
            </div>
          </div>

          {/* Date Selection Summary */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              gap: 'var(--space-4)',
              marginBottom: 'var(--space-6)',
              alignItems: 'center'
            }}
          >
            {/* Start Date */}
            <button
              onClick={() => setSelectingStart(true)}
              style={{
                padding: 'var(--space-4)',
                borderRadius: '8px',
                border: `2px solid ${selectingStart ? 'var(--color-ocean-500)' : 'var(--color-gray-300)'}`,
                backgroundColor: startDate ? 'var(--color-white)' : 'var(--color-gray-50)',
                cursor: 'pointer',
                transition: 'all var(--duration-fast) var(--ease-out)',
                textAlign: 'left'
              }}
            >
              <div
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--label-color)',
                  fontWeight: 'var(--font-medium)',
                  marginBottom: 'var(--space-1)'
                }}
              >
                Start Date
              </div>
              <div
                style={{
                  fontSize: 'var(--text-base)',
                  color: startDate ? 'var(--color-gray-900)' : 'var(--color-gray-400)',
                  fontWeight: 'var(--font-semibold)'
                }}
              >
                {startDate ? format(startDate, 'MMM dd, yyyy') : 'Select date'}
              </div>
            </button>

            {/* Arrow */}
            <div
              style={{
                fontSize: 'var(--text-lg)',
                color: 'var(--color-gray-400)',
                fontWeight: 'var(--font-bold)'
              }}
            >
              →
            </div>

            {/* End Date */}
            <button
              onClick={() => setSelectingStart(false)}
              disabled={!startDate}
              style={{
                padding: 'var(--space-4)',
                borderRadius: '8px',
                border: `2px solid ${!selectingStart && startDate ? 'var(--color-ocean-500)' : 'var(--color-gray-300)'}`,
                backgroundColor: endDate ? 'var(--color-white)' : 'var(--color-gray-50)',
                cursor: startDate ? 'pointer' : 'not-allowed',
                opacity: startDate ? 1 : 0.6,
                transition: 'all var(--duration-fast) var(--ease-out)',
                textAlign: 'left'
              }}
            >
              <div
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--label-color)',
                  fontWeight: 'var(--font-medium)',
                  marginBottom: 'var(--space-1)'
                }}
              >
                End Date
              </div>
              <div
                style={{
                  fontSize: 'var(--text-base)',
                  color: endDate ? 'var(--color-gray-900)' : 'var(--color-gray-400)',
                  fontWeight: 'var(--font-semibold)'
                }}
              >
                {endDate ? format(endDate, 'MMM dd, yyyy') : 'Select date'}
              </div>
            </button>
          </div>

          {/* Calendar */}
          <div
                    style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: 'var(--space-6)'
            }}
          >
            <DayPicker
              mode="single"
              selected={selectingStart ? startDate : endDate}
              onSelect={handleDateSelect}
              disabled={[
                { after: maxDate },
                ...(minDate ? [{ before: minDate }] : []),
                ...(selectingStart ? [] : startDate ? [{ before: startDate }] : [])
              ]}
              numberOfMonths={2}
              styles={{
                root: {
                  '--rdp-accent-color': 'var(--color-ocean-500)',
                  '--rdp-background-color': 'var(--color-ocean-50)',
                  fontFamily: 'inherit'
                } as React.CSSProperties
              }}
            />
          </div>

          {/* Duration Info */}
          {duration && durationLabel && suggestedAggregation && (
            <div
              style={{
                padding: 'var(--space-4)',
                backgroundColor: 'var(--color-gray-50)',
                borderRadius: '8px',
                border: '1px solid var(--color-gray-200)'
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 'var(--space-4)'
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--label-color)',
                    fontWeight: 'var(--font-medium)',
                      marginBottom: 'var(--space-1)'
                    }}
                  >
                    Duration
                  </div>
                  <div
                    style={{
                      fontSize: 'var(--text-lg)',
                      color: 'var(--color-gray-900)',
                      fontWeight: 'var(--font-semibold)'
                    }}
                  >
                    {durationLabel} ({duration} days)
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--label-color)',
                    fontWeight: 'var(--font-medium)',
                      marginBottom: 'var(--space-1)'
                    }}
                  >
                    Suggested View
                  </div>
                  <div
                    style={{
                      fontSize: 'var(--text-lg)',
                      color: 'var(--color-ocean-700)',
                      fontWeight: 'var(--font-semibold)'
                    }}
                  >
                    {suggestedAggregation}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 'var(--space-3)',
            padding: 'var(--space-6)',
            borderTop: '1px solid var(--color-gray-200)'
          }}
        >
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            onClick={handleApply}
            disabled={!isValid}
            style={{
              opacity: isValid ? 1 : 0.5,
              cursor: isValid ? 'pointer' : 'not-allowed'
            }}
          >
            Apply Date Range
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomDateRangePicker;
