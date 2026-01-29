---
name: command-usage-report
description: Generate comprehensive usage report for all slash commands showing most used, least used, and recommendations
---

# 📊 Command Usage Report

Generate a comprehensive usage report showing which commands are most popular, which are unused, usage trends, and recommendations for command improvements.

---

## 📋 Usage

```
/command-usage-report
```

**Options:**
- No options required - reads from `.cursor/commands/usage-log.json`

---

## 🎯 What This Command Does

1. **Reads Usage Log:** Loads `.cursor/commands/usage-log.json`
2. **Analyzes Data:** Processes command usage statistics
3. **Generates Report:** Creates a markdown report with:
   - Top 10 most used commands
   - Commands with no usage (candidates for removal)
   - Usage trends and patterns
   - File associations (which files trigger which commands)
   - Recommendations based on usage data
4. **Saves Report:** Writes to `.cursor/commands/usage-report.md`

---

## 📊 Report Sections

### 1. Executive Summary
- Total commands tracked
- Total usage count
- Date range of data
- Most active period

### 2. Top Commands
- Top 10 most frequently used commands
- Usage count
- Last used date
- Number of unique files
- Average time between uses

### 3. Unused Commands
- Commands with 0 usage
- Commands with very low usage (< 3 uses)
- Recommendations for removal or improvement

### 4. Usage Trends
- Commands with increasing usage
- Commands with decreasing usage
- Seasonal patterns (if data available)

### 5. File Associations
- Which files trigger which commands most often
- Command-to-file mapping
- Feature/module usage patterns

### 6. Recommendations
- Commands to enhance (high usage)
- Commands to remove (no usage)
- Commands to improve documentation (low usage)
- New command opportunities

---

## 📈 Example Output

```markdown
# Command Usage Report
Generated: 2024-01-15T10:30:00Z

## Executive Summary

- **Total Commands Tracked:** 45
- **Total Usage Count:** 234
- **Date Range:** 2024-01-01 to 2024-01-15
- **Most Active Day:** 2024-01-12 (28 uses)

## Top 10 Most Used Commands

1. **`/fix-filter-bar`** - 45 uses
   - Last used: 2024-01-15T09:30:00Z
   - Unique files: 12
   - Average time between uses: 2.5 hours
   - **Recommendation:** High usage - consider adding more auto-fixes

2. **`/cleanup-unused-code`** - 32 uses
   - Last used: 2024-01-15T08:15:00Z
   - Unique files: 8
   - Average time between uses: 3.2 hours
   - **Recommendation:** Popular command - working well

3. **`/test-page-quick`** - 28 uses
   - Last used: 2024-01-14T17:00:00Z
   - Unique files: N/A (global command)
   - Average time between uses: 4.1 hours
   - **Recommendation:** Daily routine command - excellent adoption

...

## Unused Commands (Consider Removing)

- **`/dead-code-removal`** - 0 uses
  - **Status:** ⚠️ DEPRECATED
  - **Recommendation:** Safe to remove (replaced by `/cleanup-unused-code`)

- **`/remove-dead-code`** - 0 uses
  - **Status:** ⚠️ DEPRECATED
  - **Recommendation:** Safe to remove (replaced by `/cleanup-unused-code`)

- **`/find-tables-without-column-picker`** - 1 use
  - **Recommendation:** Consider improving documentation or removing if one-time audit

## Usage Trends

### Increasing Usage
- `/fix-spacing-layout` - Growing adoption (15 uses this week)
- `/implement-view-modes` - New command, gaining traction (8 uses)

### Decreasing Usage
- `/dead-code-removal` - Declining (deprecated)
- `/remove-dead-code` - Declining (deprecated)

## File Associations

### Most Common Files
- `src/features/email-marketing/pages/FormsPage.tsx` - 12 commands
- `src/features/subscription-management/pages/PlansPage.tsx` - 8 commands

### Command-to-File Mapping
- `/fix-filter-bar` most used on: email-marketing, subscription-management
- `/fix-data-table` most used on: classified-ads, events

## Recommendations

### High Priority
1. **Enhance `/fix-filter-bar`** - Most used command, consider:
   - More auto-fixes
   - Better error handling
   - Performance improvements

2. **Remove Deprecated Commands:**
   - `/dead-code-removal` (0 uses, deprecated)
   - `/remove-dead-code` (0 uses, deprecated)

### Medium Priority
1. **Improve Documentation:**
   - Commands with low usage may need better docs
   - Add examples to less-used commands

2. **Create New Commands:**
   - Pattern: High usage of `/fix-filter-bar` + `/fix-data-table` suggests need for combined command

### Low Priority
1. **Monitor Trends:**
   - Track new command adoption
   - Watch for declining usage patterns
```

---

## 🔧 Implementation Details

### Data Source
- **File:** `.cursor/commands/usage-log.json`
- **Format:** JSON with command statistics

### Report Generation
1. Load usage log
2. Calculate statistics
3. Sort commands by usage
4. Identify patterns
5. Generate recommendations
6. Write markdown report

### Report Location
- **Output:** `.cursor/commands/usage-report.md`
- **Format:** Markdown
- **Updated:** Each time command is run

---

## 📝 Notes

- **Privacy:** Only tracks command names and file paths, not code content
- **Storage:** All data stored locally
- **Frequency:** Run weekly or monthly for trends
- **Retention:** Logs kept indefinitely (can be cleaned manually)

---

## 🚀 Usage Examples

### Generate Report
```
/command-usage-report
```

### View Report
After generation, view the report:
```
.cursor/commands/usage-report.md
```

### Schedule Regular Reports
Consider running this command:
- Weekly: Track short-term trends
- Monthly: Track long-term patterns
- Quarterly: Comprehensive analysis

---

## 🔗 Related Commands

- `/cleanup-unused-code` - Remove unused code (replaces deprecated commands)
- See `USAGE_TRACKING.md` for implementation details

---

**Note:** This command requires usage data. If no data exists, the report will show empty statistics. Start using commands and logging usage to generate meaningful reports.

