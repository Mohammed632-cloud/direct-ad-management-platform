# Column Picker Side Panel Design Patterns

Comprehensive design patterns for column picker side panels that provide intuitive column management with saved views, drag-and-drop reordering, and bulk operations in a space-efficient interface.

## Design Principles

### User Experience
- **Progressive Disclosure**: Start with saved views, expand to detailed column management
- **Visual Hierarchy**: Clear separation between global and personal views
- **Efficient Workflow**: Minimal clicks to achieve common tasks
- **Contextual Actions**: Relevant operations based on current state
- **Persistent State**: Remember user preferences and view selections

### Visual Consistency
- **Color-Coded Sections**: Distinct colors for global (blue) vs personal (purple) views
- **Minimal List Design**: Clean, compact interface with subtle interactions
- **Status Indicators**: Clear visual feedback for active states and loading
- **Action Accessibility**: Color-coded action buttons with hover states

## Core Components

### Column Picker Side Panel
The main container that manages the entire column selection experience.

```tsx
interface ColumnPickerSidePanelProps {
  // Data
  columns: ColumnDefinition[]
  visibleColumns: string[]
  savedViews: SavedView[]
  activeView: SavedView | null
  
  // State
  isOpen: boolean
  activeTab?: 'views' | 'columns'
  loadingViewId?: string | null
  
  // Callbacks
  onClose: () => void
  onToggleColumn: (columnKey: string) => void
  onReorderColumns?: (columnKeys: string[]) => void
  onLoadView: (viewId: string) => void
  onSaveView: (name: string, description?: string) => SavedView
  onUpdateView: (viewId: string, updates: Partial<SavedView>) => void
  onDeleteView: (viewId: string) => void
  onResetToDefault: () => void
  
  // Configuration
  enableDragDrop?: boolean
  enableBulkOperations?: boolean
  maxHeight?: number
}
```

### Saved Views Tab
Manages saved view configurations with global and personal sections.

```tsx
interface SavedViewsTabProps {
  globalViews: SavedView[]
  personalViews: SavedView[]
  activeView: SavedView | null
  loadingViewId?: string | null
  onLoadView: (viewId: string) => void
  onUpdateView: (viewId: string, updates: Partial<SavedView>) => void
  onDeleteView: (viewId: string) => void
  onSaveView: (name: string, description?: string) => SavedView
  onEditView: (view: SavedView) => void
  onResetToDefault: () => void
}
```

### View Radio Item
Individual view item with inline editing and action buttons.

```tsx
interface ViewRadioItemProps {
  view: SavedView
  isSelected: boolean
  isGlobal: boolean
  isLoading?: boolean
  name: string
  onSelect: () => void
  onUpdate: (updates: Partial<SavedView>) => void
  onDelete: () => void
  onCopy: (view: SavedView) => void
  onEdit: (view: SavedView) => void
}
```

## Visual Design Specifications

### Side Panel Container
```css
.column-picker-side-panel {
  /* Container */
  width: 320px;
  height: 100vh;
  background: white;
  border-left: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  
  /* Layout */
  display: flex;
  flex-direction: column;
  
  /* Shadow */
  box-shadow: -4px 0 6px -1px rgba(0, 0, 0, 0.1);
  
  /* Animation */
  transform: translateX(100%);
  transition: transform 300ms ease-in-out;
}

.column-picker-side-panel--open {
  transform: translateX(0);
}
```

### Tab Navigation
```css
.tab-navigation {
  /* Container */
  display: flex;
  border-bottom: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  background: rgb(249, 250, 251); /* bg-gray-50 */
}

.tab-button {
  /* Base styling */
  flex: 1;
  padding: 0.75rem 1rem; /* py-3 px-4 */
  font-size: 0.875rem; /* text-sm */
  font-weight: 500; /* font-medium */
  
  /* Colors */
  color: rgb(107, 114, 128); /* text-gray-500 */
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  
  /* Transitions */
  transition: all 200ms ease;
  cursor: pointer;
}

.tab-button:hover {
  color: rgb(75, 85, 99); /* text-gray-600 */
  background: rgb(243, 244, 246); /* bg-gray-100 */
}

.tab-button--active {
  color: rgb(59, 130, 246); /* text-blue-500 */
  border-bottom-color: rgb(59, 130, 246); /* border-blue-500 */
  background: white;
}
```

