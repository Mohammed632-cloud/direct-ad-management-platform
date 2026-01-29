import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../utils/cn"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-blue-100 text-blue-800 hover:bg-blue-200",
        secondary:
          "border-transparent bg-gray-100 text-gray-800 hover:bg-gray-200",
        destructive:
          "border-transparent bg-red-100 text-red-800 hover:bg-red-200",
        success:
          "border-transparent bg-green-100 text-green-800 hover:bg-green-200",
        warning:
          "border-transparent bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
        info:
          "border-transparent bg-blue-100 text-blue-800 hover:bg-blue-200",
        outline: "text-foreground border-gray-300",
        muted:
          "border-transparent bg-gray-100 text-gray-600 hover:bg-gray-200",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
      },
      shape: {
        default: "rounded-full",
        square: "rounded-md",
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      shape: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode
  removable?: boolean
  onRemove?: () => void
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, shape, icon, removable, onRemove, children, ...props }, ref) => {
    return (
      <div 
        className={cn(badgeVariants({ variant, size, shape }), className)} 
        ref={ref} 
        {...props}
      >
        {icon && (
          <span className="mr-1 h-3 w-3 flex items-center justify-center">
            {icon}
          </span>
        )}
        {children}
        {removable && (
          <button
            onClick={onRemove}
            className="ml-1 h-3 w-3 rounded-full hover:bg-black/20 focus:outline-none focus:ring-1 focus:ring-white/50"
            aria-label="Remove badge"
          >
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>
    )
  }
)
Badge.displayName = "Badge"

// Status Badge - Specialized badge for status indication
interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  status: 'online' | 'offline' | 'busy' | 'away' | 'active' | 'inactive' | 'pending' | 'approved' | 'rejected'
  showDot?: boolean
}

const StatusBadge = React.forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ status, showDot = false, className, children, ...props }, ref) => {
    const getStatusVariant = (status: string) => {
      switch (status) {
        case 'online':
        case 'active':
        case 'approved':
          return 'success'
        case 'offline':
        case 'inactive':
        case 'rejected':
          return 'destructive'
        case 'busy':
        case 'pending':
          return 'warning'
        case 'away':
          return 'info'
        default:
          return 'secondary'
      }
    }

    const getDotColor = (status: string) => {
      switch (status) {
        case 'online':
        case 'active':
        case 'approved':
          return 'bg-green-500'
        case 'offline':
        case 'inactive':
        case 'rejected':
          return 'bg-red-500'
        case 'busy':
        case 'pending':
          return 'bg-yellow-500'
        case 'away':
          return 'bg-blue-500'
        default:
          return 'bg-gray-500'
      }
    }

    return (
      <Badge
        ref={ref}
        variant={getStatusVariant(status)}
        className={className}
        {...props}
      >
        {showDot && (
          <span className={cn("mr-1 h-2 w-2 rounded-full", getDotColor(status))} />
        )}
        {children || status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }
)
StatusBadge.displayName = "StatusBadge"

// Notification Badge - For counts and notifications
interface NotificationBadgeProps extends Omit<BadgeProps, 'children'> {
  count?: number
  max?: number
  showZero?: boolean
}

const NotificationBadge = React.forwardRef<HTMLDivElement, NotificationBadgeProps>(
  ({ count = 0, max = 99, showZero = false, className, ...props }, ref) => {
    if (!showZero && count === 0) return null

    const displayCount = count > max ? `${max}+` : count.toString()

    return (
      <Badge
        ref={ref}
        variant="destructive"
        size="sm"
        className={cn("min-w-[1.5rem] justify-center", className)}
        {...props}
      >
        {displayCount}
      </Badge>
    )
  }
)
NotificationBadge.displayName = "NotificationBadge"

export { Badge, badgeVariants, StatusBadge, NotificationBadge }



