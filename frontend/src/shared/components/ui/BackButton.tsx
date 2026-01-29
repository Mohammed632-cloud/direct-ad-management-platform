/**
 * Standardized Back Button Component
 * Prominent Ocean blue back button used throughout the application
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  /** Custom path to navigate to (if not provided, uses browser back) */
  to?: string;
  /** Custom onClick handler (overrides default navigation) */
  onClick?: () => void;
  /** Button label for accessibility */
  label?: string;
  /** Additional CSS classes */
  className?: string;
}

export function BackButton({ to, onClick, label = 'Go back', className = '' }: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    console.log('BackButton clicked', { hasOnClick: !!onClick, to });
    if (onClick) {
      console.log('Calling onClick handler');
      onClick();
    } else if (to) {
      console.log('Navigating to:', to);
      navigate(to);
    } else {
      console.log('Navigating back -1');
      navigate(-1);
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '40px',
        padding: 0,
        backgroundColor: 'var(--color-ocean-50)',
        border: 'var(--border-width) solid var(--color-ocean-200)',
        borderRadius: 'var(--radius-md)',
        color: 'var(--color-ocean-700)',
        cursor: 'pointer',
        transition: 'all var(--duration-fast) var(--ease-out)',
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--color-ocean-100)';
        e.currentTarget.style.borderColor = 'var(--color-ocean-300)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--color-ocean-50)';
        e.currentTarget.style.borderColor = 'var(--color-ocean-200)';
      }}
      title={label}
      aria-label={label}
      className={className}
    >
      <ArrowLeft style={{ width: '20px', height: '20px' }} />
    </button>
  );
}
