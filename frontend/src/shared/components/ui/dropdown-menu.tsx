import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Button } from './button'
import { Check, ChevronRight, Circle } from 'lucide-react'

interface DropdownMenuProps {
  children: React.ReactNode
}

interface DropdownMenuTriggerProps {
  asChild?: boolean
  children: React.ReactNode
}

interface DropdownMenuContentProps {
  align?: 'start' | 'center' | 'end'
  className?: string
  children: React.ReactNode
  sideOffset?: number
}

interface DropdownMenuItemProps {
  className?: string
  onClick?: () => void
  children: React.ReactNode
  inset?: boolean
  disabled?: boolean

}

interface DropdownMenuLabelProps {
  className?: string
  children: React.ReactNode
  inset?: boolean
}

interface DropdownMenuSeparatorProps {
  className?: string
}

interface DropdownMenuRadioGroupProps {
  value: string
  onValueChange: (value: string) => void
  children: React.ReactNode
}

interface DropdownMenuRadioItemProps {
  value: string
  className?: string
  children: React.ReactNode
}

interface DropdownMenuCheckboxItemProps {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  className?: string
  children: React.ReactNode
}

// Context for dropdown state
const DropdownContext = React.createContext<{
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  radioValue?: string
  onRadioValueChange?: (value: string) => void
}>({
  isOpen: false,
  setIsOpen: () => {}
})

export const DropdownMenu: React.FC<DropdownMenuProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [radioValue, setRadioValue] = useState('')
  const [onRadioValueChange, setOnRadioValueChange] = useState<((value: string) => void) | undefined>()

  return (
    <DropdownContext.Provider value={{ 
      isOpen, 
      setIsOpen, 
      radioValue, 
      onRadioValueChange 
    }}>
      <div className="relative inline-block text-left">
        {children}
      </div>
    </DropdownContext.Provider>
  )
}

export const DropdownMenuTrigger: React.FC<DropdownMenuTriggerProps> = ({ 
  asChild = false, 
  children 
}) => {
  const { isOpen, setIsOpen } = React.useContext(DropdownContext)
  
  if (asChild) {
    return React.cloneElement(children as React.ReactElement, {
      onClick: () => setIsOpen(!isOpen),
      'data-dropdown-trigger': true
    })
  }

  return (
    <Button onClick={() => setIsOpen(!isOpen)} data-dropdown-trigger>
      {children}
    </Button>
  )
}

export const DropdownMenuContent: React.FC<DropdownMenuContentProps> = ({ 
  align = 'start', 
  className = '', 
  children,
  sideOffset = 4
}) => {
  const { isOpen, setIsOpen } = React.useContext(DropdownContext)
  const contentRef = useRef<HTMLDivElement>(null)
  const [triggerRect, setTriggerRect] = useState<DOMRect | null>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const updateTriggerPosition = () => {
      // Find the most recently clicked trigger element by looking for the one that was just clicked
      // We'll use a small delay to ensure the click event has been processed
      const findTrigger = () => {
        const triggers = document.querySelectorAll('[data-dropdown-trigger="true"]')
        let mostRecentTrigger: HTMLElement | null = null
        
        // Look for the trigger that's currently focused or was recently clicked
        for (const trigger of triggers) {
          const element = trigger as HTMLElement
          if (document.activeElement === element || element.matches(':hover')) {
            mostRecentTrigger = element
            break
          }
        }
        
        // If no focused/hovered trigger, use the last one in the DOM (most likely to be the one that was clicked)
        if (!mostRecentTrigger && triggers.length > 0) {
          mostRecentTrigger = triggers[triggers.length - 1] as HTMLElement
        }
        
        if (mostRecentTrigger) {
          const rect = mostRecentTrigger.getBoundingClientRect()
          setTriggerRect(rect)
        }
      }
      
      findTrigger()
    }

    if (isOpen) {
      // Small delay to ensure click event has been processed
      setTimeout(updateTriggerPosition, 0)
      
      // Update position on scroll to keep dropdown aligned with trigger
      window.addEventListener('scroll', updateTriggerPosition, true)
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      window.removeEventListener('scroll', updateTriggerPosition, true)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, setIsOpen])

  if (!isOpen) return null

  const alignmentClasses = {
    start: 'left-0',
    center: 'left-1/2 transform -translate-x-1/2',
    end: 'right-0'
  }

  return (
    <div
      ref={contentRef}
      className={`absolute z-50 mt-2 min-w-[8rem] overflow-hidden rounded-md border border-slate-200 bg-white p-1 shadow-lg ${alignmentClasses[align]} ${className}`}
    >
      {children}
    </div>
  )

  return createPortal(contentElement, document.body)
}

