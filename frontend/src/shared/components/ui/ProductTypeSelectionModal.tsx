/**
 * Product Type Selection Modal
 * Reusable component for selecting product types across features
 * 
 * ARCHITECTURE COMPLIANT:
 * - Moved from features/products to shared/components/ui
 * - Uses only shared components and types
 * - No feature-specific dependencies
 */

import React from 'react';
import { logger } from '@/shared/utils/logger';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/components/ui/dialog';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { ProductType } from '@/shared/types/product';
import { Smartphone, FileText, Calendar, Newspaper, Wrench, CreditCard, PenTool, Clock } from 'lucide-react';

interface ProductTypeSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectType: (productType: ProductType) => void;
}

/**
 * Modal for selecting a product type
 * Displays all available product types with descriptions and key fields
 */
export const ProductTypeSelectionModal: React.FC<ProductTypeSelectionModalProps> = ({
  isOpen,
  onClose,
  onSelectType,
}) => {
  const productTypes = [
    {
      type: ProductType.DIGITAL,
      title: 'Digital Product',
      description: 'Online publications, digital magazines, newsletters',
      icon: <Smartphone className="h-8 w-8 text-blue-500" />,
      color: 'border-blue-200 hover:border-blue-300 hover:bg-blue-50',
      fields: ['Product Name', 'Circulation', 'Schedule', 'Category']
    },
    {
      type: ProductType.EDITORIAL,
      title: 'Editorial Product',
      description: 'Editorial content, articles, blog posts',
      icon: <div className="relative"><FileText className="h-8 w-8 text-green-500" /><PenTool className="h-3 w-3 text-green-600 absolute -bottom-1 -right-1" /></div>,
      color: 'border-green-200 hover:border-green-300 hover:bg-green-50',
      fields: ['Product Name', 'Category', 'Content Type']
    },
    {
      type: ProductType.EVENT,
      title: 'Event Product',
      description: 'Conferences, webinars, workshops',
      icon: <div className="relative"><Calendar className="h-8 w-8 text-purple-500" /><Clock className="h-3 w-3 text-purple-600 absolute -bottom-1 -right-1" /></div>,
      color: 'border-purple-200 hover:border-purple-300 hover:bg-purple-50',
      fields: ['Product Name', 'Event Date', 'Location', 'Category']
    },
    {
      type: ProductType.PRINT,
      title: 'Print Product',
      description: 'Physical magazines, newspapers, brochures',
      icon: <div className="relative"><Newspaper className="h-8 w-8 text-orange-500" /><FileText className="h-3 w-3 text-orange-600 absolute -bottom-1 -right-1" /></div>,
      color: 'border-orange-200 hover:border-orange-300 hover:bg-orange-50',
      fields: ['Product Name', 'Print Specs', 'Circulation', 'Category']
    },
    {
      type: ProductType.SERVICE,
      title: 'Service Product',
      description: 'Consulting, support, professional services',
      icon: <Wrench className="h-8 w-8 text-gray-500" />,
      color: 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
      fields: ['Product Name', 'Service Type', 'Duration', 'Category']
    },
    {
      type: ProductType.SUBSCRIPTION,
      title: 'Subscription Product',
      description: 'Recurring subscription-based products',
      icon: <div className="relative"><CreditCard className="h-8 w-8 text-indigo-500" /><div className="h-3 w-3 text-indigo-600 absolute -bottom-1 -right-1 bg-indigo-600 rounded-full flex items-center justify-center"><div className="h-1 w-1 bg-white rounded-full"></div></div></div>,
      color: 'border-indigo-200 hover:border-indigo-300 hover:bg-indigo-50',
      fields: ['Product Name', 'Billing Cycle', 'Pricing', 'Category']
    },
  ];

  const handleSelectType = (productType: ProductType) => {
    logger.log('ProductTypeSelectionModal - handleSelectType called with:', productType);
    onSelectType(productType);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-ocean-800 text-2xl font-bold">Choose Product Type</DialogTitle>
          <p className="text-gray-600 text-sm">
            Select the type of product you want to create. Each type has specific fields tailored to its needs.
          </p>
        </DialogHeader>
        <div className="grid grid-cols-3 gap-4 mt-6">
          {productTypes.map((productType) => (
            <Card
              key={productType.type}
              className={`cursor-pointer transition-all duration-200 border-2 rounded-lg ${productType.Color} min-h-[200px]`}
              onClick={() => handleSelectType(productType.type)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  {productType.icon}
                  <div>
                    <CardTitle className="text-lg font-bold text-ocean-800">
                      {productType.title}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <CardDescription className="text-sm text-gray-600">
                  {productType.Description}
                </CardDescription>
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-2">Key Fields:</p>
                  <div className="flex flex-wrap gap-1">
                    {productType.fields.map((field, index) => (
                      <span
                        key={index}
                        className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-end mt-6">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="px-6 py-2 text-gray-700 border-gray-300 hover:bg-gray-50"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductTypeSelectionModal;

