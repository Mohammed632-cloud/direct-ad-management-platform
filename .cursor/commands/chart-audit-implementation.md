# Chart Audit Implementation Guide

This document provides the AI assistant with the implementation logic for the `@audit-charts` command.

## Command Flow

```
@audit-charts [path] [--fix]
    ↓
1. Parse arguments and validate
    ↓
2. Find all chart files in path
    ↓
3. For each chart file:
   - Read file content
   - Detect chart components
   - Check for violations
   - Collect issues
    ↓
4. Generate audit report
    ↓
5. If --fix flag or user confirms:
   - Apply automatic fixes
   - Update files
   - Verify changes
    ↓
6. Display summary and exit
```

## Implementation Steps

### Step 1: Find Chart Files

Use `glob_file_search` or `codebase_search` to find files containing:
- `from 'recharts'`
- `from "recharts"`
- `<BarChart`, `<LineChart`, `<PieChart`, `<AreaChart`, etc.

```typescript
// Search patterns
const chartPatterns = [
  'from recharts',
  '<BarChart',
  '<LineChart',
  '<PieChart',
  '<AreaChart',
  '<ComposedChart',
  '<ScatterChart',
  '<RadarChart'
];
```

### Step 2: Analyze Each File

Read the file and check for violations:

#### A. Title Color Violations

**Search patterns:**
```regex
<CardTitle[^>]*style={{[^}]*color:\s*['"](?!var\(--color-ocean-800\))[^'"]+['"]
<CardTitle[^>]*style={{[^}]*color:\s*['"]#[0-9a-fA-F]{6}['"]
<CardTitle[^>]*style={{[^}]*color:\s*rgb\([^)]+\)
```

**Fix:**
```typescript
style={{ color: 'var(--color-ocean-800)' }}
```

#### B. Data Color Violations

**Search patterns:**
```regex
fill=['"]#[0-9a-fA-F]{6}['"]
stroke=['"]#[0-9a-fA-F]{6}['"]
fill=['"]rgb\([^)]+\)['"]
fill=['"]#000000['"]
fill=['"]rgb\(0,\s*0,\s*0\)['"]
color:\s*['"]#000000['"]
color:\s*['"]rgb\(0,\s*0,\s*0\)['"]
```

**Fixes:**
```typescript
// For primary data
fill="var(--color-ocean-600)"

// For positive metrics
fill="var(--color-success-600)"

// For negative metrics  
fill="var(--color-error-600)"
```

#### C. Background Violations

**Search patterns:**
```regex
background:\s*['"](?!var\(--color-white\)|white\))[^'"]+['"]
backgroundColor:\s*['"](?!var\(--color-white\)|white\))[^'"]+['"]
fill=['"]rgba?\([^)]+,\s*1\.?0?\)['"]  // Solid fills
```

**Fixes:**
```typescript
// Chart container background
background: 'var(--color-white)'

// Area chart fills (use opacity)
fill="var(--color-ocean-600)"
fillOpacity={0.1}
```

#### D. Missing Tooltip

**Search pattern:**
```regex
<(BarChart|LineChart|PieChart|AreaChart)[^>]*>(?:(?!<Tooltip).)*<\/\1>
```

**Fix - Add:**
```typescript
<Tooltip content={<CustomTooltip />} />
```

#### E. Missing States

**Check for:**
- `isLoading` or `loading` check with `<ChartLoading` or loading component
- `error` check with `<ChartError` or error component
- `data.length === 0` or empty check with `<NoDataAvailable` or no-data component

**Fix - Add:**
```typescript
{isLoading && <ChartLoading />}
{error && <ChartError error={error} />}
{!data.length && <NoDataAvailable />}
```

#### F. Hardcoded Values

**Search patterns:**
```regex
fontSize:\s*['"]?(\d+)px['"]?
padding:\s*['"]?(\d+)px['"]?
margin:\s*['"]?(\d+)px['"]?
gap:\s*['"]?(\d+)px['"]?
height:\s*['"]?(\d+)px['"]?
```

**Fixes:**
```typescript
// Font sizes
fontSize: 'var(--text-sm)'   // 14px
fontSize: 'var(--text-base)' // 16px
fontSize: 'var(--text-lg)'   // 18px

// Spacing
padding: 'var(--space-3)'  // 12px
padding: 'var(--space-4)'  // 16px
gap: 'var(--space-3)'      // 12px
margin: 'var(--space-6)'   // 24px
```

#### G. Axis Configuration

**Check for:**
- XAxis/YAxis without `tick` prop with proper styling
- Missing axis labels
- Incorrect axis colors

