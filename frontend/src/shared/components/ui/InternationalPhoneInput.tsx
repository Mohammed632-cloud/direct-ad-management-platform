import React, { useState, useEffect } from 'react';
import { CountryCode } from 'libphonenumber-js';
import { CountryCodeSelect } from './CountryCodeSelect';
import { Input } from './input';
import { Label } from './label';
import { 
  validatePhoneNumber, 
  formatPhoneNumber, 
  formatPhoneNumberForDisplay,
  getCountryFromPhoneNumber,
  DEFAULT_COUNTRY 
} from '../../../components/shared/GlobalDialProvider/helpers/phoneHelpers'

interface InternationalPhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  modal?: boolean;
  className?: string;
  error?: string;
  showValidation?: boolean;
}

/**
 * International phone input component with country code selector
 * Handles phone number validation and formatting for all countries
 */
export const InternationalPhoneInput: React.FC<InternationalPhoneInputProps> = ({
  value,
  onChange,
  label = 'Phone Number',
  placeholder = 'Enter phone number',
  required = false,
  disabled = false,
  modal = false,
  className = '',
  error,
  showValidation = true,
}) => {
  // Detect country from existing phone number or use default
  const [country, setCountry] = useState<CountryCode>(() => {
    if (value) {
      const detected = getCountryFromPhoneNumber(value);
      return detected || DEFAULT_COUNTRY;
    }
    return DEFAULT_COUNTRY;
  });

  const [localValue, setLocalValue] = useState(value);
  const [isValid, setIsValid] = useState(true);

  // Update local value when prop changes
  useEffect(() => {
    setLocalValue(value);
    if (value) {
      const detected = getCountryFromPhoneNumber(value);
      if (detected) {
        setCountry(detected);
      }
    }
  }, [value]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);

    // Validate and format
    if (newValue.trim() === '') {
      setIsValid(true);
      onChange('');
      return;
    }

    const valid = validatePhoneNumber(newValue, country);
    setIsValid(valid);

    if (valid) {
      const formatted = formatPhoneNumber(newValue, country);
      onChange(formatted);
    } else {
      onChange(newValue); // Pass through for user to continue typing
    }
  };

  const handleCountryChange = (newCountry: CountryCode) => {
    setCountry(newCountry);
    
    // Re-validate with new country
    if (localValue) {
      const valid = validatePhoneNumber(localValue, newCountry);
      setIsValid(valid);
      
      if (valid) {
        const formatted = formatPhoneNumber(localValue, newCountry);
        onChange(formatted);
      }
    }
  };

  const displayValue = localValue && isValid 
    ? formatPhoneNumberForDisplay(localValue, country)
    : localValue;

  const hasError = error || (showValidation && localValue && !isValid);

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <Label htmlFor="phone-input">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}
      
      <div className="flex gap-2">
        <CountryCodeSelect
          value={country}
          onChange={handleCountryChange}
          disabled={disabled}
          modal={modal}
        />
        
        <div className="flex-1">
          <Input
            id="phone-input"
            type="tel"
            value={displayValue}
            onChange={handlePhoneChange}
            placeholder={placeholder}
            disabled={disabled}
            modal={modal}
            className={hasError ? 'border-red-500' : ''}
          />
        </div>
      </div>

      {hasError && (
        <p className="text-xs text-red-500 mt-1">
          {error || 'Please enter a valid phone number'}
        </p>
      )}
      
      {!hasError && localValue && isValid && (
        <p className="text-xs text-gray-500 mt-1">
          E.164 format: {formatPhoneNumber(localValue, country)}
        </p>
      )}
    </div>
  );
};
