# Modal Sizing Component Standards

**Component Name:** 📦 **StandardModal**

## 🚨 MANDATORY IMPLEMENTATION

### ✅ **StandardModal Component**
Create a wrapper component that enforces sizing standards and provides consistent behavior.

```tsx
// src/shared/components/ui/StandardModal.tsx
import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog'
import { Badge } from './badge'
import { cn } from '../../utils/cn'

type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

interface StandardModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  size?: ModalSize
  icon?: React.ReactNode
  badge?: string
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
}

const sizeClasses: Record<ModalSize, string> = {
  sm: 'max-w-md',           // 448px - Simple forms, confirmations
  md: 'max-w-2xl',          // 672px - Standard forms
  lg: 'max-w-4xl',          // 896px - Complex forms, bulk operations
  xl: 'max-w-6xl',          // 1152px - Advanced workflows
  full: 'max-w-7xl'         // 1280px - Data tables, comprehensive views
}

export const StandardModal: React.FC<StandardModalProps> = ({
  isOpen,
  onClose,
  title,
  size = 'lg', // Default to large for most use cases
  icon,
  badge,
  children,
  footer,
  className
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className={cn(
          sizeClasses[size],
          'max-h-[90vh] overflow-hidden',
          'w-full max-w-[calc(100vw-2rem)] mx-4', // Mobile responsive
          `sm:${sizeClasses[size]} sm:mx-auto`, // Desktop sizing
          className
        )}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {icon && <span className="text-ocean-600">{icon}</span>}
            {title}
            {badge && (
              <Badge variant="outline" className="ml-2">
                {badge}
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4 mt-4">
          {children}
        </div>

        {footer && (
          <div className="flex justify-between pt-4 border-t">
            {footer}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
```

## 🎯 **Usage Examples**

### **Simple Confirmation Modal**
```tsx
<StandardModal
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  title="Confirm Deletion"
  size="sm"
  icon={<AlertTriangle className="h-5 w-5" />}
  footer={
    <div className="flex gap-2 ml-auto">
      <Button variant="outline" onClick={() => setShowConfirm(false)}>
        Cancel
      </Button>
      <Button variant="destructive" onClick={handleDelete}>
        Delete
      </Button>
    </div>
  }
>
  <p>Are you sure you want to delete this item? This action cannot be undone.</p>
</StandardModal>
```

### **Standard Form Modal**
```tsx
<StandardModal
  isOpen={showEditForm}
  onClose={() => setShowEditForm(false)}
  title="Edit Product"
  size="md"
  icon={<Edit className="h-5 w-5" />}
  footer={
    <>
      <div className="flex items-center gap-2">
        <Badge variant="outline">Last saved: 2 minutes ago</Badge>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => setShowEditForm(false)}>
          Cancel
        </Button>
        <Button onClick={handleSave} className="bg-ocean-600 hover:bg-ocean-700">
          Save Changes
        </Button>
      </div>
    </>
  }
>
  <ProductForm product={selectedProduct} onSave={handleSave} />
</StandardModal>
```

### **Complex Bulk Operation Modal**
```tsx
<StandardModal
  isOpen={showBulkUpdate}
  onClose={() => setShowBulkUpdate(false)}
  title="Bulk Update Products"
  size="lg" // Default size - perfect for bulk operations
  icon={<Package className="h-5 w-5" />}
  badge={`${selectedItems.length} selected`}
  footer={
    <>
      <div className="flex items-center gap-2">
        {hasEnabledUpdates && (
          <Badge variant="outline">
            {enabledUpdates.length} field{enabledUpdates.length !== 1 ? 's' : ''} selected
          </Badge>
        )}
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => setShowBulkUpdate(false)}>
          Cancel
        </Button>
        <Button 
          onClick={handleExecute}
          disabled={!hasEnabledUpdates}
          className="bg-ocean-600 hover:bg-ocean-700"
        >
          Update {selectedItems.length} Products
        </Button>
      </div>
    </>
  }
>
  <Tabs value={activeTab} onValueChange={setActiveTab}>
    <TabsList className="grid w-full grid-cols-3">
      <TabsTrigger value="fields">Fields</TabsTrigger>
      <TabsTrigger value="preview">Preview</TabsTrigger>
      <TabsTrigger value="progress">Progress</TabsTrigger>
    </TabsList>
    
    <TabsContent value="fields" className="space-y-4">
      {/* Field configuration content */}
    </TabsContent>
    
    <TabsContent value="preview" className="space-y-4">
      {/* Preview content */}
    </TabsContent>
    
    <TabsContent value="progress" className="space-y-4">
      {/* Progress content */}
    </TabsContent>
  </Tabs>
</StandardModal>
```

### **Advanced Workflow Modal**
```tsx
<StandardModal
  isOpen={showAdvancedWorkflow}
  onClose={() => setShowAdvancedWorkflow(false)}
  title="Schedule Generator Wizard"
  size="xl"
  icon={<Calendar className="h-5 w-5" />}
  badge={`Step ${currentStep} of ${totalSteps}`}
  footer={
    <>
      <div className="flex items-center gap-2">
        <Badge variant="outline">Auto-save enabled</Badge>
      </div>
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          onClick={handlePrevious}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        <Button 
          onClick={handleNext}
          className="bg-ocean-600 hover:bg-ocean-700"
        >
          {currentStep === totalSteps ? 'Finish' : 'Next'}
        </Button>
      </div>
    </>
  }
>
  <div className="grid grid-cols-3 gap-6">
    <div className="col-span-2">
      {/* Main workflow content */}
      <WizardStep step={currentStep} />
    </div>
    <div className="border-l pl-6">
      {/* Sidebar with progress, help, etc. */}
      <WizardSidebar currentStep={currentStep} />
    </div>
  </div>
</StandardModal>
```

