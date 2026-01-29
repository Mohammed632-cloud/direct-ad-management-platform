import type { FC } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { STANDARD_PERIOD_OPTIONS } from '../../constants/reportPeriods';

interface PeriodSelectorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/**
 * Standard Period Selector Component
 * Displays categorized period options with section headers
 */
export const PeriodSelector: FC<PeriodSelectorProps> = ({
  value,
  onChange,
  placeholder = 'Select period',
  className = ''
}) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {STANDARD_PERIOD_OPTIONS.map((option) => {
          if (option.isHeader) {
            return (
              <div
                key={option.value}
                style={{
                  padding: 'var(--space-2) var(--space-3)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 'var(--font-semibold)',
                  color: 'var(--color-gray-600)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  backgroundColor: 'var(--color-gray-50)',
                  borderTop: '1px solid var(--color-gray-200)',
                  marginTop: option.value === 'calendar-header' ? 'var(--space-1)' : '0'
                }}
              >
                {option.label}
              </div>
            );
          }

          return (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
};

