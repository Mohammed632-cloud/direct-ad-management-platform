import * as React from "react"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  modal?: boolean; // Use compact modal styling
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, modal = false, ...props }, ref) => {
    const baseClass = modal ? 'form-field-modal' : 'form-field-base';
    return (
      <input
        type={type}
        className={`${baseClass} 'flex h-10 w-full px-3 text-sm border rounded-md focus:outline-none 
            bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500' ${className || ''}`}
        ref={ref}
        {...props}
        
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
