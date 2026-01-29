/**
 * AddressAutocompleteInput - Smart address input with autocomplete
 * 
 * Features:
 * - Zip code lookup to auto-fill city/state (Zippopotam.us - FREE)
 * - Street address autocomplete (Nominatim - FREE)
 * - Debounced API calls to respect rate limits
 * - Smart field suggestions
 * - Design token compliant
 * 
 * Requirements: 2.4, 15.1, 15.2
 */

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Input } from './input'
import { Label } from './label'
import { Button } from './button'
import { MapPin, Loader2, Search, CheckCircle2, AlertCircle } from 'lucide-react'
import { useDebounce } from '@/shared/hooks/useDebounce'

export interface AddressData {
  line1: string
  line2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

interface AddressSuggestion {
  display: string
  address: Partial<AddressData>
}

interface AddressAutocompleteInputProps {
  value: AddressData
  onChange: (address: AddressData) => void
  onBlur?: () => void
  errors?: {
    line1?: string
    city?: string
    state?: string
    postalCode?: string
    country?: string
  }
  disabled?: boolean
  required?: boolean
  /** Enable street address autocomplete (uses Nominatim API) */
  enableStreetAutocomplete?: boolean
  /** Enable zip code lookup (uses Zippopotam.us API) */
  enableZipLookup?: boolean
  /** Country code for better search results (e.g., 'us', 'ca', 'gb') */
  defaultCountry?: string
  /** Modal mode - prevents focus trap issues in modals */
  modal?: boolean
}

export const AddressAutocompleteInput: React.FC<AddressAutocompleteInputProps> = ({
  value,
  onChange,
  onBlur,
  errors = {},
  disabled = false,
  required = false,
  enableStreetAutocomplete = true,
  enableZipLookup = true,
  defaultCountry = 'US',
  modal = false
}) => {
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isLoadingStreet, setIsLoadingStreet] = useState(false)
  const [isLoadingZip, setIsLoadingZip] = useState(false)
  const [zipLookupSuccess, setZipLookupSuccess] = useState(false)
  const suggestionsRef = useRef<HTMLDivElement>(null)
  const streetInputRef = useRef<HTMLInputElement>(null)

  // Debounce street address for autocomplete
  const debouncedStreetAddress = useDebounce(value.line1, 500)

  // Handle field updates
  const updateField = (field: keyof AddressData, fieldValue: string) => {
    onChange({ ...value, [field]: fieldValue })
  }

  // Zip code lookup using Zippopotam.us (FREE - no API key needed)
  const lookupZipCode = useCallback(async (zipCode: string) => {
    if (!enableZipLookup || !zipCode || zipCode.length < 5) {
      return
    }

    // Validate US zip code format (basic)
    const zipRegex = /^\d{5}$/
    if (!zipRegex.test(zipCode)) {
      return
    }

    try {
      setIsLoadingZip(true)
      setZipLookupSuccess(false)
      
      const response = await fetch(`https://api.zippopotam.us/us/${zipCode}`)
      
      if (!response.ok) {
        throw new Error('Zip code not found')
      }

      const data = await response.json()
      
      // Extract city and state from response
      if (data.places && data.places.length > 0) {
        const place = data.places[0]
        onChange({
          ...value,
          city: place['place name'] || value.city,
          state: place['state abbreviation'] || value.state,
          postalCode: zipCode,
          country: value.country || defaultCountry
        })
        setZipLookupSuccess(true)
        setTimeout(() => setZipLookupSuccess(false), 2000)
      }
    } catch (error) {
      console.error('Zip code lookup failed:', error)
    } finally {
      setIsLoadingZip(false)
    }
  }, [enableZipLookup, value, onChange, defaultCountry])

