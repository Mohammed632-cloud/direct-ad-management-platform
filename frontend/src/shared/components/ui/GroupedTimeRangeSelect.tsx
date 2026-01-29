import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { cn } from '../../utils/cn';
import { Calendar } from 'lucide-react';

interface TimeRangeOption {
  value: string;
  label: string;
}

interface TimeRangeGroup {
  label: string;
  icon?: string;
  options: TimeRangeOption[];
}

interface GroupedTimeRangeSelectProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  filter?: boolean;
  className?: string;
  onCustomRangeClick?: () => void;
  customRangeLabel?: string;
}

/**
 * Grouped Time Range Select Component
 * Provides categorized period filtering options with visual grouping
 * Used in Opportunity Reports for consistent time period selection
 */
export const GroupedTimeRangeSelect: React.FC<GroupedTimeRangeSelectProps> = ({
  value,
  onChange,
  placeholder = 'Select Time Range',
  filter = false,
  className = '',
  onCustomRangeClick,
  customRangeLabel
}) => {
  const [open, setOpen] = React.useState(false);

  // Categorized time range options
  const timeRangeGroups: TimeRangeGroup[] = [
    {
      label: '🔥 QUICK ACCESS',
      options: [
        { value: 'today', label: 'Today' },
        { value: 'yesterday', label: 'Yesterday' },
        { value: 'this-week', label: 'This Week' },
        { value: 'last-week', label: 'Last Week' },
        { value: 'this-month', label: 'This Month' },
        { value: 'last-month', label: 'Last Month' }
      ]
    },
    {
      label: '📅 COMMON RANGES',
      options: [
        { value: 'last-7-days', label: 'Last 7 Days' },
        { value: 'last-14-days', label: 'Last 14 Days' },
        { value: 'last-30-days', label: 'Last 30 Days' },
        { value: 'last-60-days', label: 'Last 60 Days' },
        { value: 'last-90-days', label: 'Last 90 Days' },
        { value: 'last-180-days', label: 'Last 180 Days' }
      ]
    },
    {
      label: '📊 FISCAL PERIODS',
      options: [
        { value: 'this-quarter', label: 'This Quarter' },
        { value: 'last-quarter', label: 'Last Quarter' },
        { value: 'this-year', label: 'This Year' },
        { value: 'last-year', label: 'Last Year' },
        { value: 'ytd', label: 'Year to Date (YTD)' },
        { value: 'qtd', label: 'Quarter to Date (QTD)' },
        { value: 'mtd', label: 'Month to Date (MTD)' }
      ]
    },
    {
      label: '📈 HISTORICAL',
      options: [
        { value: 'last-6-months', label: 'Last 6 Months' },
        { value: 'last-12-months', label: 'Last 12 Months' },
        { value: 'last-18-months', label: 'Last 18 Months' },
        { value: 'last-24-months', label: 'Last 24 Months' },
        { value: 'last-36-months', label: 'Last 36 Months' }
      ]
    },
    {
      label: '🎯 CUSTOM',
      options: [
        { value: 'custom', label: 'Custom Range...' }
      ]
    }
  ];

  // Get the display label for the selected value
  const getSelectedLabel = () => {
    // Check if it's a custom range label
    if (customRangeLabel && value === 'custom') {
      return customRangeLabel;
    }
    
    for (const group of timeRangeGroups) {
      const option = group.options.find(opt => opt.value === value);
      if (option) return option.label;
    }
    return placeholder;
  };

  // Handle value change with custom range support
  const handleValueChange = (newValue: string) => {
    if (newValue === 'custom' && onCustomRangeClick) {
      onChange(newValue);
      onCustomRangeClick();
    } else {
      onChange(newValue);
    }
    setOpen(false);
  };

  const baseTriggerClass = () => {
    // For embedded filter contexts (like HistoricalFilterBar), rely on the
    // parent-provided classes instead of the global `filter-field-base`.
    if (filter) return '';
    return 'form-field-base';
  };

  const renderTrigger = () => {
    const selectedLabel = getSelectedLabel();
    const isPlaceholder =
      !value || (placeholder && selectedLabel === placeholder);

    return (
      <button
        type="button"
        className={cn(
          baseTriggerClass(),
          'flex items-center justify-between w-full disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1',
          className
        )}
        style={{
          // Smaller base width in filter mode so all controls fit on
          // laptop-sized viewports alongside Reset/Refresh.
          minWidth: filter ? '120px' : '200px'
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-500" />
          <span className={cn('text-sm', isPlaceholder ? 'text-gray-500' : 'text-gray-900')}>
            {selectedLabel}
          </span>
        </div>
        <svg
          className="h-4 w-4 text-gray-500"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    );
  };

  const renderOption = (option: TimeRangeOption) => {
    const isActive = option.value === value;
    return (
      <button
        key={option.value}
        type="button"
        className={cn(
          'w-full text-left px-3 py-2 text-sm rounded-md transition-colors',
          isActive ? 'bg-ocean-50 text-ocean-900 font-medium' : 'hover:bg-slate-100 text-gray-700'
        )}
        onClick={() => handleValueChange(option.value)}
      >
        {option.label}
      </button>
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen} modal={false}>
      <PopoverTrigger asChild>
        {renderTrigger()}
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-64 max-h-[360px] p-3 space-y-3 overflow-y-auto"
      >
        {timeRangeGroups.map((group, index) => (
          <React.Fragment key={group.label}>
            <div className="space-y-2">
              <div className="text-[10px] font-semibold tracking-widest text-gray-500 uppercase">
                {group.label}
              </div>
              <div className="space-y-1">
                {group.options.map(renderOption)}
              </div>
            </div>
            {index < timeRangeGroups.length - 1 && (
              <div className="border-t border-gray-100" />
            )}
          </React.Fragment>
        ))}
      </PopoverContent>
    </Popover>
  );
};

export default GroupedTimeRangeSelect;