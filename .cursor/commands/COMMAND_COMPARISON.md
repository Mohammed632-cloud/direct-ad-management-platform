# 🔀 Command Comparison Guide

## Overview

Compare similar commands to understand when to use which one.

---

## 🧹 Cleanup Commands

### `/cleanup-unused-code` vs `/refactor-cleanup`

| Aspect | `/cleanup-unused-code` | `/refactor-cleanup` |
|--------|------------------------|---------------------|
| **Purpose** | Remove unused code | Comprehensive refactoring |
| **Scope** | Single cleanup task | Multiple refactoring tasks |
| **Speed** | Fast (30s-2min) | Moderate (2-5min) |
| **When to Use** | Daily cleanup, before commits | Major refactoring, code quality improvements |
| **What It Does** | Removes unused imports, commented code, unused variables | Cleanup + code structure improvements + more |
| **Best For** | Quick cleanup | Comprehensive improvements |

**Recommendation:**
- **Daily/regular cleanup** → `/cleanup-unused-code`
- **Major refactoring** → `/refactor-cleanup`

---

### `/cleanup-unused-code` vs `/fix-import-paths`

| Aspect | `/cleanup-unused-code` | `/fix-import-paths` |
|--------|------------------------|---------------------|
| **Purpose** | Remove unused code | Fix and standardize imports |
| **Focus** | Unused code removal | Import path fixes |
| **Speed** | Fast (30s-2min) | Fast (30s-1min) |
| **When to Use** | Remove dead code | Fix broken imports, standardize order |
| **Overlap** | Removes unused imports | Also removes unused imports |
| **Best For** | General cleanup | Import-specific issues |

**Recommendation:**
- **General cleanup** → `/cleanup-unused-code`
- **Import issues** → `/fix-import-paths`
- **Both needed** → Run both (or use `/daily-cleanup` workflow)

---

## 🎨 UI Component Commands

### `/fix-filter-bar` vs `/add-filter-all-option`

| Aspect | `/fix-filter-bar` | `/add-filter-all-option` |
|--------|-------------------|--------------------------|
| **Purpose** | Standardize filter bar | Add "All" option to filters |
| **Scope** | Complete filter bar | Single feature (All option) |
| **Speed** | Moderate (1-3min) | Fast (30s-1min) |
| **When to Use** | Filter bar inconsistencies | Missing "All" option |
| **What It Does** | Layout, spacing, functionality | Adds "All" option only |
| **Best For** | Complete standardization | Quick enhancement |

**Recommendation:**
- **Complete fix** → `/fix-filter-bar` (includes "All" option)
- **Just add "All"** → `/add-filter-all-option`

---

### `/fix-data-table` vs `/fix-table-columns`

| Aspect | `/fix-data-table` | `/fix-table-columns` |
|--------|------------------|----------------------|
| **Purpose** | Standardize entire table | Fix column definitions |
| **Scope** | Complete table | Columns only |
| **Speed** | Moderate (2-4min) | Fast (30s-2min) |
| **When to Use** | Table inconsistencies | Column-specific issues |
| **What It Does** | Table + columns + spacing + badges | Column properties only |
| **Best For** | Complete table fix | Column-specific fixes |

**Recommendation:**
- **Complete table fix** → `/fix-data-table`
- **Just columns** → `/fix-table-columns`

---

## 🧪 Testing Commands

### `/test-page-quick` vs `/test-pages`

| Aspect | `/test-page-quick` | `/test-pages` |
|--------|-------------------|---------------|
| **Purpose** | Quick smoke test | Full application test |
| **Scope** | Critical pages only | All pages |
| **Speed** | Fast (2min) | Slow (5-10min) |
| **When to Use** | Daily checks, quick validation | Pre-deployment, weekly checks |
| **Pages Tested** | 6 critical pages | All pages in app |
| **Best For** | Quick validation | Comprehensive testing |

**Recommendation:**
- **Daily/quick check** → `/test-page-quick`
- **Pre-deployment** → `/test-pages`

---

### `/test-page-quick` vs `/test-feature-pages`

| Aspect | `/test-page-quick` | `/test-feature-pages` |
|--------|-------------------|----------------------|
| **Purpose** | Quick smoke test | Feature-specific test |
| **Scope** | Critical pages (all features) | All pages in one feature |
| **Speed** | Fast (2min) | Moderate (2-3min per feature) |
| **When to Use** | Daily checks | After feature work |
| **Pages Tested** | 6 critical pages | All feature pages |
| **Best For** | General validation | Feature-specific validation |

**Recommendation:**
- **General check** → `/test-page-quick`
- **After feature work** → `/test-feature-pages`

