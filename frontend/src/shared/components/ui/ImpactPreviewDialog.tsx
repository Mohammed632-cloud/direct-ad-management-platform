import React from 'react'
import { AlertTriangle, Users, Copy, Save } from 'lucide-react'
import { Button } from './button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog'

interface ImpactPreviewDialogProps {
  isOpen: boolean
  onClose: () => void
  affectedProductsCount: number
  affectedProducts: string[]
  scheduleName: string
  onUpdateAll: () => void
  onCreateCopy: () => void
  isLoading?: boolean
}

const ImpactPreviewDialog: React.FC<ImpactPreviewDialogProps> = ({
  isOpen,
  onClose,
  affectedProductsCount,
  affectedProducts,
  scheduleName,
  onUpdateAll,
  onCreateCopy,
  isLoading = false
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-amber-800">
            <AlertTriangle className="h-5 w-5" />
            Schedule Sharing Impact
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Impact Summary */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Users className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-amber-800 mb-1">
                  This change will affect {affectedProductsCount} other product{affectedProductsCount > 1 ? 's' : ''}
                </p>
                <p className="text-amber-700">
                  Schedule "{scheduleName}" is shared across multiple products.
                </p>
              </div>
            </div>
          </div>

          {/* Affected Products List */}
          {affectedProducts.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-gray-900">Affected Products:</h4>
              <div className="bg-gray-50 rounded-lg p-3 max-h-32 overflow-y-auto">
                <ul className="text-sm text-gray-700 space-y-1">
                  {affectedProducts.map((product, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0" />
                      {product}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-2">
              {/* Update All Option */}
              <Button
                onClick={onUpdateAll}
                disabled={isLoading}
                className="w-full justify-start h-auto p-3 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <div className="flex items-start gap-3">
                  <Save className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium">Update All Products</div>
                    <div className="text-xs text-blue-100 mt-0.5">
                      Apply changes to all {affectedProductsCount + 1} products using this schedule
                    </div>
                  </div>
                </div>
              </Button>

              {/* Create Copy Option */}
              <Button
                onClick={onCreateCopy}
                disabled={isLoading}
                variant="outline"
                className="w-full justify-start h-auto p-3 border-gray-300 hover:bg-gray-50"
              >
                <div className="flex items-start gap-3">
                  <Copy className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">Create Copy for This Product</div>
                    <div className="text-xs text-gray-600 mt-0.5">
                      Make changes only to this product, leave others unchanged
                    </div>
                  </div>
                </div>
              </Button>
            </div>

            {/* Cancel Button */}
            <Button
              onClick={onClose}
              variant="ghost"
              disabled={isLoading}
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ImpactPreviewDialog