# 🚀 Quick Start Guides - Common Scenarios

## Overview

Quick start guides for common development scenarios to help you get started quickly.

---

## 📋 Scenario-Based Guides

### 1. First Day on Project
**Goal:** Get familiar with the codebase and commands

**Steps:**
1. `/test-page-quick` - Verify everything works
2. `/pre-flight-check` - Check environment setup
3. `/find-command test` - Discover testing commands
4. Browse `.cursor/commands/COMMAND_LIBRARY.md` - Learn available commands

**Time:** ~5 minutes

---

### 2. Before Creating PR
**Goal:** Ensure code quality before submitting PR

**Steps:**
1. `/cleanup-unused-code [your-changes-path]`
2. `/fix-import-paths [your-changes-path]`
3. `/fix-spacing-layout [your-changes-path]`
4. `/design-token-check [module]`
5. `/test-page-quick` - Quick validation
6. `/pr-ready` - Final check

**Time:** ~5-10 minutes

**Aliases:**
```bash
/clean [path]
/imports [path]
/spacing [path]
/test
/pr
```

---

### 3. Fixing a Broken Page
**Goal:** Debug and fix a page that won't load

**Steps:**
1. `/debug-failing-page` - Deep analysis
2. `/fix-page-bugs [page-path]` - Auto-fix common issues
3. `/fix-import-paths [page-path]` - Fix imports
4. `/test-page-quick` - Verify fix

**Time:** ~5-10 minutes

**Or use workflow:**
```bash
/fix-broken-page [page-url]
```

---

### 4. Standardizing a New Page
**Goal:** Ensure new page follows all standards

**Steps:**
1. Create page structure
2. `/standardize-page [page-path]` - Complete standardization
3. Review changes
4. `/test-page-quick` - Verify

**Time:** ~5-10 minutes

**Or step-by-step:**
```bash
/filter [path]      # Filter bar
/views [path]       # View modes
/table [path]       # Data table
/form [path]        # Form fields (if needed)
```

---

### 5. Daily Development Routine
**Goal:** Start day with clean, working codebase

**Steps:**
1. `/test-page-quick` - Verify nothing broke
2. `/daily-cleanup [your-work-path]` - Clean up yesterday's work
3. Start new work

**Time:** ~2-3 minutes

**Aliases:**
```bash
/test
/daily-cleanup [path]
```

---

### 6. Adding a New Feature
**Goal:** Set up new feature with proper structure

**Steps:**
1. `/new-feature-setup [feature-name]` - Initialize
2. Develop feature
3. `/standardize-page [feature-pages]` - Standardize pages
4. `/test-feature-pages [feature-name]` - Test feature

**Time:** ~5 minutes setup + development time

---

### 7. Refactoring Existing Code
**Goal:** Refactor code while maintaining quality

**Steps:**
1. `/gap-analysis [module]` - Understand current state
2. `/find-duplicate-code [path]` - Find duplicates
3. Refactor code
4. `/refactor-cleanup [path]` - Comprehensive cleanup
5. `/test-feature-pages [module]` - Verify nothing broke

**Time:** ~10-15 minutes analysis + refactoring time

---

### 8. Fixing UI Inconsistencies
**Goal:** Standardize UI components

**Steps:**
1. `/ui-component-standardization [page-path]` - Fix all components
2. Review changes
3. `/test-page-quick` - Verify

**Time:** ~3-5 minutes

**Or individual:**
```bash
/filter [path]   # Filter bars
/table [path]    # Tables
/form [path]     # Forms
/badges [path]   # Status badges
```

---

### 9. Module Audit
**Goal:** Comprehensive module review

**Steps:**
1. `/module-audit [module-name]` - Complete audit
2. Review findings
3. Fix issues
4. `/test-feature-pages [module-name]` - Verify

**Time:** ~15-20 minutes

---

### 10. Emergency Bug Fix
**Goal:** Quickly fix critical bug

**Steps:**
1. `/debug-failing-page` - Identify issue
2. `/fix-page-bugs [path]` - Auto-fix
3. Manual fixes if needed
4. `/test-page-quick` - Verify fix

**Time:** ~5-10 minutes

---

## 🎯 Command Selection Guide

### "I need to..."
- **Clean up code** → `/clean` or `/cleanup-unused-code`
- **Fix imports** → `/imports` or `/fix-import-paths`
- **Fix spacing** → `/spacing` or `/fix-spacing-layout`
- **Test quickly** → `/test` or `/test-page-quick`
- **Standardize page** → `/standardize-page`
- **Fix broken page** → `/fix-broken-page`
- **Before PR** → `/pre-commit-checklist`

---

## 📊 Time Estimates

| Scenario | Time | Commands |
|----------|------|----------|
| First Day | 5 min | 3-4 commands |
| Before PR | 5-10 min | 6 commands |
| Fix Broken Page | 5-10 min | 4-5 commands |
| Standardize Page | 5-10 min | 8 commands |
| Daily Routine | 2-3 min | 2-3 commands |
| New Feature | 5 min + dev | 4 commands |
| Refactoring | 10-15 min + dev | 5 commands |
| UI Fixes | 3-5 min | 5 commands |
| Module Audit | 15-20 min | 5 commands |
| Bug Fix | 5-10 min | 3-4 commands |

---

## 💡 Pro Tips

### Tip 1: Use Aliases
Save time with short aliases:
```bash
/clean [path]    # Instead of /cleanup-unused-code
/test            # Instead of /test-page-quick
/pr              # Instead of /pr-ready
```

### Tip 2: Use Workflows
For repetitive tasks, use workflows:
```bash
/standardize-page [path]      # 8 commands in one
/pre-commit-checklist [path] # 6 commands in one
/daily-cleanup [path]        # 3 commands in one
```

### Tip 3: Start Small
Begin with quick commands:
```bash
/test            # Quick validation
/clean [path]    # Quick cleanup
```

### Tip 4: Verify Always
Always test after fixes:
```bash
/test            # Quick check
/test-all        # Full test (if needed)
```

---

## 🔗 Related

- **Command Library:** `.cursor/commands/COMMAND_LIBRARY.md`
- **Command Aliases:** `.cursor/commands/COMMAND_ALIASES.md`
- **Command Workflows:** `.cursor/commands/COMMAND_WORKFLOWS.md`
- **Improvements:** `.cursor/commands/COMMAND_LIBRARY_IMPROVEMENTS.md`

---

**Start with the scenario that matches your current task!** 🚀