### View Sections
```css
/* Global Views Section */
.global-views-section {
  margin-bottom: 1.5rem; /* mb-6 */
}

.global-views-header {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  margin-bottom: 0.75rem; /* mb-3 */
  padding: 0 1rem; /* px-4 */
}

.global-views-icon {
  height: 1rem; /* h-4 */
  width: 1rem; /* w-4 */
  color: rgb(37, 99, 235); /* text-blue-600 */
}

.global-views-title {
  font-size: 0.875rem; /* text-sm */
  font-weight: 600; /* font-semibold */
  color: rgb(30, 58, 138); /* text-blue-800 */
}

.global-views-badge {
  font-size: 0.625rem; /* text-[10px] */
  padding: 0.125rem 0.375rem; /* px-1.5 py-0.5 */
  height: 1rem; /* h-4 */
  background: rgb(219, 234, 254); /* bg-blue-100 */
  color: rgb(29, 78, 216); /* text-blue-700 */
  border: 1px solid rgb(147, 197, 253); /* border-blue-300 */
}

/* Personal Views Section */
.personal-views-section {
  margin-bottom: 1.5rem; /* mb-6 */
}

.personal-views-header {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  margin-bottom: 0.75rem; /* mb-3 */
  padding: 0 1rem; /* px-4 */
}

.personal-views-icon {
  height: 1rem; /* h-4 */
  width: 1rem; /* w-4 */
  color: rgb(147, 51, 234); /* text-purple-600 */
}

.personal-views-title {
  font-size: 0.875rem; /* text-sm */
  font-weight: 600; /* font-semibold */
  color: rgb(107, 33, 168); /* text-purple-800 */
}

.personal-views-badge {
  font-size: 0.625rem; /* text-[10px] */
  padding: 0.125rem 0.375rem; /* px-1.5 py-0.5 */
  height: 1rem; /* h-4 */
  background: rgb(233, 213, 255); /* bg-purple-100 */
  color: rgb(124, 58, 237); /* text-purple-700 */
  border: 1px solid rgb(196, 181, 253); /* border-purple-300 */
}
```

### View Radio Items
```css
.view-radio-item {
  /* Container */
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  padding: 0.25rem; /* py-1 px-1 */
  margin: 0 1rem; /* mx-4 */
  
  /* Transitions */
  transition: all 150ms ease;
  cursor: pointer;
  border-radius: 0.25rem; /* rounded */
}

.view-radio-item:hover {
  background: rgb(250, 250, 250); /* bg-gray-25 */
}

.view-radio-item--selected {
  background: rgb(249, 250, 251); /* bg-gray-50 */
}

.view-radio-item--loading {
  opacity: 0.75;
}

/* Radio Button */
.view-radio-button {
  height: 0.75rem; /* h-3 */
  width: 0.75rem; /* w-3 */
  color: rgb(37, 99, 235); /* text-blue-600 */
  border-color: rgb(209, 213, 219); /* border-gray-300 */
  flex-shrink: 0;
}

.view-radio-button:focus {
  ring-width: 1px; /* focus:ring-1 */
  ring-color: rgb(59, 130, 246); /* focus:ring-blue-500 */
}

/* Content Area */
.view-content {
  flex: 1;
  min-width: 0;
}

.view-name {
  font-size: 0.875rem; /* text-sm */
  font-weight: 500; /* font-medium */
  color: rgb(17, 24, 39); /* text-gray-900 */
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.view-column-count {
  font-size: 0.6875rem; /* text-[11px] */
  color: rgb(107, 114, 128); /* text-gray-500 */
  margin-left: 0.5rem; /* ml-2 */
}

/* Status Indicators */
.view-status-indicators {
  display: flex;
  align-items: center;
  gap: 0.25rem; /* gap-1 */
  margin-left: auto;
  flex-shrink: 0;
}

.view-lock-icon {
  height: 0.75rem; /* h-3 */
  width: 0.75rem; /* w-3 */
  color: rgb(59, 130, 246); /* text-blue-500 */
}

.view-default-badge {
  font-size: 0.625rem; /* text-[10px] */
  padding: 0 0.25rem; /* px-1 */
  height: 0.75rem; /* h-3 */
  background: rgb(220, 252, 231); /* bg-green-100 */
  color: rgb(21, 128, 61); /* text-green-700 */
  border: 1px solid rgb(187, 247, 208); /* border-green-200 */
}

/* Action Buttons */
.view-actions {
  display: flex;
  align-items: center;
  gap: 0.25rem; /* gap-1 */
  flex-shrink: 0;
}

.view-action-button {
  height: 1.25rem; /* h-5 */
  width: 1.25rem; /* w-5 */
  padding: 0;
  border-radius: 0.125rem; /* rounded-sm */
  transition: all 150ms ease;
  border: none;
  background: transparent;
  cursor: pointer;
}

.view-action-button--edit {
  color: rgb(245, 158, 11); /* text-orange-500 */
}

.view-action-button--edit:hover {
  color: rgb(217, 119, 6); /* text-orange-600 */
  background: rgb(255, 251, 235); /* bg-orange-50 */
}

.view-action-button--copy {
  color: rgb(16, 185, 129); /* text-green-500 */
}

.view-action-button--copy:hover {
  color: rgb(5, 150, 105); /* text-green-600 */
  background: rgb(240, 253, 244); /* bg-green-50 */
}

.view-action-button--delete {
  color: rgb(239, 68, 68); /* text-red-500 */
}

.view-action-button--delete:hover {
  color: rgb(220, 38, 38); /* text-red-600 */
  background: rgb(254, 242, 242); /* bg-red-50 */
}

.view-action-icon {
  height: 0.75rem; /* h-3 */
  width: 0.75rem; /* w-3 */
}

.view-loading-icon {
  height: 0.875rem; /* h-3.5 */
  width: 0.875rem; /* w-3.5 */
  color: rgb(59, 130, 246); /* text-blue-500 */
  animation: spin 1s linear infinite;
}
```

