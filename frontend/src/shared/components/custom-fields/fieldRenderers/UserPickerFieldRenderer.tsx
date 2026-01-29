/**
 * User Picker Field Renderer - Select user from project team
 * SHARED COMPONENT - Available for all modules
 */

import { useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email?: string;
}

interface UserPickerFieldRendererProps {
  fieldId: string;
  value: string;
  onChange: (value: string) => void;
  readonly?: boolean;
  error?: string;
  projectId?: string; // Optional: filter to project team members
}

export const UserPickerFieldRenderer = ({
  fieldId,
  value,
  onChange,
  readonly = false,
  error,
  projectId,
}: UserPickerFieldRendererProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, [projectId]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      // TODO: In real implementation, fetch users from API
      // If projectId provided, fetch only project team members
      // For now, use mock data
      const mockUsers: User[] = [
        { id: 'user-1', name: 'John Smith', email: 'john@example.com' },
        { id: 'user-2', name: 'Sarah Johnson', email: 'sarah@example.com' },
        { id: 'user-3', name: 'Mike Wilson', email: 'mike@example.com' },
        { id: 'user-4', name: 'Emily Brown', email: 'emily@example.com' },
      ];
      setUsers(mockUsers);
    } catch (error) {
      console.error('Failed to load users:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          padding: 'var(--space-2) var(--space-3)',
          fontSize: 'var(--text-sm)',
          color: 'var(--color-gray-500)',
          border: '1px solid var(--form-field-border)',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--color-gray-50)',
        }}
      >
        Loading users...
      </div>
    );
  }

  return (
    <select
      id={fieldId}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      disabled={readonly}
      style={{
        width: '100%',
        height: 'var(--form-field-height-regular)',
        padding: '0 var(--space-3)',
        fontSize: 'var(--text-sm)',
        color: readonly ? 'var(--color-gray-600)' : 'var(--form-field-text)',
        backgroundColor: readonly ? 'var(--color-gray-100)' : 'var(--form-field-bg)',
        border: `1px solid ${error ? 'var(--color-red-500)' : 'var(--form-field-border)'}`,
        borderRadius: 'var(--radius-md)',
        outline: 'none',
        cursor: readonly ? 'not-allowed' : 'pointer',
      }}
    >
      <option value="">Select user...</option>
      {users.map((user) => (
        <option key={user.id} value={user.id}>
          {user.customerName}
        </option>
      ))}
    </select>
  );
};

