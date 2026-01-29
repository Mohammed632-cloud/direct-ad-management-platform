---
name: contributor-analytics
description: Contributor analytics reporting commands
---

# Contributor Analytics Slash Commands

Quick access to contributor analytics reports to track staff contributions across all branches.

## Available Commands

### 1. `/contributor-report` - Comprehensive Report ⭐
**What it does:** Generates detailed contributor analytics across all accessible branches

**When to use:**
- Monthly or quarterly reviews
- Detailed performance analysis
- Feature categorization needed
- Major changes identification required
- Complete branch activity breakdown

**Usage:**
```
/contributor-report
```

**What you'll get:**
- Complete contributor statistics (commits, lines changed, files changed)
- Prompt usage estimates (AI/Cursor usage based on commit messages)
- Feature categorization (Bug Fix, Feature Addition, Refactoring, etc.)
- Major changes identification (>100 lines changed)
- Branch statistics with contributor breakdowns
- Work summaries with recent commits
- Top feature categories per contributor

**Output:**
- `contributor-analytics-report.json` - Complete data in JSON format
- `contributor-analytics-report.md` - Human-readable formatted report

**Time:** ~5-10 minutes (comprehensive analysis)

---

### 2. `/contributor-report-quick` - Quick Overview 🚀
**What it does:** Fast contributor analytics overview (1-2 minutes)

**When to use:**
- Quick check of current activity
- Daily or weekly overview
- Fast statistics needed
- Before running comprehensive report

**Usage:**
```
/contributor-report-quick
```

**What you'll get:**
- Total contributors and commits
- Lines of code statistics (added, deleted, net)
- Prompt usage estimates
- Files changed
- Branches contributed to
- Recent work summary (last 20 commits per contributor)

**Output:**
- `contributor-analytics-quick.json` - Data in JSON format
- `contributor-analytics-quick.md` - Formatted report

**Time:** ~1-2 minutes (fast!)

---

### 3. `/contributor-report-monthly` - Monthly Report 📅
**What it does:** Contributor analytics for the current month

**When to use:**
- Monthly performance reviews
- Monthly team reports
- Tracking monthly trends
- Monthly planning meetings

**Usage:**
```
/contributor-report-monthly
```

**What you'll get:**
- All comprehensive report features filtered to current month
- Monthly activity statistics
- Top contributors for the month
- Major changes and features added this month
- Prompt usage trends for the month
- Branch activity for the month

**Output:**
- `contributor-report-YYYY-MM.json` - Monthly data in JSON format
- `contributor-report-YYYY-MM.md` - Monthly formatted report

**Time:** ~3-5 minutes (filtered analysis)

---

## What Information Is Tracked?

### ✅ Lines of Code Statistics
- Lines added per contributor
- Lines deleted per contributor
- Net lines changed (added - deleted)
- Files changed

### ✅ Commit Statistics
- Total commits per contributor
- Commits per branch
- Commits by date range
- Commit frequency patterns

### ✅ Prompt Usage Tracking
- Estimates AI/Cursor usage from commit message patterns
- Percentage of prompt-related commits
- Trends over time

**Note:** Based on commit message keywords (cursor, ai, claude, etc.). Not 100% accurate but provides good estimates.

### ✅ Work Summaries
- Recent commits with descriptions
- Major changes (>100 lines changed)
- Commit messages for context
- Date-stamped activity

### ✅ Feature Categorization
Automatic categorization into:
- Feature Addition
- Bug Fix
- Refactoring
- Enhancement
- Removal/Cleanup
- Migration
- Testing
- Documentation
- UI/Design
- API
- Database
- Subscription/Billing
- Analytics/Reporting
- Security/Auth
- Performance

### ✅ Branch Statistics
- Activity per branch
- Contributors per branch
- Lines changed per branch
- Commit distribution

---

## Quick Start Examples

### Example 1: Quick Daily Check
```
/contributor-report-quick
```
Fast overview of recent activity - takes ~1-2 minutes.

### Example 2: Monthly Review
```
/contributor-report-monthly
```
Complete monthly analysis for reviews or planning.

### Example 3: Comprehensive Analysis
```
/contributor-report
```
Full detailed analysis across all time periods and branches.

---

## Understanding the Reports

### Summary Section
- Total contributors
- Total branches analyzed
- Total commits
- Aggregate lines of code statistics
- Overall prompt usage percentage

### Contributor Details
For each contributor:
- **Basic Stats**: Commits, lines added/deleted, files changed
- **Prompt Usage**: Number and percentage of AI-assisted commits
- **Branch Activity**: Which branches they've contributed to
- **Feature Categories**: Breakdown of work types
- **Major Changes**: Significant commits (>100 lines changed)
- **Work Summary**: Recent commits with descriptions

### Branch Statistics
For each branch:
- Commit count
- Lines of code changed
- List of contributors and their commit counts

---

## Tips for Best Results

1. **Start with Quick Report** - Use `/contributor-report-quick` first for overview
2. **Run Monthly Reports** - Use `/contributor-report-monthly` regularly to track trends
3. **Comprehensive for Reviews** - Use `/contributor-report` for detailed analysis
4. **Compare Over Time** - Save reports to compare trends month-over-month
5. **Focus on Patterns** - Look for trends in prompt usage and feature categories

---

## Advanced Usage (Manual Scripts)

For more control, you can run the scripts directly with parameters:

### Date Range
```powershell
$start = Get-Date "2024-11-01"
$end = Get-Date "2024-11-30"
.\scripts\contributor-analytics-report.ps1 -SinceDate $start -UntilDate $end
```

### Specific Branches
```powershell
.\scripts\contributor-analytics-report.ps1 -Branches @("main", "Subscriber-Portal")
```

### Specific Contributors
```powershell
.\scripts\contributor-analytics-report.ps1 -Authors @("Mark-Mirabel", "SandeepKarupalli")
```

### Custom Output Path
```powershell
.\scripts\contributor-analytics-report.ps1 -OutputPath "custom-report-name"
```

See `CONTRIBUTOR_ANALYTICS_GUIDE.md` for complete documentation.

---

## Related Documentation

- **Complete Guide**: `CONTRIBUTOR_ANALYTICS_GUIDE.md`
- **Technical Docs**: `scripts/CONTRIBUTOR_ANALYTICS_README.md`
- **Script Files**: 
  - `scripts/contributor-analytics-report.ps1` (comprehensive)
  - `scripts/contributor-analytics-quick.ps1` (quick)

---

**Start tracking contributions now!** Type `/` and select a contributor-report command. 📊











