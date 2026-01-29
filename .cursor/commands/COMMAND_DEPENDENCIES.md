# 🔗 Command Dependencies & Relationships

## Overview

Understand which commands work well together and their relationships.

---

## 🔄 Command Relationships

### `/fix-filter-bar` Works Well With:
- **`/implement-view-modes`** - Add views to filter bar
- **`/add-filter-all-option`** - Add "All" option (if not included)
- **`/fix-data-table`** - Standardize table below filter
- **`/fix-spacing-layout`** - Fix spacing in filter bar

**Recommended Sequence:**
1. `/fix-filter-bar [path]`
2. `/implement-view-modes [path]`
3. `/fix-data-table [path]`

---

### `/fix-data-table` Works Well With:
- **`/fix-filter-bar`** - Standardize filter above table
- **`/fix-table-columns`** - Fix column definitions
- **`/standardize-status-badges`** - Standardize badges in table
- **`/add-column-picker-to-pages`** - Add column picker

**Recommended Sequence:**
1. `/fix-filter-bar [path]`
2. `/fix-data-table [path]`
3. `/fix-table-columns [path]` (if needed)

---

### `/cleanup-unused-code` Works Well With:
- **`/fix-import-paths`** - Fix imports (removes unused)
- **`/fix-spacing-layout`** - Fix spacing after cleanup
- **`/refactor-cleanup`** - Comprehensive cleanup

**Recommended Sequence:**
1. `/cleanup-unused-code [path]`
2. `/fix-import-paths [path]`
3. `/fix-spacing-layout [path]`

---

### `/fix-import-paths` Works Well With:
- **`/cleanup-unused-code`** - Remove unused imports
- **`/fix-spacing-layout`** - Fix spacing
- **`/refactor-cleanup`** - Comprehensive refactoring

**Recommended Sequence:**
1. `/fix-import-paths [path]`
2. `/cleanup-unused-code [path]`
3. `/fix-spacing-layout [path]`

---

### `/implement-view-modes` Works Well With:
- **`/fix-filter-bar`** - Add view toggle to filter bar
- **`/fix-data-table`** - Implement table view
- **`/fix-spacing-layout`** - Fix spacing in views

**Recommended Sequence:**
1. `/fix-filter-bar [path]`
2. `/implement-view-modes [path]`
3. `/fix-data-table [path]` (for table view)

---

### `/standardize-status-badges` Works Well With:
- **`/fix-data-table`** - Standardize badges in tables
- **`/fix-form-fields`** - Standardize badges in forms
- **`/design-token-check`** - Verify design compliance

**Recommended Sequence:**
1. `/standardize-status-badges [path]`
2. `/design-token-check [module]`

---

## 🔄 Workflow Dependencies

### `/standardize-page` Includes:
1. `/fix-import-paths`
2. `/cleanup-unused-code`
3. `/fix-spacing-layout`
4. `/fix-filter-bar`
5. `/implement-view-modes`
6. `/fix-data-table`
7. `/fix-form-fields`
8. `/test-page-quick`

**Dependencies:** All individual commands above

---

### `/pre-commit-checklist` Includes:
1. `/cleanup-unused-code`
2. `/fix-import-paths`
3. `/fix-spacing-layout`
4. `/design-token-check`
5. `/test-page-quick`
6. `/pr-ready`

**Dependencies:** All individual commands above

---

### `/daily-cleanup` Includes:
1. `/cleanup-unused-code`
2. `/fix-import-paths`
3. `/test-page-quick`

**Dependencies:** All individual commands above

---

## 📊 Command Groups

### Code Quality Group
**Commands:**
- `/cleanup-unused-code`
- `/fix-import-paths`
- `/fix-spacing-layout`
- `/refactor-cleanup`

**Use Together:** Often run in sequence for code quality

**Workflow:** `/daily-cleanup` or `/pre-commit-checklist`

---

### UI Component Group
**Commands:**
- `/fix-filter-bar`
- `/fix-data-table`
- `/fix-form-fields`
- `/standardize-status-badges`
- `/implement-view-modes`

**Use Together:** For complete UI standardization

**Workflow:** `/standardize-page` or `/ui-component-standardization`

---

### Testing Group
**Commands:**
- `/test-page-quick`
- `/test-feature-pages`
- `/test-pages`
- `/debug-failing-page`

**Use Together:** Different scopes of testing

**Workflow:** Run after fixes to verify

---

### Design System Group
**Commands:**
- `/fix-spacing-layout`
- `/design-token-check`
- `/standardize-status-badges`
- `/audit-charts`

**Use Together:** For design system compliance

**Workflow:** `/pre-commit-checklist` includes design checks

---

## 🎯 Common Command Chains

### Daily Development
```
/daily-cleanup [path]
→ /cleanup-unused-code
→ /fix-import-paths
→ /test-page-quick
```

### Before Commit
```
/pre-commit-checklist [path]
→ /cleanup-unused-code
→ /fix-import-paths
→ /fix-spacing-layout
→ /design-token-check
→ /test-page-quick
→ /pr-ready
```

### Page Standardization
```
/standardize-page [path]
→ /fix-import-paths
→ /cleanup-unused-code
→ /fix-spacing-layout
→ /fix-filter-bar
→ /implement-view-modes
→ /fix-data-table
→ /fix-form-fields
→ /test-page-quick
```

### UI Component Fix
```
/fix-filter-bar [path]
→ /implement-view-modes [path]
→ /fix-data-table [path]
→ /fix-form-fields [path]
→ /standardize-status-badges [path]
```

---

## 💡 Best Practices

### ✅ DO
- **Run related commands together** - More efficient
- **Use workflows** - Pre-configured sequences
- **Verify after fixes** - Always test
- **Follow recommended sequences** - Better results

### ❌ DON'T
- **Skip verification** - Always test after fixes
- **Run conflicting commands** - May undo each other
- **Ignore dependencies** - Some commands need others first

---

## 🔗 Related

- **Command Comparison:** `.cursor/commands/COMMAND_COMPARISON.md`
- **Command Workflows:** `.cursor/commands/COMMAND_WORKFLOWS.md`
- **Command Library:** `.cursor/commands/COMMAND_LIBRARY.md`

---

**Understand command relationships for better efficiency!** 🔗

