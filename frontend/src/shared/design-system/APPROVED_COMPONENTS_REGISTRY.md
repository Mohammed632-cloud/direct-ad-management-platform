# Approved Components Registry

This registry maintains a comprehensive list of all approved components in the Magazine Manager design system.

## 🚨 MANDATORY RULE

**ONLY use components from this approved registry.** Before creating new components, check this list first.

## 🏷️ How to Reference Components

**When requesting components, use these exact names:**

```
"I want 📦 SimpleFilterBar like the Products page"
"I need 📦 EnhancedDataTable for my orders"  
"Use 📦 SimpleMultiSelect for the categories"
```

**Component names are clearly marked with 📦 throughout this document.**

## 📋 Component Categories & Usage Guide

### 🎯 **Data Display & Tables** (Most Common)
**When to use**: Displaying lists, tables, or collections of data
- 📦 **EnhancedDataTable** - ALL tabular data (mandatory) - Products, users, orders, schedules
- 📦 **ProductsAccordionView** - Grouped/categorized data display - Products by category, schedules by type
- 📦 **Card** - Individual content containers - Dashboard widgets, feature highlights, content summaries
- 📦 **ProductCard** - Product-specific displays - Product catalogs, inventory grids

### 🔍 **Filter Bars & Search** (Essential for Data Pages)
**When to use**: Helping users find and filter through data
- 📦 **SimpleFilterBar** - Most data pages (80% of cases) - Products, customers, orders, basic lists
- 📦 **EnhancedFilterBar** - Complex admin interfaces - Advanced data management, multi-view dashboards
- 📦 **RateAnalyzerFilterBar** - Analytics & reporting - Rate analysis, financial reports, performance dashboards
- 📦 **SearchInput** - Global search functionality - Site-wide search, quick data lookup

### 📝 **Forms & Input Fields** (User Data Entry)
**When to use**: Collecting user input, editing data, creating new records

#### Space-Efficient (Floating Labels)
- 📦 **FloatingLabelInput** - Modal forms, compact layouts - Product editing, user profiles, settings
- 📦 **FloatingLabelSelect** - Modal dropdowns - Category selection, status updates in modals
- 📦 **FloatingLabelTextarea** - Modal descriptions - Product descriptions, comments in modals

#### Traditional Layout (Separate Labels)
- 📦 **Input** - Regular forms with labels - Contact forms, registration, basic data entry
- 📦 **Select** - Standard dropdowns - Status selection, category filters, basic options
- 📦 **SimpleMultiSelect** - Multiple selections - Tags, categories, permissions, multiple options
- 📦 **Textarea** - Long text input - Descriptions, comments, notes, feedback
- 📦 **Label** - Field labels - All traditional form layouts

### 🚀 **Actions & Navigation** (User Interactions)
**When to use**: Enabling user actions and navigation
- 📦 **Button** - ALL user actions - Save, delete, edit, submit, navigate, confirm
- 📦 **PageContextHeader** - MANDATORY for new pages - Every new page needs this for Kiro context
- 📦 **GradientTabBar** - Multi-section interfaces - Settings tabs, product form sections, dashboard views

### 💬 **Feedback & Status** (User Communication)
**When to use**: Providing feedback and status information to users
- 📦 **Tooltip** - Explanatory help - Button meanings, field help, feature descriptions
- 📦 **Toast** - Action feedback - Success messages, error alerts, operation confirmations
- 📦 **Badge** - Status indicators - Active/inactive status, counts, priority levels, categories
- 📦 **Progress** - Operation progress - File uploads, form completion, data processing

### 🔄 **Modals & Overlays** (Focused Interactions)
**When to use**: Requiring focused user attention or complex interactions
- 📦 **Dialog** - Modal forms & confirmations - Edit forms, delete confirmations, complex workflows
- 📦 **Sheet** - Side panels - Settings panels, detailed views, filter sidebars
- 📦 **Popover** - Contextual menus - Quick actions, dropdown menus, mini forms

### ⚙️ **Bulk Operations** (Mass Data Management)
**When to use**: Managing multiple items at once
- 📦 **AdvancedBulkUpdateDialog** - Complex bulk operations - Advanced product updates, sophisticated data management
- 📦 **SimpleBatchUpdateDialog** - Basic bulk updates - Simple status changes, basic field updates
- 📦 **ProductBulkUpdateDialog** - Product-specific bulk operations - Inventory updates, pricing changes

### 📊 **Analytics & Specialized** (Domain-Specific)
**When to use**: Analytics, reporting, and specialized functionality

