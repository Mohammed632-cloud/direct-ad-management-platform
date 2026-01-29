import React from 'react'
import { AlertTriangle, Info, CheckCircle, AlertCircle } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog'
import { Button } from './button'

export interface ConfirmationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  onCancel?: () => void
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info' | 'success'
  confirmButtonVariant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
}

const variantConfig = {
  danger: {
    icon: AlertCircle,
    iconColor: 'text-red-600',
    iconBgColor: 'bg-red-100',
    titleColor: 'text-red-900',
    descriptionColor: 'text-red-700',
  },
  warning: {
    icon: AlertTriangle,
    iconColor: 'text-amber-600',
    iconBgColor: 'bg-amber-100',
    titleColor: 'text-amber-900',
    descriptionColor: 'text-amber-700',
  },
  info: {
    icon: Info,
    iconColor: 'text-blue-600',
    iconBgColor: 'bg-blue-100',
    titleColor: 'text-blue-900',
    descriptionColor: 'text-blue-700',
  },
  success: {
    icon: CheckCircle,
    iconColor: 'text-green-600',
    iconBgColor: 'bg-green-100',
    titleColor: 'text-green-900',
    descriptionColor: 'text-green-700',
  },
}

/**
 * Professional confirmation dialog component
 * 
 * Features:
 * - Follows design token standards
 * - Multiple variants (danger, warning, info, success)
 * - Accessible and keyboard-friendly
 * - Customizable button text and styling
 * 
 * @example
 * ```tsx
 * <ConfirmationDialog
 *   open={isOpen}
 *   onOpenChange={setIsOpen}
 *   onConfirm={handleConfirm}
 *   title="Regenerate Schedule?"
 *   description="This will regenerate all schedule items..."
 *   variant="warning"
 *   confirmText="Regenerate"
 * />
 * ```
 */
export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  open,
  onOpenChange,
  onConfirm,
  onCancel,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'warning',
  confirmButtonVariant,
}) => {
  const config = variantConfig[variant]
  const Icon = config.icon

  // Determine confirm button variant based on dialog variant
  const defaultConfirmVariant = variant === 'danger' ? 'destructive' : 'default'
  const effectiveConfirmVariant = confirmButtonVariant || defaultConfirmVariant

  const handleConfirm = () => {
    onConfirm()
    onOpenChange(false)
  }

  const handleCancel = () => {
    onCancel?.()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <div className={`flex-shrink-0 rounded-full p-3 ${config.iconBgColor}`}>
              <Icon className={`h-6 w-6 ${config.iconColor}`} />
            </div>
            <div className="flex-1 pt-1">
              <DialogTitle className={`text-xl font-semibold mb-2 ${config.titleColor}`}>
                {title}
              </DialogTitle>
              <DialogDescription className={`text-base leading-relaxed ${config.descriptionColor}`}>
                {description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <DialogFooter className="mt-6 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="min-w-[100px]"
          >
            {cancelText}
          </Button>
          <Button
            type="button"
            variant={effectiveConfirmVariant}
            onClick={handleConfirm}
            className="min-w-[100px]"
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ConfirmationDialog

