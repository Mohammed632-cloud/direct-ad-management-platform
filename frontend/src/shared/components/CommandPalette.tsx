/**
 * Command Palette - Quick action launcher
 */

import { useState, useEffect } from 'react';

interface Command {
  id: string;
  label: string;
  category: string;
  action: () => void;
  keywords?: string[];
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  commands: Command[];
}

export const CommandPalette = ({ isOpen, onClose, commands }: CommandPaletteProps) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const filteredCommands = commands.filter(cmd => {
    const lowerQuery = query.toLowerCase();
    return (
      cmd.label.toLowerCase().includes(lowerQuery) ||
      cmd.category.toLowerCase().includes(lowerQuery) ||
      cmd.keywords?.some(k => k.toLowerCase().includes(lowerQuery))
    );
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filteredCommands.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
      e.preventDefault();
      filteredCommands[selectedIndex].action();
      onClose();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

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
        zIndex: 3000,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '20vh',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '600px',
          maxWidth: '90vw',
          backgroundColor: 'var(--color-white)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-2xl)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command or search..."
          autoFocus
          style={{
            width: '100%',
            padding: 'var(--space-4)',
            fontSize: 'var(--text-base)',
            border: 'none',
            borderBottom: '1px solid var(--color-gray-200)',
            borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
            outline: 'none',
          }}
        />

        <div
          style={{
            maxHeight: '400px',
            overflowY: 'auto',
          }}
        >
          {filteredCommands.length === 0 ? (
            <div
              style={{
                padding: 'var(--space-8)',
                textAlign: 'center',
                color: 'var(--color-gray-500)',
                fontSize: 'var(--text-sm)',
              }}
            >
              No commands found
            </div>
          ) : (
            filteredCommands.map((cmd, index) => (
              <div
                key={cmd.id}
                onClick={() => {
                  cmd.action();
                  onClose();
                }}
                style={{
                  padding: 'var(--space-3) var(--space-4)',
                  backgroundColor:
                    index === selectedIndex ? 'var(--color-gray-100)' : 'transparent',
                  cursor: 'pointer',
                  borderBottom: '1px solid var(--color-gray-100)',
                }}
              >
                <div
                  style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: 'var(--font-medium)',
                    color: 'var(--color-gray-900)',
                  }}
                >
                  {cmd.label}
                </div>
                <div
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-gray-600)',
                    marginTop: 'var(--space-1)',
                  }}
                >
                  {cmd.category}
                </div>
              </div>
            ))
          )}
        </div>

        <div
          style={{
            padding: 'var(--space-2) var(--space-4)',
            backgroundColor: 'var(--color-gray-50)',
            borderTop: '1px solid var(--color-gray-200)',
            borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-gray-600)',
            display: 'flex',
            gap: 'var(--space-4)',
          }}
        >
          <span>â†‘â†“ Navigate</span>
          <span>â†µ Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
};






