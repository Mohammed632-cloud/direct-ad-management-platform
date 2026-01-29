/**
 * Error Boundary - Catch and handle React errors
 */

import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div style={{
          padding: 'var(--space-8)',
          textAlign: 'center',
        }}>
          <div style={{
            maxWidth: '500px',
            margin: '0 auto',
            padding: 'var(--space-6)',
            backgroundColor: 'var(--color-red-50)',
            border: '1px solid var(--color-red-200)',
            borderRadius: 'var(--radius-lg)',
          }}>
            <div style={{
              fontSize: 'var(--text-4xl)',
              marginBottom: 'var(--space-4)',
            }}>
              ⚠️
            </div>
            <h2 style={{
              fontSize: 'var(--text-xl)',
              fontWeight: 'var(--font-bold)',
              color: 'var(--color-red-900)',
              marginBottom: 'var(--space-2)',
            }}>
              Something went wrong
            </h2>
            <p style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--color-red-800)',
              marginBottom: 'var(--space-4)',
            }}>
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: 'var(--space-3) var(--space-6)',
                backgroundColor: 'var(--color-ocean-600)',
                color: 'var(--color-white)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-semibold)',
                cursor: 'pointer',
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}






