import * as React from "react"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  modal?: boolean; // Use compact modal styling
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", modal = false, ...props }, ref) => {
    const baseClass = modal ? 'form-field-modal' : 'form-field-base';
    return (
      <textarea
        className={`${baseClass} w-full px-3 py-2 text-sm border rounded-md focus:outline-none 
            bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500 ${className}`}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }