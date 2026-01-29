import * as React from "react"

const HoverCardContext = React.createContext<{
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}>({ isOpen: false, setIsOpen: () => {} })

const HoverCard = ({ children, ...props }: any) => {
  const [isOpen, setIsOpen] = React.useState(false)
  
  return (
    <HoverCardContext.Provider value={{ isOpen, setIsOpen }}>
      <div className="relative inline-block" {...props}>
        {children}
      </div>
    </HoverCardContext.Provider>
  )
}

const HoverCardTrigger = React.forwardRef<HTMLDivElement, any>(
  ({ children, asChild, ...props }, ref) => {
    const { setIsOpen } = React.useContext(HoverCardContext)
    
    const handleMouseEnter = () => setIsOpen(true)
    const handleMouseLeave = () => setIsOpen(false)
    
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children, {
        ref,
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        ...props
      } as any)
    }
    
    return (
      <div 
        ref={ref} 
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}
      </div>
    )
  }
)
HoverCardTrigger.displayName = "HoverCardTrigger"

const HoverCardContent = React.forwardRef<HTMLDivElement, any>(
  ({ children, className, side = "top", sideOffset = 4, avoidCollisions, ...props }, ref) => {
    const { isOpen } = React.useContext(HoverCardContext)
    
    if (!isOpen) return null
    
    return (
      <div
        ref={ref}
        className={`absolute z-50 w-64 rounded-md border bg-white p-4 shadow-xl outline-none ${className}`}
        style={{
          top: side === "top" ? "auto" : "100%",
          bottom: side === "top" ? "100%" : "auto",
          left: "50%",
          transform: "translateX(-50%)",
          marginTop: side === "bottom" ? `${sideOffset}px` : "0",
          marginBottom: side === "top" ? `${sideOffset}px` : "0",
        }}
        {...props}
      >
        {children}
      </div>
    )
  }
)
HoverCardContent.displayName = "HoverCardContent"

export { HoverCard, HoverCardTrigger, HoverCardContent }

