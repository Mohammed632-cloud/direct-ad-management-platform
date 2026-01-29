---
name: fix-formatting-issues
description: Master command that runs all page-level formatting fix commands (filter bar, data table, header)
---

# 🔧 Fix Formatting Issues - Master Command for Page-Level Fixes

## Purpose

This is a **master command** that runs all page-level formatting fix commands on a single page. It combines:
- `/fix-filter-bar` - Standardize filter bar layout
- `/fix-data-table` - Standardize data table implementation
- `/fix-header` - Standardize page header implementation

This command ensures all formatting issues on a page are fixed in one pass.

---

## 📋 Usage

```
/fix-formatting-issues [path-to-component]
```

**Examples:**
```
/fix-formatting-issues src/features/products/pages/ProductsPage.tsx
/fix-formatting-issues src/features/events/pages/EventsPage.tsx
/fix-formatting-issues src/features/email-marketing/components/templates/TemplateList.tsx
```

**Note:** This is a **page-level** command. It fixes formatting issues on a single page/component file.

---

## 🔄 What This Command Does

This master command executes the following commands in sequence:

1. **Fix Filter Bar** (`/fix-filter-bar`)
   - Ensures filter bar fits on one line on 14-inch screen
   - Moves action buttons to page header
   - Standardizes filter layout and pagination

2. **Fix Data Table** (`/fix-data-table`)
   - Ensures tables use `AdvancedDataTable` or `EnhancedDataTable`
   - Standardizes row heights, typography, and action buttons
   - Fixes selection patterns and accessibility

3. **Fix Header** (`/fix-header`)
   - Ensures page uses `PageHeader` component
   - Moves actions from filter bar to header
   - Standardizes breadcrumbs and title styling

---

## 📊 Execution Flow

```
┌─────────────────────────────────────────┐
│  /fix-formatting-issues [file-path]    │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 1: Read and analyze file         │
│  - Identify filter bar                  │
│  - Identify data table                  │
│  - Identify page header                 │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 2: Run /fix-filter-bar            │
│  - Audit filter bar layout              │
│  - Fix violations                      │
│  - Move actions to header               │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 3: Run /fix-data-table           │
│  - Audit table implementation           │
│  - Fix table violations                 │
│  - Standardize table styling            │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 4: Run /fix-header                │
│  - Audit page header                    │
│  - Fix header violations                │
│  - Ensure actions are in header        │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 5: Generate combined report      │
│  - Summary of all fixes                 │
│  - List all violations found            │
│  - Show all changes made                │
└─────────────────────────────────────────┘
```

---

## 📋 Combined Audit Checklist

When this command runs, it checks for:

### Filter Bar Issues
- [ ] Filter bar fits on one line (14-inch screen)
- [ ] Maximum 3 filter dropdowns inline
- [ ] Actions (Export, Import, Create) moved to page header
- [ ] Uses `EnhancedFilterBar` or `SimpleFilterBar`
- [ ] Pagination properly configured
- [ ] View toggle present
- [ ] No Sort button (sorting via column headers)

### Data Table Issues
- [ ] Uses `AdvancedDataTable` or `EnhancedDataTable`
- [ ] NOT a custom `<table>` implementation
- [ ] Proper row heights and typography
- [ ] Action buttons are `h-9 w-9 p-0`
- [ ] Icons are `h-4 w-4`
- [ ] No duplicate selection columns
- [ ] Table container has no padding

### Page Header Issues
- [ ] Uses `PageHeader` component
- [ ] Title uses proper styling (handled by component)
- [ ] Breadcrumbs use PageHeader's breadcrumbs prop
- [ ] Actions in PageHeader's actions prop (not in filter bar)
- [ ] Back button handled by PageHeader
- [ ] No duplicate action handlers

---

## 📊 Report Format

### **Summary:**
```
🔧 Formatting Issues Fix Report
━━━━━━━━━━━━━━━━━━━━━━━━
File: src/features/products/pages/ProductsPage.tsx

Filter Bar: ✅ FIXED (3 violations)
Data Table: ✅ FIXED (5 violations)
Page Header: ✅ FIXED (2 violations)

Total Violations: 10
Total Fixes Applied: 10
Status: ✅ ALL FIXED
```

### **Detailed Report:**