---

### `/debug-failing-page` vs `/fix-page-bugs`

| Aspect | `/debug-failing-page` | `/fix-page-bugs` |
|--------|----------------------|------------------|
| **Purpose** | Deep debugging analysis | Automatic bug fixing |
| **Scope** | Analysis only | Analysis + fixes |
| **Speed** | Moderate (5min) | Moderate (1-5min per page) |
| **When to Use** | Need detailed analysis | Want automatic fixes |
| **What It Does** | Analyzes and reports | Analyzes and fixes |
| **Best For** | Understanding issues | Quick fixes |

**Recommendation:**
- **Need analysis** → `/debug-failing-page`
- **Want auto-fix** → `/fix-page-bugs`

---

## 🔄 Workflow Commands

### `/standardize-page` vs `/pre-commit-checklist`

| Aspect | `/standardize-page` | `/pre-commit-checklist` |
|--------|-------------------|------------------------|
| **Purpose** | Complete page standardization | Pre-commit quality checks |
| **Scope** | Page-specific | Change-specific |
| **Speed** | Moderate (5-10min) | Fast (3-5min) |
| **When to Use** | New/legacy pages | Before every commit |
| **Commands** | 8 commands (page-focused) | 6 commands (quality-focused) |
| **Best For** | Page standardization | Code quality |

**Recommendation:**
- **Standardize page** → `/standardize-page`
- **Before commit** → `/pre-commit-checklist`

---

### `/daily-cleanup` vs `/pre-commit-checklist`

| Aspect | `/daily-cleanup` | `/pre-commit-checklist` |
|--------|-----------------|------------------------|
| **Purpose** | Quick daily cleanup | Pre-commit quality checks |
| **Scope** | Basic cleanup | Comprehensive checks |
| **Speed** | Fast (2-3min) | Fast (3-5min) |
| **When to Use** | Daily routine | Before commits |
| **Commands** | 3 commands | 6 commands |
| **Best For** | Regular maintenance | PR readiness |

**Recommendation:**
- **Daily routine** → `/daily-cleanup`
- **Before commit** → `/pre-commit-checklist`

---

## 🎨 Design System Commands

### `/fix-spacing-layout` vs `/design-token-check`

| Aspect | `/fix-spacing-layout` | `/design-token-check` |
|--------|----------------------|----------------------|
| **Purpose** | Fix spacing issues | Audit design tokens |
| **Scope** | Spacing only | All design tokens |
| **Speed** | Fast (30s-2min) | Moderate (2-4min) |
| **When to Use** | Spacing issues | Design compliance audit |
| **What It Does** | Fixes spacing | Audits + can auto-fix |
| **Best For** | Spacing fixes | Comprehensive audit |

**Recommendation:**
- **Fix spacing** → `/fix-spacing-layout`
- **Full audit** → `/design-token-check`

---

## 🔍 Discovery Commands

### `/find-command` vs `/suggest-command`

| Aspect | `/find-command` | `/suggest-command` |
|--------|-----------------|-------------------|
| **Purpose** | Search for commands | Get context-aware suggestions |
| **Method** | Keyword search | File/context analysis |
| **When to Use** | Know what you need | Unsure what to use |
| **Input** | Keyword | File path or current file |
| **Output** | Matching commands | Suggested commands for context |
| **Best For** | Finding known commands | Discovering commands |

**Recommendation:**
- **Know what you need** → `/find-command`
- **Need suggestions** → `/suggest-command`

---

## 📊 Quick Decision Guide

### "I need to clean up code"
- **Quick cleanup** → `/cleanup-unused-code`
- **Major refactoring** → `/refactor-cleanup`
- **Daily routine** → `/daily-cleanup`

### "I need to fix imports"
- **Just imports** → `/fix-import-paths`
- **General cleanup** → `/cleanup-unused-code` (also fixes imports)

### "I need to test"
- **Quick check** → `/test-page-quick`
- **One feature** → `/test-feature-pages`
- **Everything** → `/test-pages`

### "I need to standardize"
- **Complete page** → `/standardize-page`
- **Before commit** → `/pre-commit-checklist`
- **Daily maintenance** → `/daily-cleanup`

### "I need to find a command"
- **Search by keyword** → `/find-command`
- **Get suggestions** → `/suggest-command`

---

## 🔗 Related

- **Command Library:** `.cursor/commands/COMMAND_LIBRARY.md`
- **Quick Start:** `.cursor/commands/QUICK_START_GUIDES.md`
- **Workflows:** `.cursor/commands/COMMAND_WORKFLOWS.md`

---

**Use this guide to choose the right command!** 🔀