- 📦 **ColumnSelector** - General table customization - Any data table column management
- 📦 **ExportDialog** - Data export - Report generation, data backups, CSV exports
- 📦 **ImportDialog** - Data import - Bulk data loading, CSV imports, data migration

### 🛠️ **Utility & States** (Supporting Components)
**When to use**: Supporting user experience and handling edge cases
- 📦 **Spinner** - Loading states - Button loading, async operations, data fetching
- 📦 **SkeletonLoader** - Content placeholders - Table loading, page loading, improving perceived performance
- 📦 **ErrorDisplay** - Error handling - API failures, validation errors, operation failures
- 📦 **Pagination** - Large datasets - Product listings, search results, data tables
- 📦 **Breadcrumb** - Navigation context - Multi-level navigation, location indication

## 🚀 Quick Reference - Most Common Components

**Most Frequently Used (80% of cases):**
- 📦 **EnhancedDataTable** - All data display
- 📦 **SimpleFilterBar** - Most filter needs  
- 📦 **FloatingLabelInput** - Modal forms
- 📦 **Button** - All actions
- 📦 **Dialog** - Modal interactions
- 📦 **PageContextHeader** - Every new page

## Core UI Components

### Layout & Structure
- ✅ 📦 **Card** (`src/shared/components/ui/card.tsx`) ✨ **UPDATED**
  - **Purpose**: Base card component with Header, Content, Footer
  - **Use for**: Content containers, dashboard widgets, information panels, feature highlights
  - **When to use**: When you need a clean container with optional header/footer sections
  - **Features**: Ocean theme styling, hover effects, border transitions, flex layout
  - **Examples**: Dashboard cards, feature showcases, content summaries, settings panels
  - **Documentation**: `src/shared/design-system/components/card-views.md`

- ✅ 📦 **ProductCard** (`src/shared/components/ui/ProductCard.tsx`) 🆕
  - **Purpose**: Specialized card for product display with selection and actions
  - **Use for**: Product listings, inventory displays, catalog views
  - **When to use**: When displaying products in card/grid layout instead of table
  - **Features**: Product-specific fields, selection checkboxes, action buttons, status badges
  - **Examples**: Product catalogs, inventory management, product selection interfaces

### Data Display & Tables
- ✅ 📦 **EnhancedDataTable** (`src/shared/components/ui/advanced-table/`) ⭐ **MANDATORY**
  - **Purpose**: Advanced data table with sorting, filtering, pagination, and bulk actions
  - **Use for**: All tabular data display - products, users, orders, schedules, analytics
  - **When to use**: ANY time you need to display data in rows and columns (mandatory)
  - **Features**: Column sorting, filtering, pagination, bulk selection, action buttons (36px), responsive design
  - **Examples**: Products table, user management, order history, schedule listings, report data
  - **Standards**: Action buttons MUST be `h-9 w-9 p-0`, primary text `font-semibold text-sm text-ocean-800`
  - **Documentation**: `src/shared/design-system/components/tables.md`

### Accordion & Layout Components
- ✅ 📦 **ProductsAccordionView** (`src/features/products/components/ProductsAccordionView.tsx`) ⭐ **FEATURED**
  - **Purpose**: Hierarchical accordion layout with colored accent bars and embedded tables
  - **Use for**: Grouped data display, categorized content, space-efficient organization
  - **When to use**: When you have data that naturally groups into categories and want to save vertical space
  - **Features**: Multi-section expand/collapse, 8 rotating accent colors, embedded EnhancedDataTable, colored section headers
  - **Examples**: Products by category, schedules by type, users by department, orders by status
  - **Demo**: Available in Design System Demo page
  - **Documentation**: `src/shared/design-system/components/products-accordion-view.md`

- ✅ 📦 **Accordion** (`src/shared/components/ui/accordion.tsx`)
  - **Purpose**: Base accordion component for collapsible content sections
  - **Use for**: FAQ sections, help documentation, settings organization, content categorization
  - **When to use**: When you need basic expand/collapse functionality without colored styling
  - **Features**: Radix UI accessibility, keyboard navigation, smooth animations
  - **Examples**: FAQ pages, help sections, settings panels, documentation sections

### Filter Bars
- ✅ 📦 **SimpleFilterBar** (`src/shared/components/ui/SimpleFilterBar.tsx`) ⭐ **MOST COMMON**
  - **Purpose**: Clean, reusable filter bar for most data filtering needs
  - **Use for**: Product listings, user tables, order management, customer lists, basic data filtering
  - **When to use**: When you need search + basic dropdown filters (80% of use cases)
  - **Features**: Search input, dropdown filters, view toggles (table/card/accordion), reset functionality
  - **Examples**: Products page, customer management, order listings, inventory views
  - **Best for**: Standard CRUD pages, list views, basic data management