### Inline Editing
```css
.view-edit-mode {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
}

.view-edit-input {
  height: 1.75rem; /* h-7 */
  font-size: 0.875rem; /* text-sm */
  flex: 1;
  padding: 0.25rem 0.5rem; /* px-2 py-1 */
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  border-radius: 0.25rem; /* rounded */
}

.view-edit-input:focus {
  outline: none;
  ring-width: 1px; /* focus:ring-1 */
  ring-color: rgb(59, 130, 246); /* focus:ring-blue-500 */
  border-color: rgb(59, 130, 246); /* focus:border-blue-500 */
}

.view-edit-save-button {
  height: 1.75rem; /* h-7 */
  width: 1.75rem; /* w-7 */
  padding: 0;
  background: rgb(16, 185, 129); /* bg-green-500 */
  color: white;
  border: none;
  border-radius: 0.25rem; /* rounded */
  cursor: pointer;
  transition: background-color 150ms ease;
}

.view-edit-save-button:hover {
  background: rgb(5, 150, 105); /* bg-green-600 */
}

.view-edit-save-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.view-edit-cancel-button {
  height: 1.75rem; /* h-7 */
  width: 1.75rem; /* w-7 */
  padding: 0;
  background: transparent;
  color: rgb(239, 68, 68); /* text-red-500 */
  border: none;
  border-radius: 0.25rem; /* rounded */
  cursor: pointer;
  transition: all 150ms ease;
}

.view-edit-cancel-button:hover {
  color: rgb(220, 38, 38); /* text-red-600 */
  background: rgb(254, 242, 242); /* bg-red-50 */
}
```

