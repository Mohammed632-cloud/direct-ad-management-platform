import React, { useState, useCallback, useMemo } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog'
import { Button } from './button'
import { Badge } from './badge'
import { GradientTabBar } from './GradientTabBar'
import { Calendar, Database, Link2, Search, Check } from 'lucide-react'
import { Checkbox } from './checkbox'
import { Input } from './input'
import { SimpleMultiSelect } from './SimpleMultiSelect'

interface Product {
  id: string
  name: string
  type: string
  category: string
  currentSchedules?: string[]
  currentAssetSchedules?: string[]
}

interface Schedule {
  id: string
  name: string
  type: 'product' | 'asset'
  description?: string
  frequency: string
  isActive: boolean
  linkedProducts?: number
  productType?: string
}

interface ProductScheduleAssignmentProps {
  isOpen: boolean
  onClose: () => void
  selectedProducts: Product[]
  onSuccess: (result: any) => void
}

// Mock data - in real implementation, these would come from API calls
const MOCK_PRODUCT_SCHEDULES: Schedule[] = [
  { id: 'ps1', name: 'Monthly Magazine Schedule', type: 'product', description: 'Standard monthly publication schedule', frequency: 'Monthly', isActive: true, linkedProducts: 15, productType: 'Magazine' },
  { id: 'ps2', name: 'Quarterly Newsletter Schedule', type: 'product', description: 'Quarterly newsletter publication timeline', frequency: 'Quarterly', isActive: true, linkedProducts: 8, productType: 'Newsletter' },
  { id: 'ps3', name: 'Weekly Digital Schedule', type: 'product', description: 'Weekly digital content schedule', frequency: 'Weekly', isActive: true, linkedProducts: 22, productType: 'Digital' },
  { id: 'ps4', name: 'Annual Report Schedule', type: 'product', description: 'Annual report publication schedule', frequency: 'Yearly', isActive: true, linkedProducts: 3, productType: 'Report' },
  { id: 'ps5', name: 'Bi-weekly Blog Schedule', type: 'product', description: 'Bi-weekly blog publication schedule', frequency: 'Bi-weekly', isActive: false, linkedProducts: 12, productType: 'Digital' },
  { id: 'ps6', name: 'Daily News Schedule', type: 'product', description: 'Daily news publication schedule', frequency: 'Daily', isActive: true, linkedProducts: 45, productType: 'News' },
  { id: 'ps7', name: 'Weekly Magazine Schedule', type: 'product', description: 'Weekly magazine publication schedule', frequency: 'Weekly', isActive: true, linkedProducts: 28, productType: 'Magazine' },
  { id: 'ps8', name: 'Monthly Newsletter Schedule', type: 'product', description: 'Monthly newsletter schedule', frequency: 'Monthly', isActive: true, linkedProducts: 19, productType: 'Newsletter' },
  { id: 'ps9', name: 'Seasonal Catalog Schedule', type: 'product', description: 'Seasonal catalog publication', frequency: 'Quarterly', isActive: true, linkedProducts: 6, productType: 'Catalog' },
  { id: 'ps10', name: 'Weekly Report Schedule', type: 'product', description: 'Weekly business report schedule', frequency: 'Weekly', isActive: true, linkedProducts: 11, productType: 'Report' }
]