### **Full-Width Data Modal**
```tsx
<StandardModal
  isOpen={showDataView}
  onClose={() => setShowDataView(false)}
  title="Product Comparison View"
  size="full"
  icon={<Table className="h-5 w-5" />}
  badge={`${products.length} products`}
  footer={
    <>
      <div className="flex items-center gap-2">
        <Badge variant="outline">Showing {visibleProducts} of {totalProducts}</Badge>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={handleExport}>
          Export Data
        </Button>
        <Button onClick={() => setShowDataView(false)}>
          Close
        </Button>
      </div>
    </>
  }
>
  <EnhancedDataTable
    data={products}
    columns={comparisonColumns}
    enableSorting
    enableFiltering
    enableSelection
  />
</StandardModal>
```

## 🔧 **Size Selection Helper**

### **Decision Tree Component**
```tsx
// Helper function to determine modal size
export const getRecommendedModalSize = (contentType: string, itemCount?: number): ModalSize => {
  switch (contentType) {
    case 'confirmation':
    case 'alert':
    case 'simple-form':
      return 'sm'
    
    case 'edit-form':
    case 'settings':
    case 'profile':
      return 'md'
    
    case 'bulk-operation':
    case 'complex-form':
    case 'multi-step':
      return 'lg'
    
    case 'advanced-workflow':
    case 'wizard':
    case 'comparison':
      return 'xl'
    
    case 'data-table':
    case 'dashboard':
    case 'comprehensive-view':
      return 'full'
    
    default:
      // Smart defaults based on item count
      if (itemCount && itemCount > 50) return 'full'
      if (itemCount && itemCount > 10) return 'xl'
      return 'lg' // Safe default
  }
}

// Usage
const modalSize = getRecommendedModalSize('bulk-operation', selectedItems.length)
```

## 📱 **Mobile Optimization**

### **Responsive Behavior**
```tsx
// The StandardModal automatically handles responsive behavior:

// Mobile (< 640px)
className="w-full max-w-[calc(100vw-2rem)] mx-4 max-h-[85vh]"

// Tablet (640px - 1024px)  
className="sm:max-w-4xl sm:mx-auto sm:max-h-[90vh]"

// Desktop (> 1024px)
className="lg:max-w-4xl lg:max-h-[90vh]"
```

### **Mobile-Specific Adjustments**
```tsx
// For mobile, consider using a different approach for very large modals
const isMobile = window.innerWidth < 640

if (isMobile && size === 'full') {
  // Consider using a full-screen overlay instead
  return <FullScreenOverlay>{children}</FullScreenOverlay>
}
```

## 🎨 **Styling Standards**

### **Required Classes**
```css
/* Modal content area */
.modal-content-area {
  @apply flex-1 overflow-y-auto space-y-4 mt-4;
}

/* Modal footer */
.modal-footer {
  @apply flex justify-between pt-4 border-t;
}

/* Modal header with icon */
.modal-header-with-icon {
  @apply flex items-center gap-2;
}

/* Modal badge */
.modal-badge {
  @apply ml-2;
}
```

## 📋 **Implementation Checklist**

### **For New Modals**
- [ ] **Use StandardModal component** - Don't use raw Dialog
- [ ] **Choose appropriate size** - Use decision tree helper
- [ ] **Include proper icon** - Visual consistency
- [ ] **Add badge if relevant** - Item counts, status indicators
- [ ] **Structure footer properly** - Info left, actions right
- [ ] **Test on mobile** - Ensure responsive behavior works
- [ ] **Validate no scrolling** - Content should fit within modal

### **For Existing Modals**
- [ ] **Audit current sizing** - Document what's currently used
- [ ] **Migrate to StandardModal** - Replace custom implementations
- [ ] **Update size classes** - Use standard size categories
- [ ] **Test all breakpoints** - Mobile, tablet, desktop
- [ ] **Verify accessibility** - Focus management, keyboard navigation

## 🚀 **Migration Strategy**

### **Phase 1: Create StandardModal Component**
1. Create the StandardModal component
2. Add to design system documentation
3. Create usage examples and tests

### **Phase 2: Migrate High-Traffic Modals**
1. ProductBulkUpdateDialog (already good size)
2. AddMultipleItemsDialog (already good size)  
3. Product creation/editing modals
4. User management modals

### **Phase 3: Migrate Remaining Modals**
1. Settings and configuration modals
2. Confirmation dialogs
3. Data export/import modals
4. Advanced workflow modals

### **Phase 4: Enforce Standards**
1. Add linting rules to prevent raw Dialog usage
2. Update documentation and training materials
3. Code review checklist updates
4. Automated testing for modal sizing

---

**REMEMBER**: The StandardModal component enforces consistent sizing, responsive behavior, and proper structure. Use it for all new modals and migrate existing ones progressively.