### Empty States
```css
.empty-state {
  text-align: center;
  padding: 2rem 1.5rem; /* py-8 px-6 */
}

.empty-state-icon-container {
  width: 3rem; /* w-12 */
  height: 3rem; /* h-12 */
  background: rgb(219, 234, 254); /* bg-blue-100 */
  border-radius: 50%; /* rounded-full */
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem; /* mx-auto mb-4 */
}

.empty-state-icon {
  height: 1.5rem; /* h-6 */
  width: 1.5rem; /* w-6 */
  color: rgb(59, 130, 246); /* text-blue-500 */
}

.empty-state-title {
  font-size: 0.875rem; /* text-sm */
  font-weight: 500; /* font-medium */
  color: rgb(17, 24, 39); /* text-gray-900 */
  margin-bottom: 0.5rem; /* mb-2 */
}

.empty-state-description {
  font-size: 0.875rem; /* text-sm */
  color: rgb(107, 114, 128); /* text-gray-500 */
  margin-bottom: 1rem; /* mb-4 */
}

.empty-state-action {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  font-size: 0.875rem; /* text-sm */
  color: rgb(107, 114, 128); /* text-gray-600 */
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  padding: 0.5rem 1rem; /* py-2 px-4 */
  border-radius: 0.25rem; /* rounded */
  background: white;
  cursor: pointer;
  transition: all 150ms ease;
}

.empty-state-action:hover {
  color: rgb(75, 85, 99); /* text-gray-800 */
  border-color: rgb(156, 163, 175); /* border-gray-400 */
}

/* Personal Views Empty State */
.personal-views-empty {
  text-align: center;
  padding: 1.5rem; /* py-6 */
  border: 2px dashed rgb(196, 181, 253); /* border-purple-200 */
  border-radius: 0.5rem; /* rounded-lg */
  background: rgb(250, 245, 255); /* bg-purple-25 */
  margin: 0 1rem; /* mx-4 */
}

.personal-views-empty-icon {
  width: 2rem; /* w-8 */
  height: 2rem; /* h-8 */
  color: rgb(168, 85, 247); /* text-purple-400 */
  margin: 0 auto 0.5rem; /* mx-auto mb-2 */
}

.personal-views-empty-title {
  font-size: 0.875rem; /* text-sm */
  color: rgb(147, 51, 234); /* text-purple-600 */
  margin-bottom: 0.25rem; /* mb-1 */
}

.personal-views-empty-description {
  font-size: 0.75rem; /* text-xs */
  color: rgb(124, 58, 237); /* text-purple-500 */
}
```

### Footer Preferences
```css
.preferences-footer {
  padding: 0.75rem 1rem; /* py-3 px-4 */
  border-top: 1px solid rgb(229, 231, 235); /* border-gray-200 */
  background: rgb(249, 250, 251); /* bg-gray-50 */
  margin-top: auto;
}

.preference-item {
  margin-bottom: 0.75rem; /* mb-3 */
}

.preference-item:last-child {
  margin-bottom: 0;
}

.preference-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem; /* mb-2 */
}

.preference-label {
  font-size: 0.75rem; /* text-xs */
  font-weight: 500; /* font-medium */
  color: rgb(55, 65, 81); /* text-gray-700 */
}

.preference-description {
  font-size: 0.625rem; /* text-[10px] */
  color: rgb(107, 114, 128); /* text-gray-500 */
  line-height: 1.4;
}

.reset-button {
  width: 100%;
  height: 2rem; /* h-8 */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem; /* gap-2 */
  font-size: 0.75rem; /* text-xs */
  color: rgb(107, 114, 128); /* text-gray-600 */
  border: 1px solid rgb(209, 213, 219); /* border-gray-300 */
  background: white;
  border-radius: 0.25rem; /* rounded */
  cursor: pointer;
  transition: all 150ms ease;
}

.reset-button:hover {
  color: rgb(75, 85, 99); /* text-gray-800 */
  border-color: rgb(156, 163, 175); /* border-gray-400 */
}

.reset-button-icon {
  height: 0.75rem; /* h-3 */
  width: 0.75rem; /* w-3 */
  color: rgb(107, 114, 128); /* text-gray-500 */
}
```

## Interaction Patterns

### Radio Button Selection
```tsx
const ViewRadioItem = ({ view, isSelected, onSelect, name }) => {
  return (
    <div 
      className="view-radio-item"
      onClick={!isSelected ? onSelect : undefined}
    >
      <input
        type="radio"
        name={name}
        checked={isSelected}
        onChange={onSelect}
        className="view-radio-button"
        aria-describedby={`${view.id}-description`}
      />
      {/* Content */}
    </div>
  )
}
```

### Inline Editing
```tsx
const [isEditing, setIsEditing] = useState(false)
const [editName, setEditName] = useState(view.name)

const handleSaveEdit = () => {
  if (editName.trim() && editName !== view.name) {
    onUpdate({ name: editName.trim() })
  }
  setIsEditing(false)
  setEditName(view.name)
}

const handleCancelEdit = () => {
  setIsEditing(false)
  setEditName(view.name)
}

// Render edit mode
{isEditing ? (
  <div className="view-edit-mode">
    <input
      value={editName}
      onChange={(e) => setEditName(e.target.value)}
      className="view-edit-input"
      placeholder="View name"
      autoFocus
      onKeyDown={(e) => {
        if (e.key === 'Enter') handleSaveEdit()
        if (e.key === 'Escape') handleCancelEdit()
      }}
    />
    <button
      onClick={handleSaveEdit}
      className="view-edit-save-button"
      disabled={!editName.trim()}
    >
      <Check className="h-3 w-3" />
    </button>
    <button
      onClick={handleCancelEdit}
      className="view-edit-cancel-button"
    >
      <X className="h-3 w-3" />
    </button>
  </div>
) : (
  // Normal view display
)}
```