- ✅ 📦 **EnhancedFilterBar** (`src/shared/components/ui/EnhancedFilterBar.tsx`)
  - **Purpose**: Advanced filter bar with view management and complex filtering
  - **Use for**: Admin dashboards, complex data management, multi-view interfaces
  - **When to use**: When you need advanced filtering, saved views, or complex filter combinations
  - **Features**: Advanced filters, saved views, pagination controls, bulk actions, export options
  - **Examples**: Admin dashboards, data management pages, reporting interfaces, analytics views
  - **Best for**: Power user interfaces, admin tools, complex data analysis

- ✅ 📦 **RateAnalyzerFilterBar** (`src/shared/components/ui/RateAnalyzerFilterBar.tsx`)
  - **Purpose**: Domain-specific filter bar optimized for analytics and rate analysis
  - **Use for**: Analytics pages, reporting dashboards, rate analysis, financial data
  - **When to use**: When working with analytics data, rates, or specialized reporting needs
  - **Features**: Analytics-specific filters, date ranges, rate comparisons, chart view toggles
  - **Examples**: Rate analyzer, sales analytics, financial reports, performance dashboards
  - **Best for**: Analytics interfaces, reporting tools, data visualization pages

### Forms & Inputs

#### 🏷️ **Floating Label Components** (Space-Efficient)
- ✅ 📦 **FloatingLabelInput** (`src/shared/components/ui/FloatingLabelInput.tsx`)
  - **Purpose**: Text input with animated floating label
  - **Use for**: Modal forms (36px), complex forms (40px), space-constrained layouts
  - **Features**: Multiple input types (text, email, number, date), real-time validation, keyboard events
  - **Heights**: 36px (modal=true) / 40px (modal=false)

- ✅ 📦 **FloatingLabelSelect** (`src/shared/components/ui/FloatingLabelSelect.tsx`)
  - **Purpose**: Dropdown selection with animated floating label
  - **Use for**: Modal forms, space-constrained layouts, complex forms
  - **Features**: Rich dropdown with search, clearable, icons, descriptions, keyboard navigation
  - **Heights**: 36px (modal=true) / 40px (modal=false)
  - **Advanced**: Searchable options, rich option display, clear button

- ✅ 📦 **FloatingLabelTextarea** (`src/shared/components/ui/FloatingLabelTextarea.tsx`)
  - **Purpose**: Multi-line text input with floating label
  - **Use for**: Modal forms, descriptions, comments, long text input

#### 🔍 **FloatingLabelInput vs FloatingLabelSelect Comparison**

| Feature | FloatingLabelInput | FloatingLabelSelect |
|---------|-------------------|-------------------|
| **Input Method** | Direct typing/keyboard | Click dropdown, select from list |
| **Data Type** | String values (typed) | Predefined option values |
| **Element** | Native HTML `<input>` | Custom `<button>` + dropdown |
| **Types Supported** | text, email, number, date, etc. | Single selection from options |
| **Validation** | Real-time as user types | Selection validation |
| **Features** | AutoComplete, step/min/max | Search, clear, rich options, icons |
| **Keyboard** | Direct text input, onKeyDown | Arrow keys, Enter, Escape |
| **Use Cases** | Names, emails, numbers, dates | Categories, statuses, predefined lists |

#### 🎯 **Standard Components** (Traditional Layout)
- ✅ 📦 **SimpleMultiSelect** (`src/shared/components/ui/SimpleMultiSelect.tsx`)
  - **MANDATORY** for all multi-selection needs
  - **Use for**: Category selection, tag selection, multiple options
  - **Features**: Modal-safe, no CSS conflicts, lightweight (~2KB)

- ✅ 📦 **SimpleSelect** (`src/shared/components/ui/SimpleSelect.tsx`)
  - **Purpose**: Clean single-selection dropdown (no floating label)
  - **Use for**: Simple dropdowns, status selection, basic forms
  - **Features**: 36px height, clearable, disabled states, click-outside handling
  - **Best for**: When you don't need floating labels but want a clean dropdown

- ✅ 📦 **Input** (`src/shared/components/ui/input.tsx`)
  - **Purpose**: Basic text input field (no floating label)
  - **Use for**: Regular forms with separate labels, search fields
  - **Heights**: 36px (modal) / 40px (regular)

