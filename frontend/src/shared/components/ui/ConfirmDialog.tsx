import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/shared/components/ui/dialog'
import { Button } from '@/shared/components/ui/button'
import { AlertTriangle, Loader2, Trash2, Copy, Info } from 'lucide-react'

export interface ConfirmDialogProps {
  /** Whether the dialog is open */
  isOpen: boolean
  /** Dialog title */
  title: string
  /** Main message/question */
  message: string
  /** Additional description or details */
  description?: string
  /** Type of confirmation - affects styling and icon */
  type?: 'danger' | 'warning' | 'info'
  /** Text for the confirm button */
  confirmText?: string
  /** Text for the cancel button */
  cancelText?: string
  /** Whether the action is in progress */
  isLoading?: boolean
  /** Error message to display */
  error?: string
  /** Function called when user confirms */
  onConfirm: () => void
  /** Function called when user cancels */
  onCancel: () => void
}

/**
 * Accessible confirmation dialog component
 * Replaces browser confirm() with proper UI and accessibility
 */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  description,
  type = 'danger',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isLoading = false,
  error,
  onConfirm,
  onCancel
}) => {
  const getIcon = () => {
    switch (type) {
      case 'danger':
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />
      default:
        return <AlertTriangle className="h-5 w-5 text-red-500" />
    }
  }

  const getConfirmButtonVariant = () => {
    switch (type) {
      case 'danger':
        return 'destructive' as const
      case 'warning':
        return 'outline' as const
      case 'info':
        return 'default' as const
      default:
        return 'destructive' as const
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onCancel}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getIcon()}
            {title}
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 space-y-4">
          {/* Main message */}
          <p className="text-sm text-gray-700">
            {message}
          </p>

          {/* Additional description */}
          {description && (
            <div className="bg-gray-50 rounded-md p-3">
              <p className="text-sm text-gray-600">
                {description}
              </p>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-red-700 font-medium">Error</p>
                  <p className="text-sm text-red-600 mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Warning for destructive actions */}
          {type === 'danger' && !error && (
            <div className="bg-gray-50 border border-gray-200 rounded-md p-3">
              <p className="text-sm text-gray-700">
                <strong>Warning:</strong> This action cannot be undone.
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          
          <Button
            variant={getConfirmButtonVariant()}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              confirmText
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Convenience components for common use cases

export interface DeleteConfirmDialogProps {
  isOpen: boolean
  itemName: string
  itemType?: string
  isDeleting?: boolean
  error?: string
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Pre-configured delete confirmation dialog
 */
export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  isOpen,
  itemName,
  itemType = 'item',
  isDeleting = false,
  error,
  onConfirm,
  onCancel
}) => (
  <ConfirmDialog
    isOpen={isOpen}
    title={`Delete ${itemType}`}
    message={`Are you sure you want to delete "${itemName}"?`}
    description={`This ${itemType.toLowerCase()} will be permanently removed and cannot be recovered.`}
    type="danger"
    confirmText={isDeleting ? 'Deleting...' : 'Delete'}
    isLoading={isDeleting}
    error={error}
    onConfirm={onConfirm}
    onCancel={onCancel}
  />
)

export interface DuplicateConfirmDialogProps {
  isOpen: boolean
  itemName: string
  itemType?: string
  isDuplicating?: boolean
  error?: string
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Pre-configured duplicate confirmation dialog
 */
export const DuplicateConfirmDialog: React.FC<DuplicateConfirmDialogProps> = ({
  isOpen,
  itemName,
  itemType = 'item',
  isDuplicating = false,
  error,
  onConfirm,
  onCancel
}) => (
  <ConfirmDialog
    isOpen={isOpen}
    title={`Duplicate ${itemType}`}
    message={`Create a copy of "${itemName}"?`}
    description={`A new ${itemType.toLowerCase()} will be created with the same settings as the original.`}
    type="info"
    confirmText={isDuplicating ? 'Creating...' : 'Create Copy'}
    isLoading={isDuplicating}
    error={error}
    onConfirm={onConfirm}
    onCancel={onCancel}
  />
)