const MOCK_ASSET_SCHEDULES: Schedule[] = [
  { id: 'as1', name: 'Photography Asset Schedule', type: 'asset', description: 'Photography and image asset management', frequency: 'Monthly', isActive: true, linkedProducts: 18, productType: 'Photography' },
  { id: 'as2', name: 'Video Production Schedule', type: 'asset', description: 'Video content production timeline', frequency: 'Weekly', isActive: true, linkedProducts: 9, productType: 'Video' },
  { id: 'as3', name: 'Graphic Design Schedule', type: 'asset', description: 'Graphic design asset creation schedule', frequency: 'Bi-weekly', isActive: true, linkedProducts: 25, productType: 'Design' },
  { id: 'as4', name: 'Content Review Schedule', type: 'asset', description: 'Content review and approval process', frequency: 'Weekly', isActive: true, linkedProducts: 31, productType: 'Editorial' },
  { id: 'as5', name: 'Translation Schedule', type: 'asset', description: 'Multi-language translation schedule', frequency: 'Monthly', isActive: false, linkedProducts: 7, productType: 'Translation' },
  { id: 'as6', name: 'Audio Production Schedule', type: 'asset', description: 'Audio content production schedule', frequency: 'Weekly', isActive: true, linkedProducts: 14, productType: 'Audio' },
  { id: 'as7', name: 'Illustration Schedule', type: 'asset', description: 'Custom illustration creation schedule', frequency: 'Bi-weekly', isActive: true, linkedProducts: 16, productType: 'Design' },
  { id: 'as8', name: 'Copy Editing Schedule', type: 'asset', description: 'Copy editing and proofreading schedule', frequency: 'Daily', isActive: true, linkedProducts: 52, productType: 'Editorial' }
]