**Fix:**
```typescript
<XAxis 
  dataKey="month"
  tick={{ fontSize: 12, fill: 'var(--color-ocean-700)' }}
  axisLine={{ stroke: 'var(--color-gray-200)' }}
  tickLine={{ stroke: 'var(--color-gray-200)' }}
/>

<YAxis 
  tick={{ fontSize: 12, fill: 'var(--color-ocean-700)' }}
  axisLine={{ stroke: 'var(--color-gray-200)' }}
  tickLine={{ stroke: 'var(--color-gray-200)' }}
/>
```

#### H. Semantic Color Violations (NEW)

**Detection Strategy:**
Analyze data keys and bar/line names to determine if colors match meaning:

**Search patterns:**
```regex
// Look for positive/good metric names with non-green colors
dataKey=['"](?:revenue|profit|growth|completed|success|improvement|positive|gain)['"]\s+fill=['"](?!var\(--color-success-600\))

// Look for negative/bad metric names with non-red colors
dataKey=['"](?:loss|cost|expense|overdue|failure|decline|negative|risk)['"]\s+fill=['"](?!var\(--color-error-600\))

// Look for warning metric names with non-amber colors
dataKey=['"](?:warning|caution|pending|approaching|threshold)['"]\s+fill=['"](?!var\(--color-warning-600\))

// Look for charts using same color for different meanings
<Bar dataKey="profit" fill="(.*?)".*<Bar dataKey="loss" fill="\1"
```

**Context-aware Fixes:**
```typescript
// Positive/good metrics → Green
const POSITIVE_KEYWORDS = [
  'revenue', 'profit', 'growth', 'completed', 'success', 
  'improvement', 'positive', 'gain', 'increase', 'on-time'
];
fill="var(--color-success-600)"

// Negative/bad metrics → Red
const NEGATIVE_KEYWORDS = [
  'loss', 'cost', 'expense', 'overdue', 'failure', 
  'decline', 'negative', 'risk', 'at-risk', 'late'
];
fill="var(--color-error-600)"

// Warning metrics → Amber
const WARNING_KEYWORDS = [
  'warning', 'caution', 'pending', 'approaching', 
  'threshold', 'moderate', 'attention'
];
fill="var(--color-warning-600)"

// Neutral metrics → Blue
const NEUTRAL_KEYWORDS = [
  'total', 'count', 'average', 'baseline', 'target', 'budget'
];
fill="var(--color-ocean-600)"
```

#### I. Space Efficiency Violations (NEW)

**Search patterns:**
```regex
// Bar width > 60px
maxBarSize={([7-9]\d|[1-9]\d{2,})}
barSize={([7-9]\d|[1-9]\d{2,})}

// Chart height > 450px or wastefully tall
<BarChart[^>]*height={([5-9]\d{2}|\d{4,})}
<LineChart[^>]*height={([5-9]\d{2}|\d{4,})}
<ResponsiveContainer[^>]*height={([5-9]\d{2}|\d{4,})}

// Excessive margins (> 50px)
margin={{\s*top:\s*([6-9]\d|\d{3,})
margin={{\s*right:\s*([6-9]\d|\d{3,})
margin={{\s*left:\s*([6-9]\d|\d{3,})
margin={{\s*bottom:\s*([6-9]\d|\d{3,})

// Large bar gaps (> 12px)
barGap={([2-9]\d|\d{3,})}
barCategoryGap={([2-9]\d|\d{3,})}

// Vertical grid lines present
<CartesianGrid[^/>]*vertical={true}
<CartesianGrid(?![^/>]*vertical={false})
```

**Fixes:**
```typescript
// Bar width fix
maxBarSize={60}  // Never exceed 60px

// Chart height fix (based on data points)
const getOptimalHeight = (dataLength: number) => {
  if (dataLength <= 5) return 250;
  if (dataLength <= 12) return 350;
  if (dataLength <= 24) return 400;
  return 450;
};

// Compact margins
margin={{ top: 20, right: 30, left: 50, bottom: 30 }}

// Minimal gaps
barGap={4}
barCategoryGap={8}

// Remove vertical lines
<CartesianGrid 
  strokeDasharray="3 3"
  stroke="var(--color-gray-200)"
  vertical={false}  // ✅ Add or set to false
/>
```

#### J. Colored Outline Violations (NEW)

**Detection Strategy:**
Find any colored borders or strokes on chart elements (bars, circles, areas, lines).

