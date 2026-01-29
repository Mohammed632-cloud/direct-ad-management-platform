/**
 * Panel Container Component
 * Reusable container for side panels with consistent styling
 */

import { type ReactNode, memo } from 'react';

interface PanelContainerProps {
  /** Panel title */
  title: string;
  
  /** Panel content */
  children: ReactNode;
  
  /** Close handler */
  onClose: () => void;
  
  /** Optional width (default: '400px') */
  width?: string;
  
  /** Optional position (default: 'right') */
  position?: 'left' | 'right';
  
  /** Optional header actions (buttons, badges, etc.) */
  headerActions?: ReactNode;
  
  /** Optional footer content */
  footer?: ReactNode;
}

export const PanelContainer = memo(({
  title,
  children,
  onClose,
  width = '400px',
  position = 'right',
  headerActions,
  footer,
}: PanelContainerProps) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        [position]: 0,
        bottom: 0,
        width,
        maxHeight: '100vh',
        backgroundColor: 'var(--color-white)',
        borderLeft: position === 'right' ? '1px solid var(--color-gray-200)' : 'none',
        borderRight: position === 'left' ? '1px solid var(--color-gray-200)' : 'none',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: 'var(--space-4)',
          borderBottom: '1px solid var(--color-gray-200)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 'var(--space-3)',
          flexShrink: 0,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: 'var(--text-lg)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--color-gray-900)',
            flex: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </h3>
        
        {headerActions && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            {headerActions}
          </div>
        )}

        <button
          onClick={onClose}
          style={{
            padding: 'var(--space-2)',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: 'var(--text-xl)',
            lineHeight: 1,
            color: 'var(--color-gray-500)',
            borderRadius: 'var(--radius-md)',
            transition: 'all var(--duration-fast) var(--ease-out)',
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-gray-100)';
            e.currentTarget.style.color = 'var(--color-gray-900)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'var(--color-gray-500)';
          }}
          aria-label="Close panel"
        >
          ×
        </button>
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 'var(--space-4)',
        }}
      >
        {children}
      </div>

      {/* Footer (optional) */}
      {footer && (
        <div
          style={{
            padding: 'var(--space-4)',
            borderTop: '1px solid var(--color-gray-200)',
            flexShrink: 0,
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
});

PanelContainer.displayName = 'PanelContainer';

















