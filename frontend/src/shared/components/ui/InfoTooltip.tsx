/**
 * InfoTooltip Component
 * 
 * Reusable component for displaying informational tooltips with rich content.
 * Provides accessible, keyboard-navigable tooltips with proper ARIA attributes.
 * Built on top of the existing Tooltip component with Portal rendering.
 * 
 * Features:
 * - Keyboard accessible (focus/blur support)
 * - Proper ARIA attributes for screen readers
 * - Customizable content with title and children
 * - Consistent styling across the application
 * - Uses existing Tooltip infrastructure for stability
 */

import React, { ReactNode } from 'react';
import { Info } from 'lucide-react';
import { Tooltip } from './tooltip';

export interface InfoTooltipProps {
  /** Main title of the tooltip */
  title?: string;
  /** Content to display in the tooltip (can be text or JSX) */
  children: ReactNode;
  /** Position of the tooltip relative to trigger */
  placement?: 'top' | 'bottom' | 'left' | 'right';
  /** Icon size class */
  iconSize?: string;
  /** Custom icon color class */
  iconColor?: string;
  /** ARIA label for the info button */
  ariaLabel?: string;
  /** Additional CSS classes for the container */
  className?: string;
  /** Theme variant */
  theme?: 'default' | 'light' | 'dark' | 'ocean' | 'success' | 'warning' | 'error';
}

/**
 * InfoTooltip - Display informational tooltips with accessible UI
 * 
 * @example
 * ```tsx
 * <InfoTooltip title="Reports & Analytics Hub">
 *   <p>Comprehensive business intelligence dashboard...</p>
 * </InfoTooltip>
 * ```
 * 
 * @example
 * ```tsx
 * <InfoTooltip 
 *   title="Pipeline Health" 
 *   placement="right"
 *   iconColor="text-emerald-600"
 * >
 *   <div>
 *     <p>Real-time pipeline analysis</p>
 *     <p className="text-xs">Updated every 5 minutes</p>
 *   </div>
 * </InfoTooltip>
 * ```
 */
export const InfoTooltip: React.FC<InfoTooltipProps> = ({
  title,
  children,
  placement = 'bottom',
  iconSize = 'w-5 h-5',
  iconColor = 'text-gray-400 hover:text-gray-600',
  ariaLabel = 'More information',
  className = '',
  theme = 'light',
}) => {
  // Always build a structured tooltip body and pass JSX directly to Tooltip
  const structuredContent = (
    <div className="text-left">
      {title && (
        <p className="font-semibold text-gray-900 text-sm mb-2">
          {title}
        </p>
      )}
      {children && (
        <div className="text-gray-700 text-sm">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <Tooltip
      content={structuredContent}
      placement={placement}
      theme={theme}
      maxWidth={384} // sensible max width (max-w-md)
      className={className}
    >
      <button
        type="button"
        className={`inline-flex items-center justify-center ${iconColor} transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 rounded-full`}
        aria-label={ariaLabel}
        tabIndex={0}
      >
        <Info className={iconSize} />
      </button>
    </Tooltip>
  );
};

export default InfoTooltip;