**Search patterns:**
```regex
// HTML/CSS colored borders
border:\s*['"]?[^'"]*solid\s+(?!var\(--color-white\)|white|rgba?\(255,\s*255,\s*255)[^'"]*['"]?

// Specific token borders (not white)
border:\s*['"][^'"]*solid\s+var\(--color-(?!white)[^)]+\)['"]

// SVG/Recharts colored strokes (not white)
stroke=['"](?!var\(--color-white\)|white|rgba?\(255,\s*255,\s*255|none)[^'"]+['"]

// Common patterns
border:\s*['"]1px solid var\(--color-ocean-700\)['"]
border:\s*['"]1px solid var\(--color-success-700\)['"]
stroke=['"]var\(--color-\w+-[5-9]00\)['"]

// Recharts Bar/Line/Area with stroke prop
<(?:Bar|Line|Area|Circle)[^>]*stroke=['"](?!var\(--color-white\)|white|none)[^'"]+['"]
```

**Fixes:**
```typescript
// BEST: Remove border/stroke entirely
// Before:
border: '1px solid var(--color-ocean-700)',

// After:
// (remove border property entirely)

// GOOD: Change to white stroke if separation needed
// Before:
stroke="var(--color-success-700)"

// After:
stroke="var(--color-white)"

// Examples:
// HTML div bars
style={{
  backgroundColor: 'var(--color-ocean-600)',
  // Remove: border: '1px solid var(--color-ocean-700)',
}}

// SVG circles
<circle
  fill="var(--color-success-600)"
  stroke="var(--color-white)"  // Changed from colored stroke
  strokeWidth="2"
/>

// Recharts components
<Bar 
  dataKey="value"
  fill="var(--color-ocean-600)"
  // Remove stroke prop entirely or set to white
  // stroke="var(--color-white)"  // Only if needed
/>
```

### Step 3: Generate Report

Format violations in a clear, actionable report:

```typescript
interface Violation {
  type: 'title-color' | 'data-color' | 'background' | 'missing-tooltip' | 
        'missing-states' | 'hardcoded-values' | 'axis-config' | 'black-color' |
        'semantic-color' | 'space-efficiency' | 'colored-outline';  // NEW violation types
  line: number;
  description: string;
  currentValue: string;
  fixedValue: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

interface AuditReport {
  filePath: string;
  violations: Violation[];
  canAutoFix: boolean;
  summary: {
    total: number;
    byType: Record<string, number>;
    bySeverity: Record<string, number>;
  };
}
```

### Step 4: Apply Fixes

Use `search_replace` tool to fix violations:

```typescript
// Example: Fix title color
search_replace(
  file_path: 'src/features/opportunity/components/RevenueChart.tsx',
  old_string: `<CardTitle style={{ color: '#1f2937' }}>`,
  new_string: `<CardTitle style={{ color: 'var(--color-ocean-800)' }}>`
);

// Example: Fix bar fill color
search_replace(
  file_path: 'src/features/opportunity/components/RevenueChart.tsx',
  old_string: `fill="#3b82f6"`,
  new_string: `fill="var(--color-ocean-600)"`
);
```

### Step 5: Verify Changes

After applying fixes:
1. Read the file again
2. Verify fixes were applied correctly
3. Check for any new issues introduced
4. Run linter if available

## Violation Severity Levels

```typescript
const SEVERITY_LEVELS = {
  critical: [
    'black-color',           // Pure black (#000000)
    'missing-tooltip',       // No tooltips
  ],
  high: [
    'title-color',           // Wrong title color
    'data-color',            // Hardcoded data colors
    'background',            // Wrong background
    'semantic-color',        // NEW: Wrong semantic color usage
  ],
  medium: [
    'missing-states',        // Missing loading/error/no-data
    'axis-config',           // Incorrect axis styling
    'space-efficiency',      // NEW: Inefficient space usage
    'colored-outline',       // NEW: Colored borders/strokes on chart elements
  ],
  low: [
    'hardcoded-values',      // Hardcoded spacing/fonts
  ]
};
```

## Color Mapping Intelligence

When fixing colors, use context to determine the correct token:

```typescript
const COLOR_CONTEXT_MAP = {
  // Title/heading colors
  'CardTitle': 'var(--color-ocean-800)',
  'title': 'var(--color-ocean-800)',
  'heading': 'var(--color-ocean-800)',
  
  // Axis colors
  'XAxis': 'var(--color-ocean-700)',  // tick fill
  'YAxis': 'var(--color-ocean-700)',  // tick fill
  'axisLine': 'var(--color-gray-200)',
  'tickLine': 'var(--color-gray-200)',
  
  // Grid colors
  'CartesianGrid': 'var(--color-gray-200)',
  
  // Data colors based on dataKey patterns (SEMANTIC COLORS - NEW)
  // Positive/Good metrics → Green
  'revenue|profit|growth|completed|success|improvement|positive|gain|increase|on-time': 'var(--color-success-600)',
  
  // Negative/Bad metrics → Red
  'loss|cost|expense|overdue|failure|decline|negative|risk|at-risk|late': 'var(--color-error-600)',
  
  // Warning metrics → Amber
  'warning|caution|pending|approaching|threshold|moderate|attention': 'var(--color-warning-600)',
  
  // Neutral/Informational → Blue
  'total|count|average|baseline|target|budget|sales|income': 'var(--color-ocean-600)',
  
  // Default
  'default': 'var(--color-ocean-600)'
};
```

