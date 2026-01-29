import { SimpleSelect } from "./SimpleSelect"

/**
 * Dropdown for selecting a single sales rep
 */
export const RepDropdown = ({ value, onChange, ...props }: any) => {
  // Mock data - should be replaced with actual data from API
  const salesReps = [
    { value: 'all', label: 'All Sales Reps' },
    { value: '1', label: 'John Doe' },
    { value: '2', label: 'Jane Smith' },
    { value: '3', label: 'Bob Johnson' },
  ]

  return (
    <SimpleSelect
      options={salesReps}
      value={value}
      onChange={onChange}
      placeholder="Select a sales rep..."
      {...props}
    />
  )
}

export default RepDropdown