- ✅ 📦 **Select** (`src/shared/components/ui/select.tsx`)
  - **Purpose**: Radix-based dropdown selection (no floating label)
  - **Use for**: Regular forms with separate labels, filter dropdowns
  - **Features**: Modal-safe with `modal` prop, Radix UI accessibility
  - **Advanced**: Built on Radix UI primitives, full accessibility support

#### 🤔 **When to Use Which Select Component?**

**Use FloatingLabelSelect when:**
- ✅ Modal forms (space-constrained)
- ✅ Complex forms with many fields
- ✅ Need animated floating labels
- ✅ Want rich dropdown features (search, icons, descriptions)

**Use SimpleSelect when:**
- ✅ Simple forms with traditional layout
- ✅ Don't need floating label animation
- ✅ Want lightweight, clean dropdown
- ✅ Basic single selection needs

**Use Select (Radix) when:**
- ✅ Need maximum accessibility features
- ✅ Building custom form layouts
- ✅ Want Radix UI primitives
- ✅ Need advanced keyboard navigation

#### ⚠️ **Important: Floating Labels + Simple Components**
**Can SimpleSelect work with floating labels?** 
❌ **No** - SimpleSelect and Select components are designed for traditional label layouts. They don't have the floating label animation logic built-in. 

**To add floating labels to simple components, you would need to:**
1. Add floating label state management
2. Implement label positioning logic  
3. Handle focus/blur animations
4. Manage z-index layering

**Recommendation:** Use the purpose-built FloatingLabelSelect for floating label needs, and SimpleSelect/Select for traditional layouts.

- ✅ 📦 **Textarea** (`src/shared/components/ui/textarea.tsx`)
  - **Purpose**: Multi-line text input for longer content
  - **Use for**: Descriptions, comments, notes, long text content, feedback forms
  - **When to use**: When users need to input more than a single line of text
  - **Features**: Resizable, proper focus states, ocean blue styling
  - **Examples**: Product descriptions, user comments, feedback forms, notes sections

- ✅ 📦 **Label** (`src/shared/components/ui/label.tsx`)
  - **Purpose**: Form field labels with consistent ocean blue styling
  - **Use for**: All form field labels in traditional (non-floating) layouts
  - **When to use**: With Input, Select, Textarea components that don't have floating labels
  - **Features**: Automatic ocean blue color (`text-ocean-600`), proper accessibility attributes
  - **Examples**: Contact forms, settings pages, registration forms, profile editing

- ✅ 📦 **ValidatedInput** (`src/shared/components/ui/ValidatedInput.tsx`)
  - **Purpose**: Input field with built-in validation and error display
  - **Use for**: Forms requiring real-time validation feedback
  - **When to use**: When you need immediate validation feedback as users type
  - **Features**: Built-in validation rules, error messages, success states, loading states
  - **Examples**: Registration forms, profile updates, settings forms, data entry forms

- ✅ 📦 **SearchInput** (`src/shared/components/ui/SearchInput.tsx`)
  - **Purpose**: Specialized search input with search icon and optimized UX
  - **Use for**: Search functionality, filter bars, data exploration
  - **When to use**: When users need to search through data or content
  - **Features**: Search icon, clear button, optimized for search UX, keyboard shortcuts
  - **Examples**: Global search, product search, user search, content filtering

### Navigation & Actions
- ✅ 📦 **Button** (`src/shared/components/ui/button.tsx`)
  - **Purpose**: Primary action component for all user interactions
  - **Use for**: Form submissions, actions, navigation, confirmations, all clickable actions
  - **When to use**: ANY time users need to trigger an action or navigate
  - **Features**: Multiple variants (primary, secondary, outline, ghost), sizes, loading states, disabled states
  - **Standards**: Action buttons in tables MUST be `h-9 w-9 p-0` (36px square)
  - **Examples**: Save buttons, delete actions, navigation, form submissions, modal actions

- ✅ 📦 **PageContextHeader** (`src/shared/components/ui/PageContextHeader.tsx`) ⭐ **MANDATORY**
  - **Purpose**: Context information panel for Kiro AI assistance
  - **Use for**: ALL new pages - provides page context for AI assistance
  - **When to use**: MANDATORY for every new page component you create
  - **Features**: Page name, file path, description, dismissible, minimizable, toggle button
  - **Examples**: Every page needs this - Products page, Settings page, Dashboard, etc.
  - **Standards**: Fixed positioning at `left-4 top-32 z-10 max-w-xs`, compact variant