export const DropdownMenuItem: React.FC<DropdownMenuItemProps> = ({ 
  className = '', 
  onClick, 
  children,
  inset,
  disabled = false
}) => {
  const { setIsOpen } = React.useContext(DropdownContext)
  
  const handleClick = (event: React.MouseEvent) => {
    if (disabled) return
    
    event.preventDefault()
    event.stopPropagation()
    
    onClick?.()
    setIsOpen(false)
  }

  return (
    <div
      className={`relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-slate-100 focus:bg-slate-100 transition-colors ${disabled 
        ? 'opacity-50 cursor-not-allowed' 
        : 'cursor-pointer hover:bg-slate-100 focus:bg-slate-100'
      } ${inset ? 'pl-8' : ''} ${className}`}
      onClick={handleClick}
    >
      {children}
    </div>
  )
}

export const DropdownMenuCheckboxItem: React.FC<DropdownMenuCheckboxItemProps> = ({ checked = false, onCheckedChange, className = '', children }) => {
  const [isChecked, setIsChecked] = useState(checked)

  const toggle = () => {
    const nv = !isChecked
    setIsChecked(nv)
    onCheckedChange?.(nv)
  }

  return (
    <div
      className={`relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-slate-100 focus:bg-slate-100 transition-colors ${className}`}
      onClick={toggle}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {isChecked ? <Check className="h-4 w-4" /> : null}
      </span>
      {children}
    </div>
  )
}

export const DropdownMenuLabel: React.FC<DropdownMenuLabelProps> = ({ className = '', children, inset }) => {
  return (
    <div className={`px-2 py-1.5 text-sm font-semibold ${inset ? 'pl-8' : ''} ${className}`}>
      {children}
    </div>
  )
}

export const DropdownMenuSeparator: React.FC<DropdownMenuSeparatorProps> = ({ 
  className = '' 
}) => {
  return <div className={`-mx-1 my-1 h-px bg-slate-200 ${className}`} />
}

export const DropdownMenuRadioGroup: React.FC<DropdownMenuRadioGroupProps> = ({ 
  value, 
  onValueChange, 
  children 
}) => {
  const context = React.useContext(DropdownContext)
  
  // Update context with radio group state
  React.useEffect(() => {
    context.radioValue = value
    context.onRadioValueChange = onValueChange
  }, [value, onValueChange])

  return <>{children}</>
}

export const DropdownMenuRadioItem: React.FC<DropdownMenuRadioItemProps> = ({ 
  value, 
  className = '', 
  children 
}) => {
  const { radioValue, onRadioValueChange, setIsOpen } = React.useContext(DropdownContext)
  const isSelected = radioValue === value

  const handleClick = () => {
    onRadioValueChange?.(value)
    setIsOpen(false)
  }

  return (
    <div
      className={`
        relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none
        hover:bg-slate-100 focus:bg-slate-100 transition-colors
        ${isSelected ? 'bg-ocean-50 text-ocean-900' : ''}
        ${className}
      `}
      onClick={handleClick}
    >
      <div className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {isSelected && <Circle className="h-2 w-2 fill-current" />}
      </div>
      {children}
    </div>
  )
}

// Simple grouping wrapper
export const DropdownMenuGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div>{children}</div>
)

// Portal shim (kept simple for shared lib)
export const DropdownMenuPortal: React.FC<{ children: React.ReactNode }> = ({ children }) => <>{children}</>

// Sub menu implementation (minimal)
const SubContext = React.createContext<{ open: boolean; setOpen: (open: boolean) => void } | null>(null)

export const DropdownMenuSub: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [open, setOpen] = useState(false)
  return (
    <SubContext.Provider value={{ open, setOpen }}>
      <div className="relative">{children}</div>
    </SubContext.Provider>
  )
}

export const DropdownMenuSubTrigger = React.forwardRef<HTMLDivElement, DropdownMenuItemProps>(
  ({ className = '', inset, children, onClick }, ref) => {
    const sub = React.useContext(SubContext)
    const toggle = () => sub?.setOpen(!sub.open)
    return (
      <div
        ref={ref as any}
        className={`flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-slate-100 transition-colors ${inset ? 'pl-8' : ''} ${className}`}
        onClick={(e) => {
          onClick?.()
          toggle()
        }}
      >
        {children}
        <ChevronRight className="ml-auto h-4 w-4" />
      </div>
    )
  }
)

export const DropdownMenuSubContent = React.forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  ({ className = '', children }, ref) => {
    const sub = React.useContext(SubContext)
    if (!sub?.open) return null
    return (
      <div
        ref={ref}
        className={`absolute top-0 left-full ml-1 z-50 min-w-[8rem] overflow-hidden rounded-md border border-slate-200 bg-white p-1 shadow-lg ${className}`}
      >
        {children}
      </div>
    )
  }
)

export const DropdownMenuShortcut: React.FC<React.HTMLAttributes<HTMLSpanElement>> = ({ className = '', ...props }) => (
  <span className={`ml-auto text-xs tracking-widest opacity-60 ${className}`} {...props} />
)