```
━━━━━━━━━━━━━━━━━━━━━━━━
FILTER BAR FIXES
━━━━━━━━━━━━━━━━━━━━━━━━

🔴 CRITICAL - Line 120
  Issue: Actions in filter bar (onCreate, onExport)
  Fixed: Moved to PageHeader actions prop

🟡 IMPORTANT - Line 85
  Issue: Filter bar wraps to two lines
  Fixed: Reduced filters to 3, adjusted widths

🟡 IMPORTANT - Line 90
  Issue: Sort button present
  Fixed: Removed (sorting via column headers)

━━━━━━━━━━━━━━━━━━━━━━━━
DATA TABLE FIXES
━━━━━━━━━━━━━━━━━━━━━━━━

🔴 CRITICAL - Line 245
  Issue: Custom <table> implementation
  Fixed: Replaced with EnhancedDataTable

🔴 CRITICAL - Line 250
  Issue: Duplicate selection columns
  Fixed: Set enableSelection={false}

🟡 IMPORTANT - Line 280
  Issue: Action buttons wrong size
  Fixed: Changed to h-9 w-9 p-0

🟡 IMPORTANT - Line 285
  Issue: Icons wrong size
  Fixed: Changed to h-4 w-4

🟡 IMPORTANT - Line 290
  Issue: Table container has padding
  Fixed: Removed padding, set p-0

━━━━━━━━━━━━━━━━━━━━━━━━
PAGE HEADER FIXES
━━━━━━━━━━━━━━━━━━━━━━━━

🔴 CRITICAL - Line 45
  Issue: Not using PageHeader component
  Fixed: Replaced with PageHeader component

🟡 IMPORTANT - Line 50
  Issue: Actions in wrong location
  Fixed: Moved to PageHeader actions prop
```

### **Action Items Summary:**
```
✅ Filter Bar:
  - Moved 3 actions to page header
  - Reduced filters to 3 inline
  - Removed sort button

✅ Data Table:
  - Replaced custom table with EnhancedDataTable
  - Fixed selection column duplication
  - Standardized button and icon sizes
  - Removed table container padding

✅ Page Header:
  - Replaced custom header with PageHeader component
  - Moved actions from filter bar to header
  - Added breadcrumbs
```

---

## 🎯 Success Criteria

After running this command, the page should have:

- [ ] ✅ **Filter bar** fits on one line, actions moved to header
- [ ] ✅ **Data table** uses standard component, proper styling
- [ ] ✅ **Page header** uses PageHeader component, contains all actions
- [ ] ✅ **No duplicate** action handlers
- [ ] ✅ **No linter errors** introduced
- [ ] ✅ **All violations** fixed

---

## 🚀 Execution Steps

When this command is invoked:

1. **READ** the specified file
2. **ANALYZE** the file for filter bar, data table, and header
3. **RUN** `/fix-filter-bar` logic
   - Identify filter bar violations
   - Apply fixes
4. **RUN** `/fix-data-table` logic
   - Identify table violations
   - Apply fixes
5. **RUN** `/fix-header` logic
   - Identify header violations
   - Apply fixes
6. **VERIFY** no conflicts between fixes
7. **GENERATE** combined report
8. **ASK** user if they want automatic fixes applied
9. **APPLY** all fixes if confirmed
10. **VERIFY** no linter errors introduced
11. **SUMMARIZE** all changes made

---

## 📚 Related Commands

### Page-Level Commands (Single File)
- `/fix-filter-bar [path]` - Fix filter bar only
- `/fix-data-table [path]` - Fix data table only
- `/fix-header [path]` - Fix page header only
- `/fix-formatting-issues [path]` - Fix all three (this command - page-level only)

### Module-Level Commands (Entire Module)
- `/fix-filter-bar-module [module-path]` - Fix filter bars across module
- `/fix-data-table-module [module-path]` - Fix data tables across module
- `/fix-header-module [module-path]` - Fix page headers across module
- `/fix-metric-cards [module-path]` - Fix metric cards across module

---

## 📚 Additional References

- **Filter Bar Standard:** `.cursor/commands/fix-filter-bar.md`
- **Data Table Standard:** `.cursor/commands/fix-data-table.md`
- **Page Header Standard:** `.cursor/commands/fix-header.md`
- **Design Tokens:** `DESIGN_TOKENS_REFERENCE.md`
- **Architecture:** `ENHANCED_MODULAR_ARCHITECTURE.md`

---

## 💡 Tips

1. **Use this command** when you want to fix all formatting issues on a page at once
2. **Use individual commands** when you only need to fix one specific area
3. **Run this command** after major refactoring to ensure consistency
4. **Check the report** to see what was fixed before committing

---

**This is a PAGE-LEVEL command. It fixes formatting issues on a single page/component.**
**For module-level fixes, use `/fix-metric-cards [module-path]`.**
**All fixes are applied automatically if confirmed by the user.**