- ✅ 📦 **GradientTabBar** (`src/shared/components/ui/GradientTabBar.tsx`)
  - **Purpose**: Modern tab navigation with gradient styling and smooth animations
  - **Use for**: Multi-section pages, tabbed interfaces, content organization
  - **When to use**: When you have multiple related sections that users switch between
  - **Features**: Gradient styling, smooth animations, active state indicators, keyboard navigation
  - **Examples**: Product form tabs, settings sections, dashboard views, profile tabs

### Feedback & Status
- ✅ 📦 **Tooltip** (`src/shared/components/ui/tooltip.tsx`)
  - **Purpose**: Contextual help and explanatory information on hover
  - **Use for**: Button explanations, field help, feature descriptions, icon meanings
  - **When to use**: When users might need clarification about UI elements or actions
  - **Features**: Soft gray theme (mandatory), positioning options, delay settings
  - **Standards**: MUST use `theme="default"` (soft gray, not ocean blue)
  - **Examples**: Action button explanations, form field help, icon descriptions, feature tooltips

- ✅ 📦 **Toast** (`src/shared/components/ui/toast.tsx`)
  - **Purpose**: Temporary notification messages for user feedback
  - **Use for**: Success messages, error notifications, warnings, information alerts
  - **When to use**: After user actions to provide feedback (save success, delete confirmation, errors)
  - **Features**: Auto-dismiss, multiple variants (success, error, warning, info), action buttons
  - **Examples**: "Product saved successfully", "Error deleting item", "Changes saved", "Upload complete"

- ✅ 📦 **Badge** (`src/shared/components/ui/badge.tsx`)
  - **Purpose**: Small status indicators and labels
  - **Use for**: Status indicators, counts, labels, categories, tags
  - **When to use**: When you need to show status, count, or categorize items
  - **Features**: Multiple variants (default, secondary, destructive, outline), color options
  - **Examples**: "Active" status, notification counts, category tags, priority levels

- ✅ 📦 **Progress** (`src/shared/components/ui/progress.tsx`)
  - **Purpose**: Visual progress indicator for ongoing operations
  - **Use for**: File uploads, form completion, loading progress, multi-step processes
  - **When to use**: When users need to see progress of a time-consuming operation
  - **Features**: Percentage-based, smooth animations, customizable colors
  - **Examples**: File upload progress, form completion, data processing, installation progress

### Overlays & Modals
- ✅ 📦 **Dialog** (`src/shared/components/ui/dialog.tsx`)
  - **Purpose**: Modal dialogs for forms, confirmations, and complex interactions
  - **Use for**: Edit forms, delete confirmations, complex workflows, detailed views
  - **When to use**: When you need to focus user attention on a specific task or require confirmation
  - **Features**: Backdrop overlay, escape key handling, focus management, size variants
  - **Standards**: Use appropriate sizes (sm, md, lg, xl, full) based on content
  - **Examples**: Product edit forms, delete confirmations, bulk update dialogs, settings modals

- ✅ 📦 **Sheet** (`src/shared/components/ui/sheet.tsx`)
  - **Purpose**: Side panel overlays that slide in from screen edges
  - **Use for**: Settings panels, detailed views, filters, navigation menus
  - **When to use**: When you need additional space without fully blocking the main content
  - **Features**: Slide animations, multiple positions (left, right, top, bottom), responsive
  - **Examples**: Settings panels, filter sidebars, detailed item views, mobile navigation

- ✅ 📦 **Popover** (`src/shared/components/ui/popover.tsx`)
  - **Purpose**: Floating content containers anchored to trigger elements
  - **Use for**: Dropdown menus, quick actions, contextual information, mini forms
  - **When to use**: When you need to show additional content without navigating away
  - **Features**: Smart positioning, click-outside handling, keyboard navigation
  - **Examples**: User profile menus, quick action menus, color pickers, mini forms

### Specialized Components

#### 🔄 **Bulk Operations & Data Management**
- ✅ 📦 **AdvancedBulkUpdateDialog** (`src/shared/components/ui/AdvancedBulkUpdateDialog.tsx`)
  - **Purpose**: Complex bulk operations with preview, validation, and advanced field operations
  - **Use for**: Sophisticated bulk editing, mass updates with complex logic, data management
  - **When to use**: When you need advanced bulk operations with preview, validation, and complex field operations
  - **Features**: Field operations (set, prepend, append), preview tab, validation, rollback, modular architecture
  - **Examples**: Bulk product updates, schedule modifications, user management, inventory adjustments

- ✅ 📦 **SimpleBatchUpdateDialog** (`src/shared/components/ui/SimpleBatchUpdateDialog.tsx`)
  - **Purpose**: Simple bulk operations for basic field updates
  - **Use for**: Basic bulk updates, simple mass changes, straightforward field modifications
  - **When to use**: When you need simple bulk updates without complex validation or preview
  - **Features**: Basic field updates, simple validation, lightweight implementation
  - **Examples**: Status updates, category changes, simple field modifications

