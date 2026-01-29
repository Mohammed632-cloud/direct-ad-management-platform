/**
 * Smart Aggregation Toggle Component
 * 
 * Toggle buttons for Monthly/Quarterly/Yearly views with intelligent
 * disabled states based on date range duration.
 * 
 * Features:
 * - Visual disabled states with reduced opacity
 * - Tooltips explaining why options are disabled
 * - Recommended badge on best option
 * - Design system tokens for all styling
 */

import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import type { AggregationType, AggregationOption } from '@/features/opportunity/hooks/OpportunityAnalysis/useSmartAggregation';

interface SmartAggregationToggleProps {
  value: AggregationType;
  onChange: (value: AggregationType) => void;
  availableOptions: AggregationOption[];
  showRecommended?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Smart Aggregation Toggle Component
 */
export const SmartAggregationToggle: React.FC<SmartAggregationToggleProps> = ({
  value,
  onChange,
  availableOptions,
  showRecommended = true,
  compact = false,
  className = ''
}) => {
  const [hoveredOption, setHoveredOption] = React.useState<AggregationType | null>(null);

  const handleClick = (option: AggregationOption) => {
    if (option.enabled) {
      onChange(option.value);
    }
  };

  return (
    <div className={className}>
      <div
        style={{
          display: 'inline-flex',
          borderRadius: '8px',
          overflow: 'hidden',
          border: '1px solid var(--color-gray-300)',
          backgroundColor: 'var(--color-white)',
          position: 'relative'
        }}
      >
        {availableOptions.map((option, index) => {
          const isSelected = value === option.value;
          const isHovered = hoveredOption === option.value;
          const showTooltip = isHovered && !option.enabled && option.disabledReason;

          return (
            <div key={option.value} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => handleClick(option)}
                disabled={!option.enabled}
                style={{
                  position: 'relative',
                  padding: compact ? 'var(--space-2) var(--space-3)' : 'var(--space-2) var(--space-4)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--font-medium)',
                  borderLeft: index > 0 ? '1px solid var(--color-gray-300)' : 'none',
                  backgroundColor: isSelected
                    ? 'var(--color-ocean-500)'
                    : 'var(--color-white)',
                  color: isSelected
                    ? 'var(--color-white)'
                    : option.enabled
                    ? 'var(--color-gray-700)'
                    : 'var(--color-gray-400)',
                  cursor: option.enabled ? 'pointer' : 'not-allowed',
                  opacity: option.enabled ? 1 : 0.5,
                  transition: 'all var(--duration-fast) var(--ease-out)',
                  border: 'none',
                  outline: 'none',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  minWidth: compact ? '80px' : '100px',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  setHoveredOption(option.value);
                  if (option.enabled && !isSelected) {
                    e.currentTarget.style.backgroundColor = 'var(--color-ocean-50)';
                    e.currentTarget.style.color = 'var(--color-ocean-700)';
                  }
                }}
                onMouseLeave={(e) => {
                  setHoveredOption(null);
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = 'var(--color-white)';
                    e.currentTarget.style.color = option.enabled
                      ? 'var(--color-gray-700)'
                      : 'var(--color-gray-400)';
                  }
                }}
              >
                <span>{option.label}</span>
                {showRecommended && option.recommended && option.enabled && (
                  <CheckCircle2
                    className="h-4 w-4"
                    style={{
                      color: isSelected ? 'var(--color-white)' : 'var(--color-success-500)'
                    }}
                  />
                )}
              </button>

              {/* Tooltip for disabled options */}
              {showTooltip && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: '100%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    marginBottom: 'var(--space-2)',
                    padding: 'var(--space-2) var(--space-3)',
                    backgroundColor: 'var(--color-gray-900)',
                    color: 'var(--color-white)',
                    fontSize: 'var(--text-xs)',
                    borderRadius: '6px',
                    whiteSpace: 'nowrap',
                    zIndex: 1000,
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    pointerEvents: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-2)'
                  }}
                >
                  <Info className="h-3 w-3" />
                  <span>{option.disabledReason}</span>
                  {/* Arrow */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 0,
                      height: 0,
                      borderLeft: '6px solid transparent',
                      borderRight: '6px solid transparent',
                      borderTop: '6px solid var(--color-gray-900)'
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SmartAggregationToggle;

