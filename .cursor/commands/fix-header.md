---
name: fix-header
description: Fix page header on a single page to ensure correct formatting, size, color, and layout
---

# 🔧 Fix Header - Standardize Page Header Layout (Page-Level)

## Purpose

Audit and fix page header layouts on a **single page** to ensure they follow the standard pattern: correct size, color, no white containers, proper positioning, and only primary action buttons.

**Note:** This is a **page-level** command. For module-level fixes, use `/fix-header-module [module-path]`.

---

## 📋 Usage

```
/fix-header [path-to-component]
```

**Examples:**
```
/fix-header src/features/email-marketing/pages/ContactsPage.tsx
/fix-header src/features/subscription-management/pages/AddOnManagementPage.tsx
/fix-header src/features/analytics/pages/DashboardPage.tsx
```

---

## 🎯 Standard Header Pattern

A properly formatted page header MUST follow this pattern:

### Layout Structure

```tsx
{/* Main Content */}
<div className="max-w-7xl mx-auto px-6 py-6">
  {/* Page Header */}
  <div className="flex items-center justify-between mb-6">
    <div>
      <h1 className="text-2xl font-semibold text-ocean-800">Page Title</h1>
      <p className="text-sm text-gray-500 mt-1">
        Page subtitle or description
      </p>
    </div>
    
    {/* Primary Actions - Export, Import, Create */}
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={handleExport}>
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>
      <Button variant="outline" size="sm" onClick={handleImport}>
        <Upload className="h-4 w-4 mr-2" />
        Import
      </Button>
      <Button 
        className="bg-ocean-600 hover:bg-ocean-700"
        size="sm"
        onClick={handleCreate}
      >
        <Plus className="h-4 w-4 mr-2" />
        New Item
      </Button>
    </div>
  </div>
  
  {/* Rest of page content... */}
</div>
```

### Critical Requirements

1. **NO White Container** - Header should NOT be wrapped in `bg-white border-b border-gray-200`
2. **Inside Main Content Container** - Header should be the first element inside `max-w-7xl mx-auto px-6 py-6`
3. **Correct Title Styling** - `text-2xl font-semibold text-ocean-800`
4. **Correct Subtitle Styling** - `text-sm text-gray-500 mt-1`
5. **Only Primary Actions** - Export, Import, Create/New buttons only
6. **No Icon Buttons** - No ghost/outline icon-only buttons (refresh, settings, etc.)
7. **No Dropdown Menus** - No "More Options" or settings dropdowns in header
8. **Proper Spacing** - `mb-6` margin bottom to separate from content below

---

## ❌ Elements That Do NOT Belong in Header

These elements must be **removed from the header**:

| Element | Where to Move |
|---------|---------------|
| **Refresh Button** | Move to filter bar (`EnhancedFilterBar` has `onRefresh`) |
| **View Toggle** | Move to filter bar (`EnhancedFilterBar` has `onViewChange`) |
| **Real-time Indicator** | Remove or move to filter bar (if needed) |
| **Activity Feed Button** | Remove or move to navigation/sidebar |
| **AI Insights Button** | Remove or move to navigation/sidebar |
| **Analytics Button** | Remove or move to navigation/sidebar |
| **Keyboard Shortcuts Button** | Remove (keyboard shortcuts work globally) |
| **More Options Dropdown** | Remove or move items to appropriate locations |
| **Settings Button** | Move to page-specific settings panel/modal |
| **Icon-only buttons** | All icon-only buttons should be removed from header |

---

## ✅ Standard Header Implementation

### Step 1: Remove White Container Wrapper

```tsx
// ❌ BAD - White container wrapper
<div className="bg-white border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-6 py-6">
    <div className="flex items-center justify-between">
      {/* Header content */}
    </div>
  </div>
</div>

// ✅ GOOD - Header inside main content container
<div className="max-w-7xl mx-auto px-6 py-6">
  <div className="flex items-center justify-between mb-6">
    {/* Header content */}
  </div>
</div>
```

### Step 2: Use Correct Title and Subtitle Styling

```tsx
// ❌ BAD - Wrong size, weight, or color
<h1 className="text-3xl font-bold text-gray-900">Contacts</h1>
<h1 className="text-xl font-medium text-ocean-600">Contacts</h1>
<h1 className="text-2xl font-bold text-ocean-700">Contacts</h1>

// ✅ GOOD - Standard styling
<h1 className="text-2xl font-semibold text-ocean-800">Contacts</h1>
<p className="text-sm text-gray-500 mt-1">
  Manage your email subscribers and contact lists
</p>
```

### Step 3: Keep Only Primary Action Buttons

