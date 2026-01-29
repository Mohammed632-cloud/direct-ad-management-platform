import * as React from "react"
import { PowerMultiselect } from "./PowerMultiselect"

/**
 * Multi-select dropdown for sales reps
 */
export const MultiSelectRepDropdown = ({ value, onChange, ...props }: any) => {
  // Mock data - should be replaced with actual data from API
  const salesReps = [
    { value: 'all', label: 'All Sales Reps' },
    { value: '1', label: 'John Doe' },
    { value: '2', label: 'Jane Smith' },
    { value: '3', label: 'Bob Johnson' },
  ]

  return (
    <PowerMultiselect
      options={salesReps}
      value={value}
      onChange={onChange}
      placeholder="Select sales reps..."
      {...props}
    />
  )
}

export default MultiSelectRepDropdown

