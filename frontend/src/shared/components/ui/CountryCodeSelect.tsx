import React from 'react';
import { getCountries, getCountryCallingCode, CountryCode } from 'libphonenumber-js';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';

interface CountryCodeSelectProps {
  value: CountryCode;
  onChange: (country: CountryCode) => void;
  className?: string;
  disabled?: boolean;
  modal?: boolean;
}

/**
 * Country code selector component for international phone numbers
 * Displays country flags and calling codes
 */
export const CountryCodeSelect: React.FC<CountryCodeSelectProps> = ({
  value,
  onChange,
  className = '',
  disabled = false,
  modal = false,
}) => {
  // Get all supported countries
  const countries = getCountries();

  // Common countries to show at the top
  const priorityCountries: CountryCode[] = ['US', 'CA', 'GB', 'AU', 'IN', 'MX'];

  // Sort countries: priority first, then alphabetically
  const sortedCountries = [
    ...priorityCountries.filter(c => countries.includes(c)),
    ...countries.filter(c => !priorityCountries.includes(c)).sort(),
  ];

  const getCountryName = (code: CountryCode): string => {
    const names: Record<string, string> = {
      US: 'United States',
      CA: 'Canada',
      GB: 'United Kingdom',
      AU: 'Australia',
      IN: 'India',
      MX: 'Mexico',
      // Add more as needed
    };
    return names[code] || code;
  };

  const getCountryFlag = (code: CountryCode): string => {
    // Convert country code to flag emoji
    const codePoints = code
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  };

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger modal={modal} className={`w-[140px] ${className}`}>
        <SelectValue>
          <span className="flex items-center gap-2">
            <span>{getCountryFlag(value)}</span>
            <span>+{getCountryCallingCode(value)}</span>
          </span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {sortedCountries.map((country) => {
          const callingCode = getCountryCallingCode(country);
          const flag = getCountryFlag(country);
          const name = getCountryName(country);
          
          return (
            <SelectItem key={country} value={country}>
              <span className="flex items-center gap-2">
                <span>{flag}</span>
                <span className="font-medium">+{callingCode}</span>
                <span className="text-gray-600">{name}</span>
              </span>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
};
