# 📚 Slash Commands Library - Complete Reference

**Last Updated:** 2024  
**Total Commands:** 70+  
**Organized by:** Functionality

---

## 📋 Table of Contents

1. [Code Quality & Cleanup](#code-quality--cleanup)
2. [UI Component Fixes](#ui-component-fixes)
3. [Testing & Debugging](#testing--debugging)
4. [Architecture & Analysis](#architecture--analysis)
5. [Design System](#design-system)
6. [Development Workflow](#development-workflow)
7. [Analytics & Reporting](#analytics--reporting)
8. [Documentation](#documentation)

---

## 🧹 Code Quality & Cleanup

### `/cleanup-unused-code` ⭐ **NEW**
**Purpose:** Remove unused imports, commented code, unused variables, console.log  
**Usage:** `/cleanup-unused-code [path] [--remove-console-logs]`  
**When to use:** Daily cleanup, before commits, after refactoring  
**Speed:** Fast (30s - 2min)

**Fixes:**
- Unused imports
- Commented-out code blocks
- Unused variables/functions
- Console.log statements (optional)

**Documentation:** `.cursor/commands/cleanup-unused-code.md`

---

### `/fix-import-paths` ⭐ **NEW**
**Purpose:** Fix broken imports, standardize import order, convert relative to absolute  
**Usage:** `/fix-import-paths [path]`  
**When to use:** After moving files, when imports break, code standardization  
**Speed:** Fast (30s - 1min)

**Fixes:**
- Broken import paths
- Relative → absolute imports (`@/` paths)
- Import order (React → External → Internal → Types)
- Unused imports
- Type-only imports

**Documentation:** `.cursor/commands/fix-import-paths.md`

---

### `/fix-spacing-layout` ⭐ **NEW**
**Purpose:** Convert hardcoded spacing to design tokens, fix layout inconsistencies  
**Usage:** `/fix-spacing-layout [path]`  
**When to use:** Design token compliance, layout standardization  
**Speed:** Fast (30s - 2min)

**Fixes:**
- Hardcoded px values → Design tokens
- Inconsistent spacing → Standard spacing scale
- Inline style spacing → Tailwind classes
- Layout alignment issues

**Documentation:** `.cursor/commands/fix-spacing-layout.md`

---

### `/refactor-cleanup` ⭐ **ENHANCED**
**Purpose:** Comprehensive refactoring with better cleanup patterns  
**Usage:** `/refactor-cleanup [path]`  
**When to use:** Major refactoring, code quality improvements  
**Speed:** Moderate (2-5min)

**New capabilities:**
- Better unused code detection
- Integration with import fixes
- More aggressive cleanup
- Uses `/cleanup-unused-code` patterns

**Documentation:** `.cursor/commands/refactor-cleanup.md`

---

### `/remove-dead-code` ⚠️ **DEPRECATED**
**Purpose:** Remove dead code (unused exports, components, functions, hooks)  
**Status:** ⚠️ **DEPRECATED** - Use `/cleanup-unused-code` instead  
**Deprecation Date:** 2024-01-15  
**Removal Date:** 2024-02-15  
**Recommendation:** Use `/cleanup-unused-code` (newer, more comprehensive)

**Migration:**
```bash
# Old (deprecated)
/remove-dead-code <module-name>

# New (recommended)
/cleanup-unused-code <module-name> [--remove-console-logs]
```

**Documentation:** `.cursor/commands/remove-dead-code.md`

---

### `/dead-code-removal` ⚠️ **DEPRECATED**
**Purpose:** Remove dead code (unused exports, components, functions, hooks)  
**Status:** ⚠️ **DEPRECATED** - Use `/cleanup-unused-code` instead  
**Deprecation Date:** 2024-01-15  
**Removal Date:** 2024-02-15  
**Recommendation:** Use `/cleanup-unused-code` (newer, more comprehensive)

**Migration:**
```bash
# Old (deprecated)
/dead-code-removal <module-name>

# New (recommended)
/cleanup-unused-code <module-name> [--remove-console-logs]
```

**Documentation:** `.cursor/commands/dead-code-removal.md`

---

### `/fix-ts-errors`
**Purpose:** Fix TypeScript errors in a file or directory  
**Usage:** `/fix-ts-errors [path]`  
**When to use:** After TypeScript updates, when type errors appear  
**Speed:** Moderate (1-3min)

**Documentation:** `.cursor/commands/fix-ts-errors.md`

---

### `/fix-ts-errors-all`
**Purpose:** Fix all TypeScript errors across the entire codebase  
**Usage:** `/fix-ts-errors-all`  
**When to use:** Major TypeScript updates, comprehensive type fixes  
**Speed:** Slow (5-15min)

**Documentation:** `.cursor/commands/fix-ts-errors-all.md`

---

### `/fix-formatting-issues`
**Purpose:** Master command that runs multiple formatting fixes  
**Usage:** `/fix-formatting-issues [path]`  
**When to use:** Comprehensive page standardization  
**Speed:** Moderate (3-5min)

**Runs:**
- Filter bar fixes
- Data table fixes
- Header fixes
- Can be enhanced to include new commands

**Documentation:** `.cursor/commands/fix-formatting-issues.md`

---

## 🎨 UI Component Fixes

### `/fix-filter-bar` ⭐ **ENHANCED**
**Purpose:** Standardize filter bar layout and functionality  
**Usage:** `/fix-filter-bar [path]`  
**When to use:** Filter bar inconsistencies, missing features  
**Speed:** Moderate (1-3min)

**New capabilities:**
- Auto-fixes spacing issues
- Auto-adds "All" option
- Better view mode detection
- Auto-fixes import paths

**Documentation:** `.cursor/commands/fix-filter-bar.md`

---

### `/fix-filter-bar-module`
**Purpose:** Fix filter bars across an entire module  
**Usage:** `/fix-filter-bar-module [module-path]`  
**When to use:** Module-wide filter bar standardization  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/fix-filter-bar-module.md`

---

### `/add-filter-all-option` ⭐ **NEW**
**Purpose:** Add "All" option to filter dropdowns missing it  
**Usage:** `/add-filter-all-option [path]`  
**When to use:** Filters without "All" option, filter enhancement  
**Speed:** Fast (30s - 1min)

**Fixes:**
- Adds "All" option to filter arrays
- Updates enum/type definitions
- Handles case sensitivity
- Updates default filter values

**Documentation:** `.cursor/commands/add-filter-all-option.md`

---

### `/fix-data-table` ⭐ **ENHANCED**
**Purpose:** Standardize data table implementation  
**Usage:** `/fix-data-table [path]`  
**When to use:** Table inconsistencies, missing features  
**Speed:** Moderate (2-4min)

**New capabilities:**
- Auto-fixes column definitions
- Auto-fixes spacing
- Better status badge standardization
- Auto-cleanup unused code

**Documentation:** `.cursor/commands/fix-data-table.md`

---

### `/fix-data-table-module`
**Purpose:** Fix data tables across an entire module  
**Usage:** `/fix-data-table-module [module-path]`  
**When to use:** Module-wide table standardization  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/fix-data-table-module.md`

---

### `/fix-table-columns` ⭐ **NEW**
**Purpose:** Standardize table column definitions  
**Usage:** `/fix-table-columns [path]`  
**When to use:** Column inconsistencies, missing properties  
**Speed:** Fast (30s - 2min)

**Fixes:**
- Missing column properties
- Column widths
- Sortable/resizable flags
- Column alignment

**Documentation:** `.cursor/commands/fix-table-columns.md`

---

### `/implement-view-modes` ⭐ **NEW**
**Purpose:** Add missing table/card views to pages  
**Usage:** `/implement-view-modes [path]`  
**When to use:** Pages with only one view, missing view implementations  
**Speed:** Moderate (2-4min)

**Fixes:**
- Adds missing table view
- Adds missing card view
- Adds view state management
- Adds view toggle to filter bar

**Documentation:** `.cursor/commands/implement-view-modes.md`

---

### `/fix-form-fields` ⭐ **NEW**
**Purpose:** Standardize form fields with Label component, proper spacing  
**Usage:** `/fix-form-fields [path]`  
**When to use:** Form inconsistencies, design token compliance  
**Speed:** Fast (30s - 2min)

**Fixes:**
- Replaces plain labels with Label component
- Standardizes placeholder text
- Adds missing validation
- Fixes field spacing
- Ensures design token usage

**Documentation:** `.cursor/commands/fix-form-fields.md`

---

### `/standardize-status-badges` ⭐ **NEW**
**Purpose:** Standardize status badge colors and labels  
**Usage:** `/standardize-status-badges [path]`  
**When to use:** Inconsistent status colors, design token compliance  
**Speed:** Fast (30s - 2min)

**Fixes:**
- Inconsistent status colors
- Status color mappings
- Status labels
- Design token usage

**Documentation:** `.cursor/commands/standardize-status-badges.md`

---

### `/fix-header`
**Purpose:** Standardize page headers  
**Usage:** `/fix-header [path]`  
**When to use:** Header inconsistencies  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/fix-header.md`

---

### `/fix-header-module`
**Purpose:** Fix headers across an entire module  
**Usage:** `/fix-header-module [module-path]`  
**When to use:** Module-wide header standardization  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/fix-header-module.md`

---

### `/fix-metric-cards`
**Purpose:** Standardize metric card components  
**Usage:** `/fix-metric-cards [path]`  
**When to use:** Metric card inconsistencies  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/fix-metric-cards.md`

---

### `/add-column-picker-to-pages`
**Purpose:** Add column picker functionality to data tables  
**Usage:** `/add-column-picker-to-pages [path]`  
**When to use:** Tables missing column picker  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/add-column-picker-to-pages.md`

---

## 🧪 Testing & Debugging

### `/test-page-quick` 🚀
**Purpose:** Quick smoke test of critical pages  
**Usage:** `/test-page-quick`  
**When to use:** Daily checks, quick validation  
**Speed:** Fast (2min)

**Tests:**
- Dashboard
- Products
- Chargebrite Customers
- Chargebrite Subscriptions
- Classified Ads
- Events

**Documentation:** `.cursor/commands/SLASH_COMMANDS_GUIDE.md`

---

### `/test-feature-pages`
**Purpose:** Test pages for a specific feature  
**Usage:** `/test-feature-pages`  
**When to use:** After feature work, focused testing  
**Speed:** Moderate (2-3min per feature)

**Documentation:** `.cursor/commands/SLASH_COMMANDS_GUIDE.md`

---

### `/test-pages`
**Purpose:** Comprehensive full application test  
**Usage:** `/test-pages`  
**When to use:** Pre-deployment, weekly health checks  
**Speed:** Slow (5-10min)

**Documentation:** `.cursor/commands/test-all-pages.md`

---

### `/debug-failing-page`
**Purpose:** Deep dive debugging for a specific failing page  
**Usage:** `/debug-failing-page`  
**When to use:** Page won't load, need detailed analysis  
**Speed:** Moderate (5min)

**Documentation:** `.cursor/commands/SLASH_COMMANDS_GUIDE.md`

---

### `/fix-page-bugs`
**Purpose:** Automatically detect, analyze, and fix page loading errors  
**Usage:** `/fix-page-bugs [path]`  
**When to use:** Page won't load, console errors  
**Speed:** Moderate (1-5min per page)

**Documentation:** `.cursor/commands/fix-page-bugs.md`

---

### `/test-workflow`
**Purpose:** Test a complete user workflow end-to-end  
**Usage:** `/test-workflow`  
**When to use:** User flow validation, integration testing  
**Speed:** Moderate (3-5min per workflow)

**Documentation:** `.cursor/commands/SLASH_COMMANDS_GUIDE.md`

---

### `/test-module`
**Purpose:** Test all routes in a module  
**Usage:** `/test-module [module-name]`  
**When to use:** Module-specific testing  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/test-module.md`

---

### `/test-module-routes`
**Purpose:** Test module routes and navigation  
**Usage:** `/test-module-routes [module-name]`  
**When to use:** Route validation  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/test-module-routes.md`

---

### `/test-module-routes-enhanced`
**Purpose:** Enhanced module route testing with detailed analysis  
**Usage:** `/test-module-routes-enhanced [module-name]`  
**When to use:** Comprehensive route testing  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/test-module-routes-enhanced.md`

---

### `/test-generator`
**Purpose:** Generate test files for components  
**Usage:** `/test-generator [path]`  
**When to use:** Creating new tests  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/test-generator.md`

---

### `/test-unit`
**Purpose:** Run unit tests  
**Usage:** `/test-unit`  
**When to use:** Unit test validation  
**Speed:** Moderate (2-5min)

**Documentation:** `.cursor/commands/test-unit.md`

---

## 🏗️ Architecture & Analysis

### `/gap-analysis`
**Purpose:** Identify gaps between requirements and implementation  
**Usage:** `/gap-analysis [module-name]`  
**When to use:** Feature planning, requirement validation  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/gap-analysis.md`

---

### `/gap-analysis-module`
**Purpose:** Module-level gap analysis  
**Usage:** `/gap-analysis-module [module-name]`  
**When to use:** Module planning  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/gap-analysis-module.md`

---

### `/audit-architecture`
**Purpose:** Audit codebase architecture  
**Usage:** `/audit-architecture`  
**When to use:** Architecture reviews, refactoring planning  
**Speed:** Slow (5-10min)

**Documentation:** `.cursor/commands/audit-architecture.md`

---

### `/audit-component`
**Purpose:** Audit a specific component  
**Usage:** `/audit-component [component-path]`  
**When to use:** Component reviews  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/audit-component.md`

---

### `/audit-component-duplication`
**Purpose:** Find duplicate components  
**Usage:** `/audit-component-duplication`  
**When to use:** Code deduplication  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/audit-component-duplication.md`

---

### `/find-duplicate-code`
**Purpose:** Find duplicate code patterns  
**Usage:** `/find-duplicate-code [path]`  
**When to use:** Code deduplication  
**Speed:** Moderate (2-5min)

**Documentation:** `.cursor/commands/find-duplicate-code.md`

---

### `/create-feature`
**Purpose:** Create a new feature with proper structure  
**Usage:** `/create-feature [feature-name]`  
**When to use:** Starting new features  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/create-feature.md`

---

### `/relocate-component` ⭐ **NEW**
**Purpose:** Move component and update all import paths  
**Usage:** `/relocate-component [source] [destination]`  
**When to use:** Component reorganization  
**Speed:** Fast (30s - 1min)

**Fixes:**
- Moves component file
- Updates all import paths
- Updates index exports
- Verifies no broken references

**Documentation:** `.cursor/commands/relocate-component.md`

---

### `/fix-navigation-routes` ⭐ **NEW**
**Purpose:** Fix broken route paths and navigation  
**Usage:** `/fix-navigation-routes [path]`  
**When to use:** Broken routes, navigation issues  
**Speed:** Moderate (1-3min)

**Fixes:**
- Broken route paths
- Route definition updates
- Navigation logic
- Route naming

**Documentation:** `.cursor/commands/fix-navigation-routes.md`

---

### `/validate-module-schema`
**Purpose:** Validate module schema and structure  
**Usage:** `/validate-module-schema [module-name]`  
**When to use:** Module validation  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/validate-module-schema.md`

---

## 🎨 Design System

### `/design-token-check` ⭐ **ENHANCED**
**Purpose:** Audit design token usage and compliance  
**Usage:** `/design-token-check [module]`  
**When to use:** Design token compliance, before PRs  
**Speed:** Moderate (2-4min)

**New capabilities:**
- Auto-fixes spacing violations
- Auto-fixes color violations
- Auto-fixes typography violations
- Integration with `/fix-spacing-layout`

**Documentation:** `.cursor/commands/design-token-check.md`

---

### `/audit-charts`
**Purpose:** Audit chart components for design compliance  
**Usage:** `/audit-charts [path]`  
**When to use:** Chart standardization  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/audit-charts.md`

---

### `/chart-audit-implementation`
**Purpose:** Implement chart design standards  
**Usage:** `/chart-audit-implementation [path]`  
**When to use:** Chart standardization  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/chart-audit-implementation.md`

---

### `/audit-badge-colors`
**Purpose:** Audit status badge colors  
**Usage:** `/audit-badge-colors [path]`  
**When to use:** Badge standardization  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/audit-badge-colors.md`

---

### `/metric-card-audit`
**Purpose:** Audit metric card components  
**Usage:** `/metric-card-audit [path]`  
**When to use:** Metric card standardization  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/metric-card-audit.md`

---

### `/dropdown-audit`
**Purpose:** Audit dropdown components  
**Usage:** `/dropdown-audit [path]`  
**When to use:** Dropdown standardization  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/dropdown-audit.md`

---

## 🔄 Development Workflow

### `/standardize-page` ⭐ **NEW WORKFLOW**
**Purpose:** Complete page standardization workflow - runs all common fixes  
**Usage:** `/standardize-page [path]`  
**When to use:** New pages, legacy pages, before refactoring  
**Speed:** Moderate (5-10min)

**Workflow includes:**
- Import fixes
- Code cleanup
- Spacing fixes
- Filter bar standardization
- View modes implementation
- Data table standardization
- Form field standardization
- Quick test verification

**Documentation:** `.cursor/commands/standardize-page.md`

---

### `/pre-commit-checklist` ⭐ **NEW WORKFLOW**
**Purpose:** Pre-commit quality check workflow - runs all quality checks  
**Usage:** `/pre-commit-checklist [path]`  
**When to use:** Before every commit, before PR  
**Speed:** Fast (3-5min)

**Workflow includes:**
- Code cleanup
- Import fixes
- Spacing fixes
- Design token check
- Quick test
- PR readiness check

**Documentation:** `.cursor/commands/pre-commit-checklist.md`

---

### `/daily-cleanup` ⭐ **NEW WORKFLOW**
**Purpose:** Quick daily cleanup routine  
**Usage:** `/daily-cleanup [path]`  
**When to use:** Start/end of day, quick maintenance  
**Speed:** Fast (2-3min)

**Workflow includes:**
- Code cleanup
- Import fixes
- Quick test

**Documentation:** `.cursor/commands/daily-cleanup.md`

---

### `/pre-flight-check`
**Purpose:** Pre-flight checks before starting work  
**Usage:** `/pre-flight-check`  
**When to use:** Start of day, before major work  
**Speed:** Fast (1-2min)

**Documentation:** `.cursor/commands/pre-flight-check.md`

---

### `/pr-ready`
**Purpose:** Check if code is ready for PR  
**Usage:** `/pr-ready`  
**When to use:** Before creating PR  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/pr-ready.md`

---

### `/fix-multiple-agents`
**Purpose:** Fix issues with multiple AI agents  
**Usage:** `/fix-multiple-agents`  
**When to use:** Agent conflicts  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/fix-multiple-agents.md`

---

### `/debug-assistant`
**Purpose:** Debugging assistant for complex issues  
**Usage:** `/debug-assistant`  
**When to use:** Complex debugging  
**Speed:** Variable

**Documentation:** `.cursor/commands/debug-assistant.md`

---

### `/component-review`
**Purpose:** Review component implementation  
**Usage:** `/component-review [component-path]`  
**When to use:** Component reviews  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/component-review.md`

---

### `/add-error-handling` ⭐ **NEW**
**Purpose:** Add error handling to async operations  
**Usage:** `/add-error-handling [path]`  
**When to use:** Missing error handling, API calls  
**Speed:** Moderate (1-3min)

**Fixes:**
- Adds try-catch blocks
- Adds error state management
- Adds error UI components
- Adds validation errors

**Documentation:** `.cursor/commands/add-error-handling.md`

---

### `/api-integration`
**Purpose:** Integrate API endpoints  
**Usage:** `/api-integration [endpoint]`  
**When to use:** API integration work  
**Speed:** Moderate (2-5min)

**Documentation:** `.cursor/commands/api-integration.md`

---

### `/fix-module-page-bugs`
**Purpose:** Fix bugs across module pages  
**Usage:** `/fix-module-page-bugs [module-name]`  
**When to use:** Module-wide bug fixes  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/fix-module-page-bugs.md`

---

### `/make-page-full-width`
**Purpose:** Make a page full width  
**Usage:** `/make-page-full-width [path]`  
**When to use:** Layout adjustments  
**Speed:** Fast (30s)

**Documentation:** `.cursor/commands/make-full-width.mdc`

---

## 📊 Analytics & Reporting

### `/contributor-report`
**Purpose:** Comprehensive contributor analytics report  
**Usage:** `/contributor-report`  
**When to use:** Monthly/quarterly reviews  
**Speed:** Slow (5-10min)

**Documentation:** `.cursor/commands/contributor-analytics.md`

---

### `/contributor-report-quick`
**Purpose:** Quick contributor analytics overview  
**Usage:** `/contributor-report-quick`  
**When to use:** Daily/weekly overview  
**Speed:** Fast (1-2min)

**Documentation:** `.cursor/commands/contributor-analytics.md`

---

### `/contributor-report-monthly`
**Purpose:** Monthly contributor report  
**Usage:** `/contributor-report-monthly`  
**When to use:** Monthly reviews  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/contributor-analytics.md`

---

## 📝 Documentation

### `/doc-generator`
**Purpose:** Generate documentation for code  
**Usage:** `/doc-generator [path]`  
**When to use:** Documentation needs  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/doc-generator.md`

---

### `/summarize`
**Purpose:** Summarize day's work  
**Usage:** `/summarize`  
**When to use:** End of day  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/summarize.md`

---

## 🔒 Security & Performance

### `/security-audit`
**Purpose:** Security audit of code  
**Usage:** `/security-audit [path]`  
**When to use:** Security reviews  
**Speed:** Moderate (3-5min)

**Documentation:** `.cursor/commands/security-audit.md`

---

### `/performance-check`
**Purpose:** Performance check and optimization  
**Usage:** `/performance-check [path]`  
**When to use:** Performance issues  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/performance-check.md`

---

### `/accessibility-audit`
**Purpose:** Accessibility audit  
**Usage:** `/accessibility-audit [path]`  
**When to use:** Accessibility compliance  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/accessibility-audit.md`

---

## 🔍 Utility Commands

### `/find-command` ⭐ **NEW**
**Purpose:** Search commands by keyword, category, or purpose  
**Usage:** `/find-command [keyword]`  
**When to use:** Need to find a command, discover commands  
**Speed:** Fast (30s)

**Searches by:**
- Keyword (e.g., "filter", "test", "cleanup")
- Category (e.g., "UI", "testing", "cleanup")
- Purpose (e.g., "fix imports", "remove dead code")

**Documentation:** `.cursor/commands/find-command.md`

---

### `/suggest-command` ⭐ **NEW**
**Purpose:** Get context-aware command suggestions based on current file  
**Usage:** `/suggest-command [file-path]`  
**When to use:** Unsure which command to use, need recommendations  
**Speed:** Fast (30s - 1min)

**Analyzes:**
- File content and patterns
- Common issues detected
- Context and structure

**Suggests:**
- Commands to fix issues
- Commands to standardize
- Related commands

**Documentation:** `.cursor/commands/suggest-command.md`

---

### `/command-usage-report` ⭐ **NEW**
**Purpose:** Generate comprehensive usage report for all slash commands  
**Usage:** `/command-usage-report`  
**When to use:** Weekly/monthly analysis, identify popular commands  
**Speed:** Fast (30s - 1min)

**Generates:**
- Top 10 most used commands
- Unused commands (candidates for removal)
- Usage trends and patterns
- File associations
- Recommendations

**Output:** `.cursor/commands/usage-report.md`

**Documentation:** `.cursor/commands/command-usage-report.md`

---

### `/check-cursor-memory`
**Purpose:** Check Cursor memory/context  
**Usage:** `/check-cursor-memory`  
**When to use:** Context issues  
**Speed:** Fast (30s)

**Documentation:** `.cursor/commands/check-cursor-memory.md`

---

### `/breaking-changes`
**Purpose:** Identify breaking changes  
**Usage:** `/breaking-changes`  
**When to use:** Major updates  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/breaking-changes.md`

---

### `/audit-module-routes-menu`
**Purpose:** Audit module routes and menu  
**Usage:** `/audit-module-routes-menu [module-name]`  
**When to use:** Route/menu validation  
**Speed:** Moderate (2-4min)

**Documentation:** `.cursor/commands/audit-module-routes-menu.md`

---

### `/find-tables-without-column-picker`
**Purpose:** Find tables missing column picker  
**Usage:** `/find-tables-without-column-picker`  
**When to use:** Feature audit  
**Speed:** Fast (30s - 1min)

**Documentation:** `.cursor/commands/find-tables-without-column-picker.md`

---

## ⚠️ Deprecated Commands

### Deprecated Commands

1. **`/dead-code-removal`** ⚠️ **DEPRECATED** → Use `/cleanup-unused-code`
   - **Status:** Deprecated as of 2024-01-15
   - **Removal Date:** 2024-02-15
   - **Replacement:** `/cleanup-unused-code` (newer, more comprehensive)

2. **`/remove-dead-code`** ⚠️ **DEPRECATED** → Use `/cleanup-unused-code`
   - **Status:** Deprecated as of 2024-01-15
   - **Removal Date:** 2024-02-15
   - **Replacement:** `/cleanup-unused-code` (newer, more comprehensive)

**Migration Guide:**
```bash
# Old (deprecated)
/dead-code-removal <module-name>
/remove-dead-code <module-name>

# New (recommended)
/cleanup-unused-code <module-name> [--remove-console-logs]
```

**See:** `.cursor/commands/DUPLICATE_COMMANDS_ANALYSIS.md` for full analysis

---

## 📈 Command Usage Tracking

**Current Status:** Not implemented (see `USAGE_TRACKING.md` for implementation guide)

**Proposed Solution:**
- Log command usage to `.cursor/commands/usage-log.json`
- Track: command name, timestamp, file path, success/failure
- Generate usage reports with `/command-usage-report`

**See:** `.cursor/commands/USAGE_TRACKING.md` for full implementation guide

---

## 🎯 Quick Reference by Task

### Daily Tasks
- `/test-page-quick` - Quick validation
- `/cleanup-unused-code` - Code cleanup
- `/fix-import-paths` - Fix imports

### Before Commits
- `/pr-ready` - PR readiness check
- `/design-token-check` - Design compliance
- `/test-page-quick` - Quick test

### Code Quality
- `/cleanup-unused-code` - Remove dead code
- `/fix-import-paths` - Fix imports
- `/fix-spacing-layout` - Fix spacing
- `/refactor-cleanup` - Comprehensive cleanup

### UI Standardization
- `/fix-filter-bar` - Filter bars
- `/fix-data-table` - Data tables
- `/fix-form-fields` - Form fields
- `/standardize-status-badges` - Status badges

### Testing
- `/test-page-quick` - Quick test
- `/test-feature-pages` - Feature test
- `/test-pages` - Full test
- `/debug-failing-page` - Debug page

---

## ✅ Best Practices

### ✅ DO

#### Daily Development
- ✅ Run `/test-page-quick` every morning
- ✅ Use `/daily-cleanup` at start/end of day
- ✅ Use `/cleanup-unused-code` before commits
- ✅ Use `/fix-import-paths` after moving files

#### Before Commits
- ✅ Run `/pre-commit-checklist` before every commit
- ✅ Use `/test-page-quick` to verify changes
- ✅ Use `/design-token-check` for design compliance
- ✅ Review changes before committing

#### Code Quality
- ✅ Use `/cleanup-unused-code` regularly
- ✅ Use `/fix-spacing-layout` for design compliance
- ✅ Use `/refactor-cleanup` for major refactoring
- ✅ Chain related commands for efficiency

#### UI Standardization
- ✅ Use `/standardize-page` for new/legacy pages
- ✅ Use `/fix-filter-bar` with `/implement-view-modes`
- ✅ Use `/fix-data-table` with `/fix-table-columns` if needed
- ✅ Verify with `/test-page-quick` after fixes

#### Command Discovery
- ✅ Use `/find-command` to search for commands
- ✅ Use `/suggest-command` when unsure what to use
- ✅ Browse `COMMAND_LIBRARY.md` for complete reference
- ✅ Check `QUICK_START_GUIDES.md` for scenarios

### ❌ DON'T

#### General
- ❌ Skip testing after fixes
- ❌ Use deprecated commands (`/dead-code-removal`, `/remove-dead-code`)
- ❌ Run commands on production without testing
- ❌ Ignore error messages

#### Workflows
- ❌ Skip verification steps in workflows
- ❌ Run workflows without reviewing changes
- ❌ Use workflows as substitute for understanding

#### Code Quality
- ❌ Commit without running `/pre-commit-checklist`
- ❌ Ignore design token violations
- ❌ Leave unused code in commits
- ❌ Skip import standardization

---

## 📚 Related Documentation

### Core Documentation
- **Quick Reference:** `.cursor/commands/ALL_COMMANDS_CHEATSHEET.md`
- **Command Library:** `.cursor/commands/COMMAND_LIBRARY.md` (this file)
- **New Commands:** `.cursor/commands/NEW_COMMANDS_SUMMARY.md`
- **Command Guide:** `.cursor/commands/SLASH_COMMANDS_GUIDE.md`

### Discovery & Help
- **Find Commands:** `.cursor/commands/find-command.md`
- **Suggest Commands:** `.cursor/commands/suggest-command.md`
- **Quick Start Guides:** `.cursor/commands/QUICK_START_GUIDES.md`
- **Command Aliases:** `.cursor/commands/COMMAND_ALIASES.md`

### Workflows & Relationships
- **Command Workflows:** `.cursor/commands/COMMAND_WORKFLOWS.md`
- **Command Comparison:** `.cursor/commands/COMMAND_COMPARISON.md`
- **Command Dependencies:** `.cursor/commands/COMMAND_DEPENDENCIES.md`

### Analysis & Tracking
- **Usage Tracking:** `.cursor/commands/USAGE_TRACKING.md`
- **Command Usage Report:** `.cursor/commands/command-usage-report.md`
- **Duplicate Analysis:** `.cursor/commands/DUPLICATE_COMMANDS_ANALYSIS.md`
- **Improvements:** `.cursor/commands/COMMAND_LIBRARY_IMPROVEMENTS.md`

---

**Last Updated:** 2024  
**Total Commands:** 75+  
**New Commands:** 12  
**New Workflows:** 3  
**New Discovery:** 2  
**Enhanced Commands:** 4  
**Deprecated Commands:** 2