```tsx
// ❌ BAD - Too many buttons, icon buttons, dropdowns
<div className="flex items-center gap-3">
  <RealtimeIndicator ... />
  <Button variant="ghost" size="sm">
    <Activity className="h-4 w-4" />
  </Button>
  <Button variant="ghost" size="sm">
    <Brain className="h-4 w-4" />
  </Button>
  <Button variant="ghost" size="sm">
    <BarChart3 className="h-4 w-4" />
  </Button>
  <Button variant="ghost" size="sm">
    <Keyboard className="h-4 w-4" />
  </Button>
  <DropdownMenu>
    <DropdownMenuTrigger>
      <Button variant="outline" size="sm">
        <MoreVertical className="h-4 w-4" />
      </Button>
    </DropdownMenuTrigger>
  </DropdownMenu>
  <Button variant="outline" onClick={handleExport}>
    <Download className="h-4 w-4 mr-2" />
    Export
  </Button>
  <Button variant="outline" onClick={handleImport}>
    <Upload className="h-4 w-4 mr-2" />
    Import
  </Button>
  <Button className="bg-ocean-600 hover:bg-ocean-700" onClick={handleCreate}>
    <Plus className="h-4 w-4 mr-2" />
    Add Contact
  </Button>
</div>

// ✅ GOOD - Only primary actions
<div className="flex items-center gap-2">
  <Button variant="outline" size="sm" onClick={handleExport}>
    <Download className="h-4 w-4 mr-2" />
    Export
  </Button>
  <Button variant="outline" size="sm" onClick={handleImport}>
    <Upload className="h-4 w-4 mr-2" />
    Import
  </Button>
  <Button 
    className="bg-ocean-600 hover:bg-ocean-700"
    size="sm"
    onClick={handleCreate}
  >
    <Plus className="h-4 w-4 mr-2" />
    Add Contact
  </Button>
</div>
```

### Step 4: Remove Icon from Title (Optional)

```tsx
// ❌ BAD - Icon in title (not standard)
<h1 className="text-2xl font-semibold text-ocean-800 flex items-center gap-3">
  <Users className="h-7 w-7" />
  Contacts
</h1>

// ✅ GOOD - Clean title without icon
<h1 className="text-2xl font-semibold text-ocean-800">Contacts</h1>
```

---

## 🔍 Audit Checklist

When running this command, check for these issues:

### Issue 1: White Container Wrapper

```tsx
// ❌ BAD - Header wrapped in white container
<div className="min-h-screen bg-gray-50">
  <div className="bg-white border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between">
        {/* Header */}
      </div>
    </div>
  </div>
  <div className="max-w-7xl mx-auto px-6 py-6">
    {/* Content */}
  </div>
</div>

// ✅ GOOD - Header in main content area
<div className="min-h-screen bg-gray-50">
  <div className="max-w-7xl mx-auto px-6 py-6">
    <div className="flex items-center justify-between mb-6">
      {/* Header */}
    </div>
    {/* Content */}
  </div>
</div>
```

### Issue 2: Wrong Title Styling

```tsx
// ❌ BAD - Wrong size/weight/color
<h1 className="text-3xl font-bold text-gray-900">Title</h1>
<h1 className="text-xl font-medium text-ocean-600">Title</h1>

// ✅ GOOD - Standard styling
<h1 className="text-2xl font-semibold text-ocean-800">Title</h1>
```

### Issue 3: Icon Buttons in Header

```tsx
// ❌ BAD - Icon-only buttons in header
<div className="flex items-center gap-3">
  <Button variant="ghost" size="sm">
    <RefreshCw className="h-4 w-4" />
  </Button>
  <Button variant="ghost" size="sm">
    <Settings className="h-4 w-4" />
  </Button>
  {/* ... */}
</div>

// ✅ GOOD - Only primary action buttons
<div className="flex items-center gap-2">
  <Button variant="outline" size="sm">
    <Download className="h-4 w-4 mr-2" />
    Export
  </Button>
  {/* ... */}
</div>
```

### Issue 4: Missing or Wrong Spacing

```tsx
// ❌ BAD - No margin bottom or wrong spacing
<div className="flex items-center justify-between">
  {/* Header */}
</div>
{/* Content immediately follows */}

// ✅ GOOD - Proper spacing
<div className="flex items-center justify-between mb-6">
  {/* Header */}
</div>
{/* Content with proper separation */}
```

### Issue 5: Header Outside Main Container

```tsx
// ❌ BAD - Header outside main content container
<div className="min-h-screen bg-gray-50">
  <div className="bg-white border-b">
    {/* Header */}
  </div>
  <div className="max-w-7xl mx-auto px-6 py-6">
    {/* Content */}
  </div>
</div>

// ✅ GOOD - Header inside main content container
<div className="min-h-screen bg-gray-50">
  <div className="max-w-7xl mx-auto px-6 py-6">
    <div className="flex items-center justify-between mb-6">
      {/* Header */}
    </div>
    {/* Content */}
  </div>
</div>
```

---

## 🛠️ Refactoring Guide

### Before: Overcomplicated Header

