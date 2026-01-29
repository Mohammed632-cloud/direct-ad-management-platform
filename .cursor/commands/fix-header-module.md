---
name: fix-header-module
description: Fix page headers across an entire module to follow standard layout
---

# 🔧 Fix Header - Standardize Page Header Layout (Module-Level)

## Purpose

Audit and fix page header layouts across an **entire module** to ensure they follow the standard pattern: correct size, color, no white containers, proper positioning, and only primary action buttons. This command searches all files in the specified module directory for page header implementations and fixes them.

**Note:** This is a **module-level** command. For page-level fixes, use `/fix-header [file-path]`.

---

## 📋 Usage

```
/fix-header-module [path-to-module]
```

**Examples:**
```
/fix-header-module src/features/email-marketing/
/fix-header-module src/features/subscription-management/
/fix-header-module src/features/analytics/
```

---

## 🔍 Module Search Strategy

This command searches the entire module directory for page header patterns:

1. **List all files** in the module directory recursively
2. **Filter** for React component files (`.tsx`, `.jsx`)
3. **Search each file** for header patterns:
   - Page header implementations
   - Title elements (`<h1>`, page titles)
   - Action buttons in headers
   - Header-related code patterns
4. **Collect all violations** across the module
5. **Apply fixes** to all affected files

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

## 📊 Report Format

### **Summary:**
```
🔧 Page Header Module Audit Report
━━━━━━━━━━━━━━━━━━━━━━━━
Module: src/features/email-marketing/
Files Scanned: 25
Files with Headers: 12
Total Violations: 24
Status: ❌ NON-COMPLIANT
```

### **Files with Violations:**

```
📁 src/features/email-marketing/pages/ContactsPage.tsx
  Headers: 1
  Violations: 3
  
  🔴 CRITICAL - Line 45
    Issue: Not using standard header pattern
    Fixed: Replaced with standard header structure
  
  🔴 CRITICAL - Line 50
    Issue: White container wrapper
    Fixed: Removed wrapper, moved header inside main container
  
  🟡 IMPORTANT - Line 55
    Issue: Icon-only buttons in header
    Fixed: Removed icon buttons, kept only primary actions

📁 src/features/email-marketing/pages/CampaignsPage.tsx
  Headers: 1
  Violations: 4
  ...

📁 src/features/email-marketing/components/templates/TemplateList.tsx
  Headers: 1
  Violations: 2
  ...
```

### **Action Items Summary:**
```
✅ Module-wide fixes:
  - Removed 8 white container wrappers
  - Fixed 12 title styling issues
  - Removed 15 icon-only buttons
  - Removed 6 dropdown menus
  - Standardized 12 header layouts
```

---

## 🚀 Execution Steps

When this command is invoked:

1. **LIST** all files in the specified module directory recursively
2. **FILTER** for React component files (`.tsx`, `.jsx`)
3. **SEARCH** each file for page header patterns
4. **COLLECT** all violations across the module
5. **AUDIT** against the header standards
6. **IDENTIFY** all violations with file paths and line numbers
7. **GENERATE** detailed module-wide report with specific fixes
8. **ASK** user if they want automatic fixes applied
9. **APPLY** fixes if confirmed (replace code in all affected files)
10. **VERIFY** no linter errors introduced
11. **SUMMARIZE** changes made across the module

---

## 📚 Additional References

- **Page-Level Command:** `.cursor/commands/fix-header.md`
- **Filter Bar Command:** `.cursor/commands/fix-filter-bar.md`
- **Reference Implementation:** `src/features/email-marketing/components/templates/TemplateList.tsx`
- **Design Tokens:** `DESIGN_TOKENS_REFERENCE.md`

---

**This is a MODULE-LEVEL command. It searches all files in the specified module directory.**
**For single-page fixes, use `/fix-header [file-path]`.**
**All fixes are applied automatically if confirmed by the user.**