### Action Button Handlers
```tsx
const handleCopy = (view: SavedView) => {
  onSaveView(`${view.name} (Copy)`, view.description)
}

const handleEdit = (view: SavedView) => {
  // Switch to columns tab and pre-select view columns
  onEditView(view)
}

const handleDelete = (viewId: string) => {
  if (confirm('Are you sure you want to delete this view?')) {
    onDeleteView(viewId)
  }
}
```

### Loading States
```tsx
const ViewRadioItem = ({ view, isLoading, loadingViewId }) => {
  const isThisViewLoading = loadingViewId === view.id

  return (
    <div className={`view-radio-item ${isThisViewLoading ? 'view-radio-item--loading' : ''}`}>
      {/* Content */}
      <div className="view-actions">
        {isThisViewLoading && (
          <Loader2 className="view-loading-icon animate-spin" />
        )}
        {/* Other action buttons */}
      </div>
    </div>
  )
}
```

## State Management

### Local Storage Integration
```tsx
const [defaultView, setDefaultView] = useState<'table' | 'advanced-filter'>('table')

// Load from localStorage on mount
useEffect(() => {
  const saved = localStorage.getItem('products-default-view')
  if (saved && (saved === 'table' || saved === 'advanced-filter')) {
    setDefaultView(saved as 'table' | 'advanced-filter')
  }
}, [])

// Save to localStorage on change
const handleDefaultViewChange = (view: 'table' | 'advanced-filter') => {
  setDefaultView(view)
  localStorage.setItem('products-default-view', view)
}
```

### View Management Hook
```tsx
const useViewManagement = () => {
  const [savedViews, setSavedViews] = useState<SavedView[]>([])
  const [activeView, setActiveView] = useState<SavedView | null>(null)
  const [loadingViewId, setLoadingViewId] = useState<string | null>(null)

  const loadView = async (viewId: string) => {
    setLoadingViewId(viewId)
    try {
      const view = savedViews.find(v => v.id === viewId)
      if (view) {
        setActiveView(view)
        // Apply view columns to table
        onApplyView(view)
      }
    } finally {
      setLoadingViewId(null)
    }
  }

  const saveView = (name: string, description?: string) => {
    const newView: SavedView = {
      id: generateId(),
      name,
      description,
      columns: currentVisibleColumns,
      isDefault: false,
      isGlobal: false,
      createdAt: new Date()
    }
    setSavedViews(prev => [...prev, newView])
    return newView
  }

  const updateView = (viewId: string, updates: Partial<SavedView>) => {
    setSavedViews(prev => 
      prev.map(view => 
        view.id === viewId 
          ? { ...view, ...updates, updatedAt: new Date() }
          : view
      )
    )
  }

  const deleteView = (viewId: string) => {
    setSavedViews(prev => prev.filter(view => view.id !== viewId))
    if (activeView?.id === viewId) {
      setActiveView(null)
    }
  }

  return {
    savedViews,
    activeView,
    loadingViewId,
    loadView,
    saveView,
    updateView,
    deleteView
  }
}
```

## Accessibility Features

### ARIA Implementation
```tsx
// Side Panel Container
<div
  className="column-picker-side-panel"
  role="dialog"
  aria-labelledby="column-picker-title"
  aria-describedby="column-picker-description"
  aria-modal="true"
>

// Tab Navigation
<div role="tablist" aria-label="Column picker options">
  <button
    role="tab"
    aria-selected={activeTab === 'views'}
    aria-controls="views-panel"
    id="views-tab"
  >
    Saved Views
  </button>
</div>

// View Radio Groups
<div role="radiogroup" aria-labelledby="global-views-heading">
  <h3 id="global-views-heading">Global Views</h3>
  {/* Radio items */}
</div>

// Individual Radio Items
<input
  type="radio"
  name="global-views"
  checked={isSelected}
  aria-describedby={`${view.id}-description`}
/>
<div id={`${view.id}-description`} className="sr-only">
  {view.description || `View with ${view.columns.length} columns`}
</div>
```

