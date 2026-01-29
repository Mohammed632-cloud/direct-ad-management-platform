import * as React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select"

/**
 * Connected Filters Component
 * Manages filter state and synchronization
 */
export const ConnectedFilters = ({ children, onFiltersChange, ...props }: any) => {
  const [filters, setFilters] = React.useState({})

  const updateFilter = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange?.(newFilters)
  }

  return (
    <div className="flex items-center gap-2" {...props}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as any, {
            onFilterChange: updateFilter,
            filters
          })
        }
        return child
      })}
    </div>
  )
}

/**
 * Connected Select Component
 * A select dropdown that integrates with ConnectedFilters
 */
interface ConnectedSelectProps {
  label?: string
  name: string
  value?: string
  options: Array<{ value: string; label: string }>
  onChange?: (value: string) => void
  onFilterChange?: (key: string, value: any) => void
  placeholder?: string
  className?: string
  disabled?: boolean
}

export const ConnectedSelect: React.FC<ConnectedSelectProps> = ({
  label,
  name,
  value,
  options = [],
  onChange,
  onFilterChange,
  placeholder = "Select...",
  className,
  disabled = false
}) => {
  const handleChange = (newValue: string) => {
    onChange?.(newValue)
    onFilterChange?.(name, newValue)
  }

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <Select value={value} onValueChange={handleChange} disabled={disabled}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default ConnectedFilters

