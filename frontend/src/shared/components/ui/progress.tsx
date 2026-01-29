import * as React from "react"
import { cn } from "@/shared/utils/cn"

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
  className?: string
  indicatorStyle?: React.CSSProperties
  indicatorClassName?: string
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, indicatorStyle, indicatorClassName, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative h-4 w-full overflow-hidden rounded-full bg-gray-200",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full bg-ocean-600 transition-all duration-300 ease-in-out",
          indicatorClassName
        )}
        style={{ 
          width: `${Math.max(0, Math.min(100, value))}%`,
          ...indicatorStyle
        }}
      />
    </div>
  )
)

Progress.displayName = "Progress"

export { Progress }