export const ProductScheduleAssignmentDialog: React.FC<ProductScheduleAssignmentProps> = ({
  isOpen,
  onClose,
  selectedProducts,
  onSuccess
}) => {
  const [activeTab, setActiveTab] = useState<'product-schedules' | 'asset-schedules'>('product-schedules')
  const [selectedSchedule, setSelectedSchedule] = useState<string>('')
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [showInactive, setShowInactive] = useState(false)
  const [productSearchQuery, setProductSearchQuery] = useState('')
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<'name' | 'type' | 'category'>('type')

  // Products are pre-selected by the parent; mirror them here
  React.useEffect(() => {
    setSelectedProductIds(selectedProducts.map(p => p.id))
  }, [selectedProducts])

  // Get available schedules for dropdown
  const availableSchedules = useMemo(() => {
    const schedules = activeTab === 'product-schedules' ? MOCK_PRODUCT_SCHEDULES : MOCK_ASSET_SCHEDULES
    return schedules.filter(schedule => showInactive || schedule.isActive)
  }, [activeTab, showInactive])

  // Get selected schedule details
  const selectedScheduleDetails = useMemo(() => {
    return availableSchedules.find(s => s.id === selectedSchedule)
  }, [availableSchedules, selectedSchedule])

  // Get available product types for filtering
  const availableProductTypes = useMemo(() => {
    const types = [...new Set(selectedProducts.map(p => p.type).filter(Boolean))]
    return types.sort().map(type => ({ value: type, label: type }))
  }, [selectedProducts])

  // Get filtered and sorted products
  const filteredProducts = useMemo(() => {
    const filtered = selectedProducts.filter(product => {
      const matchesSearch = product.customerName.toLowerCase().includes(productSearchQuery.toLowerCase())
      const matchesProductType = selectedProductTypes.length === 0 || selectedProductTypes.includes(product.type)
      return matchesSearch && matchesProductType
    })

    // Sort the filtered results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'type':
          return a.type.localeCompare(b.type)
        case 'category':
          return a.category.localeCompare(b.category)
        case 'name':
        default:
          return a.customerName.localeCompare(b.customerName)
      }
    })

    return filtered
  }, [selectedProducts, productSearchQuery, selectedProductTypes, sortBy])

  // Calculate assignment impact
  const assignmentImpact = useMemo(() => {
    if (!selectedSchedule || selectedProductIds.length === 0) return null

    // Calculate existing assignments that would be affected
    let existingAssignments = 0
    selectedProductIds.forEach(productId => {
      const product = selectedProducts.find(p => p.id === productId)
      if (product) {
        const currentSchedules = activeTab === 'product-schedules' 
          ? (product.currentSchedules || [])
          : (product.currentAssetSchedules || [])
        
        if (currentSchedules.includes(selectedSchedule)) {
          existingAssignments++
        }
      }
    })

    return {
      productsAffected: selectedProductIds.length,
      schedulesToAssign: 1,
      totalNewAssignments: selectedProductIds.length,
      existingAssignments,
      willReplaceExisting: existingAssignments > 0
    }
  }, [selectedSchedule, selectedProductIds, selectedProducts, activeTab])

  const handleProductToggle = useCallback((productId: string) => {
    setSelectedProductIds(prev => 
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }, [])

  const handleSelectAllProducts = useCallback(() => {
    const allIds = filteredProducts.map(p => p.id)
    setSelectedProductIds(allIds)
  }, [filteredProducts])

  const handleClearAllProducts = useCallback(() => {
    setSelectedProductIds([])
  }, [])

  const handleExecuteAssignment = useCallback(async () => {
    if (!selectedSchedule || selectedProductIds.length === 0) return

    setIsProcessing(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      const result = {
        successful: selectedProductIds.length,
        failed: 0,
        errors: [],
        schedulesAssigned: 1,
        totalAssignments: assignmentImpact?.totalNewAssignments || 0,
        scheduleType: activeTab,
        scheduleName: selectedScheduleDetails?.customerName
      }

      if (onSuccess) {
        onSuccess(result)
      }

      // Auto-close after success
      setTimeout(() => {
        onClose()
      }, 1500)

    } catch (error: unknown) {
      console.error('Schedule assignment failed:', error)
    } finally {
      setIsProcessing(false)
    }
  }, [selectedSchedule, selectedProductIds, assignmentImpact, activeTab, selectedScheduleDetails, onSuccess, onClose])

  const canExecute = !!selectedSchedule && selectedProducts.length > 0 && !isProcessing

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center gap-2">
            <Link2 className="h-5 w-5 text-ocean-600" />
            Assign Schedule to Products
            <Badge variant="outline" className="ml-2">
              {selectedProducts.length} products available
            </Badge>
          </DialogTitle>
          <div className="mt-2 text-sm text-gray-600">
            <p className="mb-1">Follow these steps to assign a schedule to your selected products:</p>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-4 h-4 bg-ocean-100 text-ocean-700 rounded-full flex items-center justify-center text-xs font-medium">1</span>
                Choose schedule type (Product or Asset)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-4 h-4 bg-ocean-100 text-ocean-700 rounded-full flex items-center justify-center text-xs font-medium">2</span>
                Select a specific schedule
              </span>
              <span className="flex items-center gap-1">
                <span className="w-4 h-4 bg-ocean-100 text-ocean-700 rounded-full flex items-center justify-center text-xs font-medium">3</span>
                Confirm assignment to selected products
              </span>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 flex flex-col overflow-hidden">
          <GradientTabBar
            tabs={[
              {
                id: 'product-schedules',
                label: 'Product Schedules',
                icon: Calendar,
                disabled: isProcessing
              },
              {
                id: 'asset-schedules',
                label: 'Asset Management Schedules',
                icon: Database,
                disabled: isProcessing
              }
            ]}
            activeTab={activeTab}
            onTabChange={(tabId) => {
              setActiveTab(tabId as 'product-schedules' | 'asset-schedules')
              setSelectedSchedule('') // Clear schedule selection when switching tabs
              setSelectedProductIds([]) // Clear product selection when switching tabs
            }}
            className="flex-shrink-0"
          />

          {activeTab === 'product-schedules' && (
            <div className="flex-1 flex flex-col overflow-hidden mt-4">
            {/* Step 1: Select Schedule */}
            <div className="flex-shrink-0 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-ocean-600" />
                  <div>
                    <span className="text-sm font-medium text-gray-700">Step 1: Select Product Schedule</span>
                    <p className="text-xs text-gray-500 mt-0.5">Choose the publication or content schedule to assign to your products</p>
                  </div>
                </div>
                <label className="flex items-center space-x-2 cursor-pointer whitespace-nowrap ml-auto">
                  <Checkbox
                    checked={showInactive}
                    onCheckedChange={(checked) => setShowInactive(!!checked)}
                    className="data-[state=checked]:bg-gray-900 data-[state=checked]:border-gray-900 hover:border-gray-400"
                  />
                  <span className="text-sm text-gray-700">Show inactive</span>
                </label>
              </div>

            <div className="flex items-center gap-3">
              <select
                value={selectedSchedule}
                onChange={(e) => {
                  setSelectedSchedule(e.target.value)
                }}
                className="flex-1 h-9 px-3 text-sm border border-gray-300 rounded-md focus:border-ocean-500 focus:outline-none bg-white"
                disabled={isProcessing}
              >
                <option value="">Choose a schedule from the list below...</option>
                {availableSchedules.map(schedule => (
                  <option key={schedule.id} value={schedule.id}>
                    {schedule.customerName} ({schedule.frequency})
                    {!schedule.isActive ? ' - Inactive' : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedScheduleDetails && (
              <div className="text-sm text-gray-600">
                Selected: <span className="font-medium text-gray-900">{selectedScheduleDetails.customerName}</span> ({selectedScheduleDetails.frequency})
              </div>
            )}
          </div>

          {/* Step 2: Confirm Products (pre-selected) */}
          <div className="flex-1 flex flex-col overflow-hidden mt-4">
            <div className="p-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">
              {selectedProducts.length} products are already selected. This assignment will apply to those products.
            </div>
          </div>
            </div>
          )}

          {activeTab === 'asset-schedules' && (
            <div className="flex-1 flex flex-col overflow-hidden mt-4">
            {/* Step 1: Select Schedule */}
            <div className="flex-shrink-0 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-ocean-600" />
                  <div>
                    <span className="text-sm font-medium text-gray-700">Step 1: Select Asset Management Schedule</span>
                    <p className="text-xs text-gray-500 mt-0.5">Choose the production or workflow schedule to assign to your products</p>
                  </div>
                </div>
                <label className="flex items-center space-x-2 cursor-pointer whitespace-nowrap ml-auto">
                  <Checkbox
                    checked={showInactive}
                    onCheckedChange={(checked) => setShowInactive(!!checked)}
                    className="data-[state=checked]:bg-gray-900 data-[state=checked]:border-gray-900 hover:border-gray-400"
                  />
                  <span className="text-sm text-gray-700">Show inactive</span>
                </label>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={selectedSchedule}
                  onChange={(e) => {
                    setSelectedSchedule(e.target.value)
                  }}
                  className="flex-1 h-9 px-3 text-sm border border-gray-300 rounded-md focus:border-ocean-500 focus:outline-none bg-white"
                  disabled={isProcessing}
                >
                  <option value="">Choose an asset management schedule from the list below...</option>
                  {availableSchedules.map(schedule => (
                    <option key={schedule.id} value={schedule.id}>
                      {schedule.customerName} ({schedule.frequency})
                      {!schedule.isActive ? ' - Inactive' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {selectedScheduleDetails && (
                <div className="text-sm text-gray-600">
                  Selected: <span className="font-medium text-gray-900">{selectedScheduleDetails.customerName}</span> ({selectedScheduleDetails.frequency})
                </div>
              )}
            </div>

            {/* Step 2: Select Products */}
            <div className="flex-1 flex flex-col overflow-hidden mt-4">
              {!selectedSchedule && (
                <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded text-sm text-amber-800">
                  ⚠️ Select a schedule above to enable assignment. You can browse and select products below.
                </div>
              )}
              <div className="flex-1 flex flex-col overflow-hidden mt-4">
                <div className="flex-shrink-0 space-y-3">
                  <div className="flex items-center gap-2">
                    <Link2 className="h-4 w-4 text-ocean-600" />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Step 2: Select Products to Assign</span>
                      <p className="text-xs text-gray-500 mt-0.5">Check the boxes next to products that should follow this schedule</p>
                    </div>
                  </div>

                  {/* Product Filters */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search products..."
                        value={productSearchQuery}
                        onChange={(e) => setProductSearchQuery(e.target.value)}
                        className="pl-10 h-9"
                      />
                    </div>
                    <div className="w-48">
                      <SimpleMultiSelect
                        placeholder="Filter by product type"
                        value={selectedProductTypes}
                        onChange={setSelectedProductTypes}
                        options={availableProductTypes}
                      />
                    </div>
                    <div className="w-40">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as 'name' | 'type' | 'category')}
                        className="w-full h-9 px-3 text-sm border border-gray-300 rounded-md focus:border-ocean-500 focus:outline-none bg-white"
                      >
                        <option value="type">Sort by Type</option>
                        <option value="name">Sort by Name</option>
                        <option value="category">Sort by Category</option>
                      </select>
                    </div>
                  </div>

                  {/* Product Selection Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSelectAllProducts}
                        disabled={isProcessing}
                        className="h-9"
                      >
                        Select All ({filteredProducts.length})
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleClearAllProducts}
                        disabled={isProcessing || selectedProductIds.length === 0}
                        className="h-9"
                      >
                        Clear Selection
                      </Button>
                    </div>
                    {selectedProductIds.length > 0 && (
                      <Badge variant="secondary">
                        {selectedProductIds.length} products selected
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Products List */}
                <div className="flex-1 overflow-y-auto space-y-1 mt-3">
                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Link2 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No products found matching your criteria.</p>
                    </div>
                  ) : (
                    filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className={`p-2 border rounded cursor-pointer transition-colors ${
                          selectedProductIds.includes(product.id)
                            ? 'border-ocean-500 bg-ocean-50'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                        onClick={() => handleProductToggle(product.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <Checkbox
                              checked={selectedProductIds.includes(product.id)}
                              onCheckedChange={() => handleProductToggle(product.id)}
                              onClick={(e) => e.stopPropagation()}
                              className="data-[state=checked]:bg-gray-900 data-[state=checked]:border-gray-900 hover:border-gray-400"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold text-sm text-gray-900 truncate">{product.customerName}</h4>
                                <Badge variant="outline" className="text-xs px-1.5 py-0.5 shrink-0">
                                  {product.type}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span>Category: {product.category}</span>
                                {/* Show current schedule assignments */}
                                {(activeTab as string) === 'product-schedules' && product.currentSchedules && product.currentSchedules.length > 0 && (
                                  <span>{product.currentSchedules.length} schedules assigned</span>
                                )}
                                {activeTab === 'asset-schedules' && product.currentAssetSchedules && product.currentAssetSchedules.length > 0 && (
                                  <span>{product.currentAssetSchedules.length} asset schedules assigned</span>
                                )}
                              </div>
                            </div>
                          </div>
                          {selectedProductIds.includes(product.id) && (
                            <Check className="h-4 w-4 text-ocean-600 flex-shrink-0" />
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            </div>
          )}
        </div>

        {/* Impact Summary - Compact */}
        <div className="flex-shrink-0">
          {assignmentImpact && (
            <div className="text-sm text-gray-600 py-2 border-t">
              Assigning <span className="font-medium text-gray-900">{selectedScheduleDetails?.customerName}</span> to <span className="font-medium text-gray-900">{assignmentImpact.productsAffected}</span> product{assignmentImpact.productsAffected !== 1 ? 's' : ''}
              {assignmentImpact.willReplaceExisting && (
                <span className="ml-2 text-amber-600">⚠️ Will replace existing assignments</span>
              )}
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-3 border-t">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              onClick={handleExecuteAssignment}
              disabled={!canExecute}
              className="bg-ocean-600 hover:bg-ocean-700"
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Assigning Schedule...
                </>
              ) : (
                `Assign to ${selectedProductIds.length} Product${selectedProductIds.length !== 1 ? 's' : ''}`
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ProductScheduleAssignmentDialog