## Token Replacement Map

```typescript
const TOKEN_REPLACEMENTS = {
  // Font sizes
  '12px': 'var(--text-xs)',
  '14px': 'var(--text-sm)',
  '16px': 'var(--text-base)',
  '18px': 'var(--text-lg)',
  '20px': 'var(--text-xl)',
  '24px': 'var(--text-2xl)',
  
  // Spacing
  '4px': 'var(--space-1)',
  '8px': 'var(--space-2)',
  '12px': 'var(--space-3)',
  '16px': 'var(--space-4)',
  '20px': 'var(--space-5)',
  '24px': 'var(--space-6)',
  '32px': 'var(--space-8)',
  '48px': 'var(--space-12)',
  
  // Font weights
  '400': 'var(--font-normal)',
  '500': 'var(--font-medium)',
  '600': 'var(--font-semibold)',
  '700': 'var(--font-bold)',
  
  // Common colors (exact matches)
  '#075985': 'var(--color-ocean-800)',
  'rgb(7, 89, 133)': 'var(--color-ocean-800)',
  '#0369a1': 'var(--color-ocean-700)',
  'rgb(3, 105, 161)': 'var(--color-ocean-700)',
  '#0284c7': 'var(--color-ocean-600)',
  'rgb(2, 132, 199)': 'var(--color-ocean-600)',
  '#16a34a': 'var(--color-success-600)',
  'rgb(22, 163, 74)': 'var(--color-success-600)',
  '#dc2626': 'var(--color-error-600)',
  'rgb(220, 38, 38)': 'var(--color-error-600)',
  '#d97706': 'var(--color-warning-600)',
  'rgb(217, 119, 6)': 'var(--color-warning-600)',
  '#e5e7eb': 'var(--color-gray-200)',
  'rgb(229, 231, 235)': 'var(--color-gray-200)',
  '#4b5563': 'var(--color-gray-600)',
  'rgb(75, 85, 99)': 'var(--color-gray-600)',
  '#ffffff': 'var(--color-white)',
  'rgb(255, 255, 255)': 'var(--color-white)',
  '#000000': 'var(--color-ocean-800)',  // Replace black with Ocean 800
  'rgb(0, 0, 0)': 'var(--color-ocean-800)'  // Replace black
};
```

## Report Template

```
📊 Chart Audit Report
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generated: {timestamp}
Standard: CHART_DESIGN_STANDARDS.md v1.0

📁 Files Scanned: {fileCount}
📊 Charts Found: {chartCount}
❌ Violations Found: {totalViolations}
✅ Compliant Charts: {compliantCount}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

{fileReports}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 Summary by Type:
  Title Color Issues: {titleColorCount}
  Data Color Issues: {dataColorCount}
  Background Issues: {backgroundCount}
  Missing Tooltips: {tooltipCount}
  Missing States: {statesCount}
  Hardcoded Values: {hardcodedCount}
  Axis Configuration: {axisCount}
  Black Color Usage: {blackCount}

🔥 Severity Breakdown:
  Critical: {criticalCount}
  High: {highCount}
  Medium: {mediumCount}
  Low: {lowCount}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

{fixAvailable}
```

## Safety Checks

Before applying fixes:

1. **Verify file is writable**
2. **Check for git changes** (warn if uncommitted changes)
3. **Validate syntax** after each fix
4. **Preserve indentation** and formatting
5. **Maintain existing imports**
6. **Don't break functionality**

## Error Handling

```typescript
try {
  // Apply fix
  search_replace(...)
} catch (error) {
  // Log error
  console.error(`Failed to fix ${violation.type} in ${file}:`, error);
  // Continue with other fixes
  // Add to "could not fix" list
}
```

## Success Criteria

A chart is considered compliant when:

✅ Title uses `var(--color-ocean-800)`
✅ Data colors use fluorescent 500-600 tokens
✅ Background is `var(--color-white)`
✅ Has tooltips on all data points
✅ Has loading, error, and no-data states
✅ All values use design tokens
✅ Axis styled with Ocean 700 text, Gray 200 lines
✅ No black colors (#000000)
✅ No solid backgrounds on chart elements

---

**Note**: This implementation guide is used by the AI assistant to execute the `@audit-charts` command. It provides the logic, patterns, and rules needed to audit and fix chart violations automatically.