- ✅ 📦 **ProductBulkUpdateDialog** (`src/shared/components/ui/ProductBulkUpdateDialog.tsx`)
  - **Purpose**: Product-specific bulk operations optimized for product management
  - **Use for**: Product management, inventory updates, catalog maintenance
  - **When to use**: Specifically for bulk product operations with product-specific fields
  - **Features**: Product-specific fields, inventory management, pricing updates, category assignments
  - **Examples**: Product catalog updates, inventory management, pricing changes, category assignments

#### 📊 **Analytics & Data Visualization**

  - **When to use**: When users need to customize which columns are visible in analytics tables
  - **Features**: Analytics-specific columns, rate comparisons, financial data handling, saved column sets
  - **Examples**: Rate analyzer dashboards, financial reports, analytics tables, performance metrics

- ✅ 📦 **ColumnSelector** (`src/shared/components/ui/ColumnSelector.tsx`)
  - **Purpose**: General column selection component for table customization
  - **Use for**: Table customization, data views, user preferences
  - **When to use**: When users need to show/hide columns in any data table
  - **Features**: Column visibility toggles, drag-and-drop reordering, saved preferences
  - **Examples**: Data tables, report customization, user preferences, view management

#### 📤📥 **Data Import/Export**
- ✅ 📦 **ExportDialog** (`src/shared/components/ui/ExportDialog.tsx`)
  - **Purpose**: Data export functionality with format options and filtering
  - **Use for**: Data export, report generation, backup creation
  - **When to use**: When users need to export data in various formats (CSV, Excel, PDF)
  - **Features**: Multiple export formats, data filtering, progress tracking, download management
  - **Examples**: Product exports, user data exports, report generation, data backups

- ✅ 📦 **ImportDialog** (`src/shared/components/ui/ImportDialog.tsx`)
  - **Purpose**: Data import functionality with validation and error handling
  - **Use for**: Data import, bulk data loading, migration tools
  - **When to use**: When users need to import data from external sources
  - **Features**: File validation, error reporting, progress tracking, data mapping, rollback options
  - **Examples**: Product imports, user data imports, CSV uploads, data migration

### Utility Components

#### ⏳ **Loading & States**
- ✅ 📦 **Spinner** (`src/shared/components/ui/Spinner.tsx`)
  - **Purpose**: Loading indicator for async operations and loading states
  - **Use for**: Button loading states, page loading, async operations, data fetching
  - **When to use**: When users need visual feedback that something is processing
  - **Features**: Multiple sizes, color variants, smooth animations
  - **Examples**: Form submissions, data loading, file uploads, API calls

- ✅ 📦 **SkeletonLoader** (`src/shared/components/ui/SkeletonLoader.tsx`)
  - **Purpose**: Content placeholder that mimics the shape of loading content
  - **Use for**: Page loading, content placeholders, improving perceived performance
  - **When to use**: When loading content that has a predictable structure (tables, cards, lists)
  - **Features**: Animated shimmer effect, customizable shapes, responsive design
  - **Examples**: Table loading, card loading, profile loading, dashboard loading

#### ❌ **Error Handling**
- ✅ 📦 **ErrorDisplay** (`src/shared/components/ui/ErrorDisplay.tsx`)
  - **Purpose**: Consistent error message display with actions and recovery options
  - **Use for**: Error handling, validation messages, failure states, API errors
  - **When to use**: When operations fail and users need clear error information
  - **Features**: Error types, retry actions, detailed messages, user-friendly formatting
  - **Examples**: API failures, validation errors, network errors, permission errors

#### 🧭 **Navigation & Pagination**
- ✅ 📦 **Pagination** (`src/shared/components/ui/Pagination.tsx`)
  - **Purpose**: Page navigation controls for large datasets
  - **Use for**: Data tables, search results, content listings, large datasets
  - **When to use**: When you have more data than can be displayed on a single page
  - **Features**: Page numbers, previous/next buttons, page size selection, total count display
  - **Examples**: Product listings, user tables, search results, order history

- ✅ 📦 **Breadcrumb** (`src/shared/components/ui/Breadcrumb.tsx`)
  - **Purpose**: Navigation breadcrumbs showing user's location in the app hierarchy
  - **Use for**: Page navigation, location indication, hierarchical navigation
  - **When to use**: In multi-level applications where users need to understand their location
  - **Features**: Clickable path segments, separator customization, responsive design
  - **Examples**: Settings > Profile > Security, Products > Category > Item, Admin > Users > Edit

