import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import { cn } from "../../utils/cn"

// Radix primitives re-exports
const TooltipProvider = TooltipPrimitive.Provider
const TooltipRootBase = TooltipPrimitive.Root
const TooltipTrigger = TooltipPrimitive.Trigger

// Themed content
const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> & {
    theme?: "default" | "ocean" | "light" | "dark" | "success" | "warning" | "error"
  }
>(({ className, sideOffset = 4, theme = "default", ...props }, ref) => {
  const themeClasses: Record<string, string> = {
    default: "bg-white text-gray-800 border border-gray-200 shadow-lg",
    ocean: "bg-ocean-800 text-white border border-ocean-600",
    light: "bg-white text-gray-800 border border-gray-200 shadow-lg",
    dark: "bg-gray-900 text-white border border-gray-700",
    success: "bg-green-700 text-white border border-green-600",
    warning: "bg-amber-700 text-white border border-amber-600",
    error: "bg-red-700 text-white border border-red-600",
  }

  return (
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 overflow-hidden rounded-md px-3 py-1.5 text-sm font-medium",
        "backdrop-blur-sm",
        "animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        themeClasses[theme],
        className
      )}
      {...props}
    />
  )
})
TooltipContent.displayName = TooltipPrimitive.Content.displayName

// Dual-purpose Tooltip component:
// - If `content` prop is provided → convenience wrapper
// - Otherwise behaves like Radix Root (for advanced composition)
type WrapperProps = {
  content: React.ReactNode
  children: React.ReactNode
  theme?: "default" | "ocean" | "light" | "dark" | "success" | "warning" | "error"
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  delayDuration?: number
  className?: string
}

type RootProps = React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Root>

function Tooltip(props: WrapperProps | RootProps) {
  if ("content" in props) {
    const {
      content,
      children,
      theme = "default",
      side = "top",
      align = "center",
      delayDuration = 300,
      className,
    } = props as WrapperProps

    return (
      <TooltipProvider>
        <TooltipRoot delayDuration={delayDuration}>
          <TooltipTrigger asChild>{children}</TooltipTrigger>
          <TooltipContent side={side} align={align} theme={theme} className={className}>
            {content}
          </TooltipContent>
        </TooltipRoot>
      </TooltipProvider>
    )
  }

  // Root behavior
  const { children, ...rootProps } = props as RootProps
  return (
    <TooltipProvider>
      <TooltipRootBase {...rootProps}>
        {children}
      </TooltipRootBase>
    </TooltipProvider>
  )
}

// Simple named convenience wrapper for explicit usage
const SimpleTooltip: React.FC<WrapperProps> = (p) => <Tooltip {...p} />

// Export a root that is safe to use without manually adding a Provider
function TooltipRoot(props: RootProps) {
  const { children, ...rest } = props
  return (
    <TooltipProvider>
      <TooltipRootBase {...rest}>
        {children}
      </TooltipRootBase>
    </TooltipProvider>
  )
}

export {
  Tooltip,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
  TooltipContent,
  SimpleTooltip,
}

export default Tooltip