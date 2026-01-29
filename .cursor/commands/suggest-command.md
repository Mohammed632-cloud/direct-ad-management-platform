---
name: suggest-command
description: Get command suggestions based on current file/context - context-aware command recommendations
---

# 💡 Suggest Command - Context-Aware Recommendations

Analyzes your current file or context and suggests relevant commands to help with your task.

---

## 🎯 Usage

```
/suggest-command [file-path]
/suggest-command [directory-path]
/suggest-command (analyzes current file if open)
```

**Examples:**
```
/suggest-command src/features/email-marketing/pages/FormsPage.tsx
/suggest-command src/features/subscription-management/
/suggest-command  # Analyzes currently open file
```

---

## 🔍 How It Works

The command analyzes:
1. **File content** - Code patterns, issues detected
2. **File structure** - Components, imports, styling
3. **Common issues** - Hardcoded values, unused code, etc.
4. **Context** - What you're working on

Then suggests:
- **Commands to fix issues** found
- **Commands to standardize** components
- **Commands to improve** code quality
- **Related commands** that might help

---

## 📊 Detection Patterns

### Code Quality Issues
**Detects:**
- Unused imports
- Commented code
- Hardcoded spacing/colors
- Broken imports

**Suggests:**
- `/cleanup-unused-code`
- `/fix-import-paths`
- `/fix-spacing-layout`

### UI Component Issues
**Detects:**
- Filter bars without standard layout
- Missing view modes
- Inconsistent table columns
- Form fields without Label component

**Suggests:**
- `/fix-filter-bar`
- `/implement-view-modes`
- `/fix-data-table`
- `/fix-form-fields`

### Design System Issues
**Detects:**
- Hardcoded colors (#hex, rgb)
- Hardcoded spacing (px values)
- Inline styles
- Missing design tokens

**Suggests:**
- `/fix-spacing-layout`
- `/design-token-check`
- `/standardize-status-badges`

### Testing Needs
**Detects:**
- New pages
- Modified features
- Complex components

**Suggests:**
- `/test-page-quick`
- `/test-feature-pages`
- `/debug-failing-page` (if errors detected)

---

## 🎯 Common Suggestions

### For Pages with Filter Bars
**Suggests:**
- `/fix-filter-bar` - Standardize filter bar
- `/implement-view-modes` - Add missing views
- `/add-filter-all-option` - Add "All" option

### For Pages with Tables
**Suggests:**
- `/fix-data-table` - Standardize table
- `/fix-table-columns` - Fix column definitions
- `/add-column-picker-to-pages` - Add column picker

### For Forms
**Suggests:**
- `/fix-form-fields` - Standardize form fields
- `/add-error-handling` - Add error handling

### For New Features
**Suggests:**
- `/standardize-page` - Complete standardization
- `/test-feature-pages` - Test feature
- `/pre-commit-checklist` - Quality checks

### For Legacy Code
**Suggests:**
- `/standardize-page` - Complete standardization
- `/refactor-cleanup` - Comprehensive cleanup
- `/design-token-check` - Design compliance

---

## 💡 Pro Tips

### Tip 1: Run on New Files
When creating new files, get suggestions:
```bash
/suggest-command src/features/new-feature/pages/NewPage.tsx
```

### Tip 2: Run on Modified Files
After making changes, get suggestions:
```bash
/suggest-command [modified-file]
```

### Tip 3: Run on Directories
Get suggestions for entire feature:
```bash
/suggest-command src/features/email-marketing/
```

### Tip 4: Review Suggestions
Not all suggestions may be needed - review and choose:
- High priority: Fix issues
- Medium priority: Standardize
- Low priority: Nice to have

---

## 📋 Suggestion Categories

### 🔴 High Priority (Issues Found)
Commands to fix actual problems:
- Broken imports
- Unused code
- Design violations
- Missing functionality

### 🟡 Medium Priority (Standardization)
Commands to improve standards:
- Component standardization
- Design token compliance
- Code quality improvements

### 🟢 Low Priority (Enhancements)
Commands for nice-to-have improvements:
- Additional features
- Performance optimizations
- Documentation

---

## 🔗 Related Commands

### Discovery
- `/find-command` - Search for commands
- Browse `.cursor/commands/COMMAND_LIBRARY.md` - Complete library

### Workflows
- `/standardize-page` - Complete standardization
- `/pre-commit-checklist` - Quality checks
- `/daily-cleanup` - Quick cleanup

---

## 📚 Examples

### Example 1: New Page
```
/suggest-command src/features/email-marketing/pages/NewPage.tsx

Suggestions:
🔴 High Priority:
  - /fix-import-paths (broken imports detected)
  - /fix-spacing-layout (hardcoded spacing found)

🟡 Medium Priority:
  - /fix-filter-bar (filter bar needs standardization)
  - /implement-view-modes (only one view mode)

🟢 Low Priority:
  - /add-error-handling (error handling could be improved)
```

### Example 2: Modified Feature
```
/suggest-command src/features/subscription-management/

Suggestions:
🔴 High Priority:
  - /cleanup-unused-code (unused imports found)

🟡 Medium Priority:
  - /standardize-status-badges (inconsistent badge colors)
  - /fix-form-fields (form fields need standardization)

🟢 Low Priority:
  - /test-feature-pages (recommended: test after changes)
```

### Example 3: Legacy Code
```
/suggest-command src/features/legacy-feature/pages/

Suggestions:
🔴 High Priority:
  - /fix-spacing-layout (many hardcoded values)
  - /fix-import-paths (relative imports)

🟡 Medium Priority:
  - /standardize-page (complete standardization recommended)
  - /design-token-check (design compliance needed)

🟢 Low Priority:
  - /refactor-cleanup (consider refactoring)
```

---

## ✅ Action Plan

After getting suggestions:

1. **Review High Priority** - Fix issues first
2. **Consider Medium Priority** - Standardize if time allows
3. **Evaluate Low Priority** - Nice to have, not urgent
4. **Run Commands** - Execute suggested commands
5. **Verify** - Test after fixes

---

**Get intelligent command suggestions!** 💡

Run `/suggest-command [path]` to get recommendations.