## 🤔 Decision Trees for Complex Choices

### **Which Filter Bar Should I Use?**
```
Do you need basic search + a few dropdown filters?
├─ YES → 📦 SimpleFilterBar (Products page pattern)
└─ NO → Do you need advanced filtering, saved views, or complex data management?
    ├─ YES → 📦 EnhancedFilterBar (Admin dashboards)
    └─ NO → Are you building analytics/reporting interface?
        ├─ YES → 📦 RateAnalyzerFilterBar (Analytics pages)
        └─ NO → 📦 SimpleFilterBar (default choice)
```

### **Which Input Component Should I Use?**
```
Is this for a modal or space-constrained layout?
├─ YES → Do you need floating label animation?
│   ├─ YES → 📦 FloatingLabelInput/Select/Textarea (36px height)
│   └─ NO → 📦 Input/Select + Label (36px height, modal prop)
└─ NO → Regular form with traditional layout?
    └─ YES → 📦 Input/Select/Textarea + Label (40px height)
```

### **Which Select Component Should I Use?**
```
Do you need multiple selections?
├─ YES → 📦 SimpleMultiSelect (MANDATORY for multi-select)
└─ NO → Single selection needed?
    └─ YES → Is this in a modal/compact form?
        ├─ YES → 📦 FloatingLabelSelect (floating label, rich features)
        └─ NO → Traditional layout?
            ├─ Simple dropdown → 📦 SimpleSelect (clean, lightweight)
            └─ Need accessibility features → 📦 Select (Radix-based)
```

### **Which Bulk Update Component Should I Use?**
```
How complex are your bulk operations?
├─ Simple field updates (status, category) → 📦 SimpleBatchUpdateDialog
├─ Product-specific operations → 📦 ProductBulkUpdateDialog  
└─ Complex operations with preview/validation → 📦 AdvancedBulkUpdateDialog
```

### **Which Data Display Should I Use?**
```
What type of data are you displaying?
├─ Tabular data (rows/columns) → 📦 EnhancedDataTable (MANDATORY)
├─ Grouped/categorized data → 📦 ProductsAccordionView (colored sections)
├─ Individual items in grid → 📦 Card (general) or ProductCard (products)
└─ Dashboard widgets → 📦 Card with Header/Content/Footer
```

## 🚫 FORBIDDEN Components

### ❌ DO NOT USE - Causes CSS Conflicts
- `FloatingLabelMultiSelect` - Use `SimpleMultiSelect` instead
- `EnhancedMultiSelectFilter` - Only for filter bars, not forms
- `FloatingDropdown` - Use standard Select components
- `CustomMultiSelect` - Use `SimpleMultiSelect` instead
- Any custom table implementations - Use `EnhancedDataTable` only

### ❌ DO NOT CREATE - Use Existing Components
- Custom CSS files in feature directories
- Custom table components
- Custom dropdown implementations
- Custom modal components without using Dialog base

## 🎯 Component Selection Guide

### "I need to display data..." 
**→ Data Display & Tables Tab**
- **Rows and columns?** → 📦 **EnhancedDataTable** (mandatory for all tables)
- **Grouped/categorized data?** → 📦 **ProductsAccordionView** (colored sections, space-efficient)
- **Individual items in cards?** → 📦 **Card** (general) or 📦 **ProductCard** (product-specific)
- **Dashboard widgets?** → 📦 **Card** with CardHeader/CardContent/CardFooter

### "I need users to find/filter data..."
**→ Filter Bars & Search Tab**
- **Basic search + filters?** → 📦 **SimpleFilterBar** (80% of cases - like Products page)
- **Complex admin interface?** → 📦 **EnhancedFilterBar** (advanced filtering, saved views)
- **Analytics/reporting?** → 📦 **RateAnalyzerFilterBar** (specialized for analytics)
- **Global search box?** → 📦 **SearchInput** (standalone search functionality)

### "I need user input..."
**→ Forms & Input Fields Tab**

#### **Space-constrained (modals, compact forms)?**
- **Text input?** → 📦 **FloatingLabelInput** (animated floating label, 36px height)
- **Dropdown selection?** → 📦 **FloatingLabelSelect** (rich dropdown with search)
- **Long text?** → 📦 **FloatingLabelTextarea** (multi-line with floating label)