```tsx
// ❌ PROBLEMATIC CODE
<div className="min-h-screen bg-gray-50">
  {/* Header */}
  <div className="bg-white border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ocean-800 flex items-center gap-3">
            <Users className="h-7 w-7" />
            Contacts
          </h1>
          <p className="text-gray-600 mt-1">
            Manage your email subscribers and contact lists
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <RealtimeIndicator ... />
          <Button variant="ghost" size="sm">
            <Activity className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Brain className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <BarChart3 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Keyboard className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="outline" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            {/* ... */}
          </DropdownMenu>
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={handleImport}>
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button className="bg-ocean-600 hover:bg-ocean-700" onClick={handleCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Add Contact
          </Button>
        </div>
      </div>
    </div>
  </div>
  
  {/* Content */}
  <div className="max-w-7xl mx-auto px-6 py-6">
    {/* ... */}
  </div>
</div>
```

### After: Clean Standard Header

```tsx
// ✅ REFACTORED CODE
<div className="min-h-screen bg-gray-50">
  {/* Main Content */}
  <div className="max-w-7xl mx-auto px-6 py-6">
    {/* Page Header */}
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-ocean-800">Contacts</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your email subscribers and contact lists
        </p>
      </div>
      
      {/* Primary Actions - Export, Import, Create */}
      <div className="flex items-center gap-2">
        <Button 
          variant="outline"
          size="sm"
          onClick={handleExport}
        >
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
        <Button 
          variant="outline"
          size="sm"
          onClick={handleImport}
        >
          <Upload className="h-4 w-4 mr-2" />
          Import
        </Button>
        <Button 
          className="bg-ocean-600 hover:bg-ocean-700"
          size="sm"
          onClick={handleCreate}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Contact
        </Button>
      </div>
    </div>
    
    {/* Rest of page content */}
    {/* ... */}
  </div>
</div>
```

---

## 📐 Typography Reference

| Element | Class | Size | Weight | Color |
|---------|-------|------|--------|-------|
| **Title (h1)** | `text-2xl font-semibold text-ocean-800` | 24px (1.5rem) | 600 | Ocean 800 |
| **Subtitle (p)** | `text-sm text-gray-500 mt-1` | 14px (0.875rem) | 400 | Gray 500 |
| **Button Text** | `text-sm` (default) | 14px | 400 | Varies by variant |

---

## 📋 Summary Checklist

When fixing a header, verify:

### Layout Structure
- [ ] Header is inside main content container (`max-w-7xl mx-auto px-6 py-6`)
- [ ] NO white container wrapper (`bg-white border-b border-gray-200`)
- [ ] Uses `flex items-center justify-between mb-6`
- [ ] Proper spacing (`mb-6` for separation from content)

### Title & Subtitle
- [ ] Title uses `text-2xl font-semibold text-ocean-800`
- [ ] Subtitle uses `text-sm text-gray-500 mt-1`
- [ ] No icons in title (optional, but cleaner without)

### Action Buttons
- [ ] Only primary action buttons (Export, Import, Create/New)
- [ ] NO icon-only buttons (refresh, settings, etc.)
- [ ] NO dropdown menus (More Options, Settings, etc.)
- [ ] NO secondary indicators (real-time, activity feed, etc.)
- [ ] Buttons use `size="sm"` for consistency
- [ ] Buttons use `gap-2` for spacing

### Removed Elements
- [ ] NO Refresh button (move to filter bar)
- [ ] NO View toggle (move to filter bar)
- [ ] NO Real-time Indicator
- [ ] NO Activity Feed button
- [ ] NO AI Insights button
- [ ] NO Analytics button
- [ ] NO Keyboard Shortcuts button
- [ ] NO More Options dropdown
- [ ] NO Settings button

---

## 🔄 Quick Decision Flow

```
START
  │
  ├─ Is header wrapped in white container?
  │    └─ YES → Remove wrapper, move header inside main content container
  │
  ├─ Does title use text-2xl font-semibold text-ocean-800?
  │    └─ NO → Update to standard styling
  │
  ├─ Does subtitle use text-sm text-gray-500 mt-1?
  │    └─ NO → Update to standard styling
  │
  ├─ Are there icon-only buttons in header?
  │    └─ YES → Remove all icon-only buttons
  │
  ├─ Are there dropdown menus in header?
  │    └─ YES → Remove dropdown menus
  │
  └─ Are there more than 3 action buttons?
       └─ YES → Keep only Export, Import, Create/New
```

---

## 🔗 Related Files

- `src/features/email-marketing/components/templates/TemplateList.tsx` - Reference implementation
- `src/features/email-marketing/pages/ContactsPage.tsx` - Example (after fix)
- `.cursor/commands/fix-filter-bar.md` - Related command for filter bars

---

**Ready to fix headers!** Run `/fix-header [path]` to standardize any page's header. 🚀