### Keyboard Navigation
```tsx
const handleKeyDown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'Escape':
      onClose()
      break
    
    case 'Tab':
      // Allow normal tab navigation
      break
    
    case 'ArrowUp':
    case 'ArrowDown':
      // Navigate between radio items in the same group
      event.preventDefault()
      navigateRadioGroup(event.key === 'ArrowUp' ? -1 : 1)
      break
    
    case 'Enter':
    case ' ':
      // Activate focused radio item
      event.preventDefault()
      activateFocusedItem()
      break
  }
}
```

### Screen Reader Support
```tsx
// Announce view changes
const announceViewChange = (viewName: string) => {
  const announcement = `Switched to ${viewName} view`
  // Use aria-live region or screen reader API
  setAriaLiveMessage(announcement)
}

// Loading announcements
const announceLoading = (isLoading: boolean, viewName: string) => {
  const message = isLoading 
    ? `Loading ${viewName} view...` 
    : `${viewName} view loaded`
  setAriaLiveMessage(message)
}
```

## Responsive Design

### Breakpoint Behavior
```css
/* Mobile (< 768px) */
@media (max-width: 767px) {
  .column-picker-side-panel {
    width: 100vw;
    height: 100vh;
  }
  
  .view-radio-item {
    padding: 0.5rem 1rem; /* Larger touch targets */
  }
  
  .view-actions {
    /* Always show action buttons on mobile */
    opacity: 1;
  }
}

/* Tablet (768px - 1023px) */
@media (min-width: 768px) and (max-width: 1023px) {
  .column-picker-side-panel {
    width: 280px;
  }
  
  .view-column-count {
    display: none; /* Hide column counts to save space */
  }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .column-picker-side-panel {
    width: 320px;
  }
  
  .view-actions {
    opacity: 0;
    transition: opacity 150ms ease;
  }
  
  .view-radio-item:hover .view-actions {
    opacity: 1;
  }
}
```

### Touch Optimization
```css
/* Larger touch targets for mobile */
@media (max-width: 767px) {
  .view-action-button {
    height: 2rem; /* h-8 */
    width: 2rem; /* w-8 */
    min-height: 44px; /* iOS minimum touch target */
    min-width: 44px;
  }
  
  .view-radio-button {
    height: 1.25rem; /* h-5 */
    width: 1.25rem; /* w-5 */
  }
}
```

## Performance Optimization

### Virtual Scrolling for Large Lists
```tsx
const VirtualizedViewList = ({ views, renderItem }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 20 })

  const itemHeight = 32 // Height of each view item
  const containerHeight = 400 // Max height of scrollable area

  const visibleItems = useMemo(() => {
    return views.slice(visibleRange.start, visibleRange.end)
  }, [views, visibleRange])

  const handleScroll = useCallback((e: React.UIEvent) => {
    const scrollTop = e.currentTarget.scrollTop
    const start = Math.floor(scrollTop / itemHeight)
    const end = Math.min(start + Math.ceil(containerHeight / itemHeight) + 1, views.length)
    
    setVisibleRange({ start, end })
  }, [views.length, itemHeight, containerHeight])

  return (
    <div 
      ref={containerRef}
      className="virtualized-view-list"
      style={{ height: containerHeight, overflowY: 'auto' }}
      onScroll={handleScroll}
    >
      <div style={{ height: views.length * itemHeight, position: 'relative' }}>
        <div 
          style={{ 
            transform: `translateY(${visibleRange.start * itemHeight}px)`,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0
          }}
        >
          {visibleItems.map((view, index) => 
            renderItem(view, visibleRange.start + index)
          )}
        </div>
      </div>
    </div>
  )
}
```

### Memoization
```tsx
const ViewRadioItem = React.memo(({ 
  view, 
  isSelected, 
  isLoading, 
  onSelect, 
  onUpdate, 
  onDelete 
}) => {
  // Component implementation
}, (prevProps, nextProps) => {
  // Custom comparison for optimization
  return (
    prevProps.view.id === nextProps.view.id &&
    prevProps.isSelected === nextProps.isSelected &&
    prevProps.isLoading === nextProps.isLoading &&
    prevProps.view.name === nextProps.view.name &&
    prevProps.view.columns.length === nextProps.view.columns.length
  )
})
```

