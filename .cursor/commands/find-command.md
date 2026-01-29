---
name: find-command
description: Search commands by keyword, category, or purpose to discover the right command
---

# 🔍 Find Command - Command Discovery

Search for commands by keyword, category, or purpose to find the right command for your task.

---

## 🎯 Usage

```
/find-command [keyword]
/find-command [category]
/find-command [purpose]
```

**Examples:**
```
/find-command filter
/find-command test
/find-command cleanup
/find-command spacing
/find-command UI
```

---

## 🔍 Search Methods

### 1. By Keyword
Search for commands containing a keyword:
```
/find-command filter    # Finds: fix-filter-bar, add-filter-all-option
/find-command test      # Finds: test-page-quick, test-pages, test-feature-pages
/find-command cleanup   # Finds: cleanup-unused-code, refactor-cleanup
```

### 2. By Category
Search by functional category:
```
/find-command UI        # UI Component Fixes
/find-command test      # Testing & Debugging
/find-command cleanup   # Code Quality & Cleanup
/find-command design    # Design System
```

### 3. By Purpose
Search by what you want to do:
```
/find-command "fix imports"     # Finds: fix-import-paths
/find-command "remove dead code" # Finds: cleanup-unused-code
/find-command "standardize page"  # Finds: standardize-page
```

---

## 📋 Command Categories

### Code Quality & Cleanup
- `cleanup`, `clean`, `unused`, `dead code`
- `import`, `imports`, `paths`
- `spacing`, `layout`, `design tokens`
- `refactor`, `refactoring`

### UI Component Fixes
- `filter`, `filter bar`
- `table`, `data table`
- `form`, `form fields`
- `badge`, `status badges`
- `view`, `view modes`

### Testing & Debugging
- `test`, `testing`
- `debug`, `debugging`
- `page`, `pages`
- `workflow`

### Architecture & Analysis
- `gap`, `analysis`
- `audit`, `architecture`
- `duplicate`, `duplication`
- `component`

### Design System
- `design token`, `tokens`
- `chart`, `charts`
- `badge`, `badges`
- `metric`, `cards`

### Development Workflow
- `pre-commit`, `pr`, `commit`
- `pre-flight`, `check`
- `error`, `handling`
- `api`, `integration`

### Analytics & Reporting
- `report`, `analytics`
- `contributor`, `usage`
- `monthly`, `quick`

### Documentation
- `doc`, `documentation`
- `generate`, `generator`

---

## 🎯 Common Searches

### "I need to fix..."
- **"fix imports"** → `/fix-import-paths`
- **"fix spacing"** → `/fix-spacing-layout`
- **"fix filter bar"** → `/fix-filter-bar`
- **"fix table"** → `/fix-data-table`
- **"fix form"** → `/fix-form-fields`

### "I need to test..."
- **"test page"** → `/test-page-quick` (quick) or `/test-pages` (full)
- **"test feature"** → `/test-feature-pages`
- **"debug page"** → `/debug-failing-page`
- **"test workflow"** → `/test-workflow`

### "I need to clean..."
- **"cleanup code"** → `/cleanup-unused-code`
- **"remove dead code"** → `/cleanup-unused-code`
- **"remove unused"** → `/cleanup-unused-code`

### "I need to standardize..."
- **"standardize page"** → `/standardize-page`
- **"standardize filter"** → `/fix-filter-bar`
- **"standardize table"** → `/fix-data-table`
- **"standardize badges"** → `/standardize-status-badges`

### "I need to add..."
- **"add views"** → `/implement-view-modes`
- **"add filter all"** → `/add-filter-all-option`
- **"add error handling"** → `/add-error-handling`

---

## 📊 Search Results Format

When you search, you'll get:

1. **Matching Commands** - Commands that match your search
2. **Category** - Which category the command belongs to
3. **Purpose** - What the command does
4. **Usage** - How to use it
5. **Related Commands** - Similar commands you might need

---

## 💡 Pro Tips

### Tip 1: Use Specific Keywords
More specific = better results:
```
/find-command "filter bar"    # Better than "filter"
/find-command "dead code"     # Better than "code"
```

### Tip 2: Try Different Terms
If first search doesn't help, try synonyms:
```
/find-command cleanup
/find-command clean
/find-command unused
```

### Tip 3: Browse Categories
If unsure, browse by category:
```
/find-command UI
/find-command test
/find-command cleanup
```

### Tip 4: Check Related Commands
Look at related commands in results for alternatives.

---

## 🔗 Related Commands

### Command Discovery
- Browse `.cursor/commands/COMMAND_LIBRARY.md` - Complete library
- Check `.cursor/commands/ALL_COMMANDS_CHEATSHEET.md` - Quick reference
- See `.cursor/commands/QUICK_START_GUIDES.md` - Scenario guides

### Command Help
- Each command has detailed documentation
- Check command's `.md` file for full details

---

## 📚 Examples

### Example 1: Finding Filter Commands
```
/find-command filter

Results:
- /fix-filter-bar - Standardize filter bar
- /add-filter-all-option - Add "All" option
- /fix-filter-bar-module - Module-level filter fixes
```

### Example 2: Finding Test Commands
```
/find-command test

Results:
- /test-page-quick - Quick smoke test
- /test-pages - Full application test
- /test-feature-pages - Feature-specific test
- /test-workflow - User workflow test
```

### Example 3: Finding Cleanup Commands
```
/find-command cleanup

Results:
- /cleanup-unused-code - Remove unused code
- /refactor-cleanup - Comprehensive refactoring
- /daily-cleanup - Quick daily cleanup
```

---

## 🎯 Quick Reference

### Most Common Searches
- **"fix"** → Fix commands
- **"test"** → Test commands
- **"clean"** → Cleanup commands
- **"standardize"** → Standardization commands
- **"add"** → Add/implement commands

### By Task
- **"Before PR"** → `/pre-commit-checklist`
- **"Standardize page"** → `/standardize-page`
- **"Daily cleanup"** → `/daily-cleanup`
- **"Fix broken page"** → `/fix-broken-page`

---

**Find the right command quickly!** 🔍

Run `/find-command [keyword]` to search.

