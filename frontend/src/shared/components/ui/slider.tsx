import * as React from "react"
import { cn } from "@/shared/utils/cn"

interface SliderProps {
  value?: number[]
  onValueChange?: (value: number[]) => void
  max?: number
  min?: number
  step?: number
  disabled?: boolean
  className?: string
}

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  ({ className, value = [0], onValueChange, max = 100, min = 0, step = 1, disabled = false, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState(value[0] || 0)
    const sliderRef = React.useRef<HTMLDivElement>(null)

    const currentValue = value[0] !== undefined ? value[0] : internalValue
    const percentage = ((currentValue - min) / (max - min)) * 100

    const handleMouseDown = (e: React.MouseEvent) => {
      if (disabled || !sliderRef.current) return

      const rect = sliderRef.current.getBoundingClientRect()
      const updateValue = (clientX: number) => {
        const newPercentage = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
        const newValue = min + (newPercentage / 100) * (max - min)
        const steppedValue = Math.round(newValue / step) * step
        const clampedValue = Math.max(min, Math.min(max, steppedValue))
        
        setInternalValue(clampedValue)
        onValueChange?.([clampedValue])
      }

      updateValue(e.clientX)

      const handleMouseMove = (e: MouseEvent) => updateValue(e.clientX)
      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }

      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex w-full touch-none select-none items-center",
          className
        )}
        {...props}
      >
        <div
          ref={sliderRef}
          className="relative h-2 w-full grow overflow-hidden rounded-full bg-gray-200 cursor-pointer"
          onMouseDown={handleMouseDown}
        >
          <div 
            className="absolute h-full bg-ocean-600 rounded-full"
            style={{ width: `${percentage}%` }}
          />
          <div
            className="absolute block h-5 w-5 rounded-full border-2 border-ocean-600 bg-white shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
            style={{ 
              left: `calc(${percentage}% - 10px)`,
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          />
        </div>
      </div>
    )
  }
)

Slider.displayName = "Slider"

export { Slider }