## Testing Guidelines

### Component Testing
```tsx
describe('ColumnPickerSidePanel', () => {
  it('renders saved views correctly', () => {
    const mockViews = [
      { id: '1', name: 'Default View', columns: ['name', 'price'], isGlobal: true },
      { id: '2', name: 'My View', columns: ['name'], isGlobal: false }
    ]
    
    render(
      <ColumnPickerSidePanel
        savedViews={mockViews}
        activeView={mockViews[0]}
        isOpen={true}
        onClose={jest.fn()}
        onLoadView={jest.fn()}
      />
    )
    
    expect(screen.getByText('Default View')).toBeInTheDocument()
    expect(screen.getByText('My View')).toBeInTheDocument()
    expect(screen.getByRole('radio', { checked: true })).toBeInTheDocument()
  })

  it('handles view selection', async () => {
    const onLoadView = jest.fn()
    const mockViews = [
      { id: '1', name: 'View 1', columns: ['name'], isGlobal: false },
      { id: '2', name: 'View 2', columns: ['price'], isGlobal: false }
    ]
    
    render(
      <ColumnPickerSidePanel
        savedViews={mockViews}
        activeView={null}
        isOpen={true}
        onLoadView={onLoadView}
      />
    )
    
    await user.click(screen.getByLabelText('View 2'))
    expect(onLoadView).toHaveBeenCalledWith('2')
  })

  it('supports inline editing', async () => {
    const onUpdateView = jest.fn()
    const mockView = { id: '1', name: 'Test View', columns: ['name'], isGlobal: false }
    
    render(
      <ViewRadioItem
        view={mockView}
        isSelected={false}
        isGlobal={false}
        onUpdate={onUpdateView}
      />
    )
    
    await user.click(screen.getByRole('button', { name: /edit/i }))
    
    const input = screen.getByDisplayValue('Test View')
    await user.clear(input)
    await user.type(input, 'Updated View')
    await user.click(screen.getByRole('button', { name: /save/i }))
    
    expect(onUpdateView).toHaveBeenCalledWith({ name: 'Updated View' })
  })
})
```

### Accessibility Testing
```tsx
describe('ColumnPickerSidePanel Accessibility', () => {
  it('supports keyboard navigation', async () => {
    render(<ColumnPickerSidePanel {...defaultProps} />)
    
    const firstRadio = screen.getAllByRole('radio')[0]
    firstRadio.focus()
    
    await user.keyboard('{ArrowDown}')
    expect(screen.getAllByRole('radio')[1]).toHaveFocus()
    
    await user.keyboard('{Enter}')
    expect(onLoadView).toHaveBeenCalled()
  })

  it('announces view changes to screen readers', async () => {
    render(<ColumnPickerSidePanel {...defaultProps} />)
    
    await user.click(screen.getByLabelText('My Custom View'))
    
    expect(screen.getByRole('status')).toHaveTextContent(
      'Switched to My Custom View'
    )
  })

  it('provides proper ARIA labels', () => {
    render(<ColumnPickerSidePanel {...defaultProps} />)
    
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-labelledby')
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-label')
    expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-labelledby')
  })
})
```

## Migration Guide

### From Basic Column Selector
```tsx
// Before: Basic column checkboxes
const BasicColumnSelector = ({ columns, visibleColumns, onToggle }) => (
  <div>
    {columns.map(column => (
      <label key={column.key}>
        <input
          type="checkbox"
          checked={visibleColumns.includes(column.key)}
          onChange={() => onToggle(column.key)}
        />
        {column.title}
      </label>
    ))}
  </div>
)

// After: Full column picker side panel
const EnhancedColumnPicker = ({ columns, visibleColumns, onToggle }) => {
  const [isOpen, setIsOpen] = useState(false)
  const { savedViews, activeView, loadView, saveView } = useViewManagement()

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Manage Columns
      </Button>
      
      <ColumnPickerSidePanel
        columns={columns}
        visibleColumns={visibleColumns}
        savedViews={savedViews}
        activeView={activeView}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onToggleColumn={onToggle}
        onLoadView={loadView}
        onSaveView={saveView}
      />
    </>
  )
}
```

This comprehensive column picker side panel design system provides a sophisticated, accessible, and user-friendly interface for managing table columns with saved views, making it easy for users to customize their data display preferences.