  // Street address autocomplete using Nominatim (FREE - OpenStreetMap)
  const searchStreetAddress = useCallback(async (query: string) => {
    if (!enableStreetAutocomplete || !query || query.length < 3) {
      setSuggestions([])
      return
    }

    try {
      setIsLoadingStreet(true)
      
      // Nominatim respects rate limits (1 req/sec) - our debounce handles this
      const searchQuery = encodeURIComponent(query)
      const countryCode = defaultCountry.toLowerCase()
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?` +
        `q=${searchQuery}&` +
        `countrycodes=${countryCode}&` +
        `format=json&` +
        `addressdetails=1&` +
        `limit=5`,
        {
          headers: {
            'User-Agent': 'Magazine-Manager-Kiro/1.0' // Required by Nominatim
          }
        }
      )

      if (!response.ok) {
        throw new Error('Address search failed')
      }

      const data = await response.json()
      
      // Parse results into suggestions
      const parsedSuggestions: AddressSuggestion[] = data.map((item: any) => {
        const addr = item.address || {}
        return {
          display: item.display_name,
          address: {
            line1: addr.road || addr.street || '',
            city: addr.city || addr.town || addr.village || '',
            state: addr.state || '',
            postalCode: addr.postcode || '',
            country: defaultCountry
          }
        }
      }).filter((s: AddressSuggestion) => s.address.line1) // Only show results with street

      setSuggestions(parsedSuggestions)
      setShowSuggestions(parsedSuggestions.length > 0)
    } catch (error) {
      console.error('Address autocomplete failed:', error)
      setSuggestions([])
    } finally {
      setIsLoadingStreet(false)
    }
  }, [enableStreetAutocomplete, defaultCountry])

  // Trigger street autocomplete on address change
  useEffect(() => {
    if (debouncedStreetAddress && debouncedStreetAddress.length >= 3) {
      searchStreetAddress(debouncedStreetAddress)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [debouncedStreetAddress, searchStreetAddress])

  // Handle selecting a suggestion
  const handleSelectSuggestion = (suggestion: AddressSuggestion) => {
    onChange({
      ...value,
      ...suggestion.address,
      line2: value.line2 // Keep line2 if user already entered it
    })
    setSuggestions([])
    setShowSuggestions(false)
    streetInputRef.current?.blur()
  }

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="space-y-3">
      {/* Street Address with Autocomplete */}
      <div className="space-y-1 relative">
        <Label style={{ color: 'var(--label-color)' }}>
          Street Address {required && '*'}
        </Label>
        <div className="relative">
          <Input
            ref={streetInputRef}
            modal={modal}
            value={value.line1}
            onChange={(e) => updateField('line1', e.target.value)}
            onBlur={onBlur}
            onFocus={() => {
              if (suggestions.length > 0) {
                setShowSuggestions(true)
              }
            }}
            placeholder="123 Main Street"
            disabled={disabled}
            style={{
              paddingRight: isLoadingStreet ? 'var(--space-10)' : undefined
            }}
          />
          {isLoadingStreet && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Loader2 className="h-4 w-4 text-ocean-600 animate-spin" />
            </div>
          )}
        </div>
        
        {errors.line1 && (
          <p className="text-xs flex items-center gap-1" style={{ color: 'var(--color-error-600)' }}>
            <AlertCircle className="h-3 w-3" />
            {errors.line1}
          </p>
        )}

        {/* Autocomplete Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div
            ref={suggestionsRef}
            className="absolute z-50 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto"
            style={{
              borderColor: 'var(--form-field-border)'
            }}
          >
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSelectSuggestion(suggestion)}
                className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-start gap-2 transition-colors border-b border-gray-100 last:border-0"
              >
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-ocean-600)' }} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate" style={{ color: 'var(--color-gray-900)' }}>
                    {suggestion.address.line1}
                  </div>
                  <div className="text-xs truncate" style={{ color: 'var(--color-gray-600)' }}>
                    {suggestion.address.city}, {suggestion.address.state} {suggestion.address.postalCode}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Address Line 2 */}
      <div className="space-y-1">
        <Label style={{ color: 'var(--label-color)' }}>
          Address Line 2
        </Label>
        <Input
          modal={modal}
          value={value.line2 || ''}
          onChange={(e) => updateField('line2', e.target.value)}
          placeholder="Apt, suite, unit, etc. (optional)"
          disabled={disabled}
        />
      </div>

      {/* City and State Row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label style={{ color: 'var(--label-color)' }}>
            City {required && '*'}
          </Label>
          <Input
            modal={modal}
            value={value.city}
            onChange={(e) => updateField('city', e.target.value)}
            onBlur={onBlur}
            placeholder="City"
            disabled={disabled}
          />
          {errors.city && (
            <p className="text-xs flex items-center gap-1" style={{ color: 'var(--color-error-600)' }}>
              <AlertCircle className="h-3 w-3" />
              {errors.city}
            </p>
          )}
        </div>

        <div className="space-y-1">
          <Label style={{ color: 'var(--label-color)' }}>
            State {required && '*'}
          </Label>
          <Input
            modal={modal}
            value={value.state}
            onChange={(e) => updateField('state', e.target.value)}
            onBlur={onBlur}
            placeholder="State"
            disabled={disabled}
          />
          {errors.state && (
            <p className="text-xs flex items-center gap-1" style={{ color: 'var(--color-error-600)' }}>
              <AlertCircle className="h-3 w-3" />
              {errors.state}
            </p>
          )}
        </div>
      </div>

      {/* Postal Code and Country Row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label style={{ color: 'var(--label-color)' }}>
            Postal Code {required && '*'}
          </Label>
          <div className="relative">
            <Input
              modal={modal}
              value={value.postalCode}
              onChange={(e) => updateField('postalCode', e.target.value)}
              onBlur={(e) => {
                onBlur?.()
                lookupZipCode(e.target.value)
              }}
              placeholder="12345"
              disabled={disabled}
              maxLength={10}
              style={{
                paddingRight: (isLoadingZip || zipLookupSuccess) ? 'var(--space-10)' : undefined
              }}
            />
            {isLoadingZip && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <Loader2 className="h-4 w-4 text-ocean-600 animate-spin" />
              </div>
            )}
            {zipLookupSuccess && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <CheckCircle2 className="h-4 w-4 text-success-600" />
              </div>
            )}
          </div>
          {errors.postalCode && (
            <p className="text-xs flex items-center gap-1" style={{ color: 'var(--color-error-600)' }}>
              <AlertCircle className="h-3 w-3" />
              {errors.postalCode}
            </p>
          )}
          {enableZipLookup && (
            <p className="text-xs" style={{ color: 'var(--color-gray-600)' }}>
              City/State auto-fills on blur
            </p>
          )}
        </div>

        <div className="space-y-1">
          <Label style={{ color: 'var(--label-color)' }}>
            Country {required && '*'}
          </Label>
          <Input
            modal={modal}
            value={value.country}
            onChange={(e) => updateField('country', e.target.value)}
            onBlur={onBlur}
            placeholder="US"
            disabled={disabled}
          />
          {errors.country && (
            <p className="text-xs flex items-center gap-1" style={{ color: 'var(--color-error-600)' }}>
              <AlertCircle className="h-3 w-3" />
              {errors.country}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}