#### **Regular forms with traditional layout?**
- **Text input?** → 📦 **Input** + 📦 **Label** (40px height, separate label)
- **Dropdown selection?** → 📦 **Select** + 📦 **Label** (Radix-based, accessible)
- **Multiple selections?** → 📦 **SimpleMultiSelect** (mandatory for multi-select)
- **Long text?** → 📦 **Textarea** + 📦 **Label** (resizable, traditional layout)

### "I need user actions/navigation..."
**→ Actions & Navigation Tab**
- **Any clickable action?** → 📦 **Button** (save, delete, edit, submit, navigate)
- **New page?** → 📦 **PageContextHeader** (MANDATORY for all new pages)
- **Multiple sections/tabs?** → 📦 **GradientTabBar** (modern tab navigation)

### "I need to show feedback/status..."
**→ Feedback & Status Tab**
- **Explain what something does?** → 📦 **Tooltip** (soft gray theme, explanatory)
- **Confirm action completed?** → 📦 **Toast** (success, error, warning messages)
- **Show status/category?** → 📦 **Badge** (active/inactive, counts, labels)
- **Show operation progress?** → 📦 **Progress** (uploads, processing, completion)

### "I need focused user attention..."
**→ Modals & Overlays Tab**
- **Edit form or confirmation?** → 📦 **Dialog** (modal with backdrop, focus management)
- **Settings or detailed view?** → 📦 **Sheet** (side panel, doesn't fully block content)
- **Quick menu or mini form?** → 📦 **Popover** (floating content, anchored to trigger)

### "I need to manage multiple items..."
**→ Bulk Operations Tab**
- **Complex bulk editing?** → 📦 **AdvancedBulkUpdateDialog** (preview, validation, complex operations)
- **Simple bulk updates?** → 📦 **SimpleBatchUpdateDialog** (basic field changes)
- **Product-specific bulk operations?** → 📦 **ProductBulkUpdateDialog** (inventory, pricing, categories)

### "I need analytics/specialized features..."
**→ Analytics & Specialized Tab**

- **General table customization?** → 📦 **ColumnSelector** (show/hide columns, reorder)
- **Export data?** → 📦 **ExportDialog** (CSV, Excel, PDF export with options)
- **Import data?** → 📦 **ImportDialog** (file upload, validation, error handling)

### "I need loading/error states..."
**→ Utility & States Tab**
- **Show loading?** → 📦 **Spinner** (button loading, async operations)
- **Content placeholder?** → 📦 **SkeletonLoader** (table/card loading, better UX)
- **Handle errors?** → 📦 **ErrorDisplay** (API failures, validation errors)
- **Navigate large datasets?** → 📦 **Pagination** (page controls, size selection)
- **Show navigation path?** → 📦 **Breadcrumb** (hierarchical navigation)

## 🔄 Common Component Combinations

### **Standard Data Page Pattern:**
```tsx
<PageContextHeader /> + <SimpleFilterBar /> + <EnhancedDataTable />
```

### **Modal Form Pattern:**
```tsx
<Dialog> + <FloatingLabelInput> + <FloatingLabelSelect> + <Button>
```

### **Dashboard Widget Pattern:**
```tsx
<Card> + <CardHeader> + <CardContent> + <Badge> + <Button>
```

### **Bulk Operations Pattern:**
```tsx
<EnhancedDataTable> + <AdvancedBulkUpdateDialog> + <Toast>
```

## Component Usage Guidelines

### Card Components
```tsx
// ✅ CORRECT - Use updated Card component (now styled like product cards)
<Card className="h-full">
  <CardHeader>
    <CardTitle>{product.name}</CardTitle>
    <div className="flex gap-2 mt-2">
      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
        {product.category}
      </span>
      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
        Active
      </span>
    </div>
  </CardHeader>
  <CardContent>
    <div className="flex-1">
      <p className="text-sm text-gray-600 mb-4">{product.description}</p>
      {/* Additional content */}
    </div>
  </CardContent>
  <CardFooter>
    <Button variant="outline" size="sm" className="flex-1">
      Edit
    </Button>
    <Button variant="outline" size="sm" className="text-red-600">
      Delete
    </Button>
  </CardFooter>
</Card>
```

### Form Components
```tsx
// ✅ CORRECT - Multi-select
<SimpleMultiSelect
  placeholder="Select options"
  value={selectedValues}
  onChange={setSelectedValues}
  options={options}
/>
```

## Quality Standards

### Required Specifications
- **Action buttons**: `h-9 w-9 p-0` (36px square)
- **Primary text**: `font-semibold text-sm text-ocean-800`
- **Labels**: Ocean blue 600 (`var(--label-color)`)
- **Tooltips**: Soft gray theme (`theme="default"`)

---

**Last Updated**: December 2024