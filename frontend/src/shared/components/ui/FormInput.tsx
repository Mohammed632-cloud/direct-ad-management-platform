import React from 'react';
import { Input } from './input';
import { Textarea } from './textarea';
import { Label } from './label';

interface FormInputProps {
  id?: string;
  label: string | React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  rows?: number;
}

export const FormInput: React.FC<FormInputProps> = ({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  disabled = false,
  required = false,
  className = '',
  rows = 3
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={inputId} className="text-sm font-medium text-ocean-600">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      {type !== 'textarea' ? (

         <Input
          id={inputId}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full h-9 px-3 text-sm border rounded-md focus:outline-none 
            bg-white transition-colors ${error ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                      : 'border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500'
                  }`}
        />
        
      ) : (
       <Textarea
          id={inputId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
          className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none 
            bg-white transition-colors ${error ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                      : 'border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500'
                  }`}
        />
      )}
      {error && (
        <p className="text-sm text-red-600 mt-1">{error}</p>
      )}
    </div>
  );
};
