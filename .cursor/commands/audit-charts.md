# Audit Charts Command

Audits chart components against Chart Design Standards and fixes violations automatically.

## Usage

```
@audit-charts [path] [--fix]
```

### Examples

```bash
# Audit all charts in a feature
@audit-charts src/features/opportunity/components

# Audit a specific chart file
@audit-charts src/features/dashboard/components/RevenueChart.tsx

# Audit and auto-fix violations
@audit-charts src/features/opportunity/components --fix

# Audit entire project
@audit-charts src --fix
```

## What It Checks

### 1. Title Color Violations
- ❌ Titles not using `var(--color-ocean-800)`
- ❌ Hardcoded title colors (#hex, rgb)
- ✅ Fixes to: `color: 'var(--color-ocean-800)'`

### 2. Data Color Violations
- ❌ Hardcoded data colors (#hex, rgb)
- ❌ Non-fluorescent colors (not 500-600 range)
- ❌ Black elements (#000000, rgb(0,0,0))
- ✅ Fixes to: `var(--color-ocean-600)`, `var(--color-success-600)`, etc.

### 3. Background Violations
- ❌ Non-white chart backgrounds
- ❌ Solid backgrounds on chart elements (opacity 1.0)
- ✅ Fixes to: White backgrounds, 10% opacity fills

### 4. Missing Tooltips
- ❌ Charts without `<Tooltip />` component
- ✅ Adds: `<Tooltip content={<CustomTooltip />} />`

### 5. Missing States
- ❌ No loading state component
- ❌ No error state component
- ❌ No no-data state component
- ✅ Adds: Loading, error, and no-data state handling

### 6. Hardcoded Values
- ❌ Hardcoded spacing (12px, 16px)
- ❌ Hardcoded font sizes (14px, 18px)
- ✅ Fixes to: Design tokens (`var(--space-3)`, `var(--text-sm)`)

### 7. Missing Axis Configuration
- ❌ Axis without proper styling
- ❌ Missing axis labels
- ✅ Fixes to: Proper Ocean 700 axis text, Gray 200 lines

### 8. Semantic Color Violations (NEW)
- ❌ Not using green for positive/good metrics
- ❌ Not using red for negative/bad metrics
- ❌ Using same color for different data meanings
- ✅ Fixes to: Green (success-600), Red (error-600), Amber (warning-600), Blue (ocean-600)

### 9. Space Efficiency Violations (NEW)
- ❌ Bar width > 60px
- ❌ Chart height > 450px or wastefully tall
- ❌ Excessive margins (> 50px)
- ❌ Large bar gaps (> 12px)
- ❌ Vertical grid lines present (clutter)
- ✅ Fixes to: maxBarSize={60}, height 250-450px, compact margins, no vertical lines

### 10. Colored Outline Violations (NEW)
- ❌ Colored borders on chart elements (e.g., `border: '1px solid var(--color-ocean-700)'`)
- ❌ Colored strokes on SVG elements (e.g., `stroke="var(--color-success-700)"`)
- ❌ Recharts stroke properties with colors (e.g., `<Bar stroke="..." />`)
- ✅ Fixes to: Remove borders entirely or change to white (`stroke="var(--color-white)"`)

## Audit Report

Generates a detailed report:

```
📊 Chart Audit Report
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📁 File: src/features/opportunity/components/RevenueChart.tsx

❌ VIOLATIONS FOUND: 8

Title Color Issues (2)
  ❌ Line 45: Title using #1f2937 instead of var(--color-ocean-800)
  ❌ Line 45: Title fontSize hardcoded as '18px' instead of var(--text-lg)

Data Color Issues (3)
  ❌ Line 78: Bar fill using #3b82f6 instead of var(--color-ocean-600)
  ❌ Line 92: Line stroke using 'blue' instead of var(--color-ocean-600)
  ❌ Line 105: Found black color rgb(0,0,0) on axis

Background Issues (1)
  ❌ Line 35: Chart background using #f9fafb instead of var(--color-white)

Missing Components (2)
  ❌ Line 0: No loading state component found
  ❌ Line 0: No error state component found

✅ AUTO-FIX AVAILABLE

Would you like to fix these violations? (y/n)
```

## Fix Actions

When `--fix` flag is used or you confirm fixes:

1. **Title Colors** → Changes to `var(--color-ocean-800)`
2. **Data Colors** → Changes to appropriate fluorescent 600 token
3. **Backgrounds** → Changes to `var(--color-white)`
4. **Tooltips** → Adds `<Tooltip content={<CustomTooltip />} />`
5. **States** → Adds loading, error, no-data components
6. **Tokens** → Replaces hardcoded values with design tokens
7. **Axis Styling** → Updates to Ocean 700 text, Gray 200 lines

## Intelligent Fixes

The command makes intelligent decisions:

- **Context-aware colors**: 
  - Titles → Ocean 800
  - Positive metrics → Success 600
  - Negative metrics → Error 600
  - Primary data → Ocean 600

- **Preserves functionality**: Doesn't break existing logic
- **Maintains formatting**: Keeps code style consistent
- **Adds imports**: Automatically adds missing component imports

## Chart Detection

Automatically detects charts by looking for:
- Recharts imports (`from 'recharts'`)
- Chart components (`<BarChart>`, `<LineChart>`, `<PieChart>`, etc.)
- Chart-related props (`dataKey`, `fill`, `stroke`)

## Exclusions

Does NOT audit:
- Non-chart components
- Third-party libraries
- Mock data files
- Test files (`.test.`, `.spec.`)
- Documentation files

## Safety

- **Backup first**: Always commit changes before running with `--fix`
- **Review changes**: Carefully review auto-fixes before committing
- **Test thoroughly**: Run tests after fixes
- **Incremental**: Fix one file at a time for safety

## Related Documentation

- **Standards**: `CHART_DESIGN_STANDARDS.md`
- **Quick Reference**: `CHART_DESIGN_QUICK_REFERENCE.md`
- **Design Tokens**: `DESIGN_TOKENS_REFERENCE.md`

## Command Implementation

This command:
1. Searches for chart files in specified path
2. Analyzes each file for violations
3. Generates detailed audit report
4. Offers to fix violations automatically
5. Updates files with corrected code
6. Verifies fixes maintain functionality

## Exit Codes

- `0` - No violations found or all fixed successfully
- `1` - Violations found (without --fix)
- `2` - Fix failed or was cancelled

---

**Note**: This command uses the Chart Design Standards defined in `CHART_DESIGN_STANDARDS.md`. Always review the standards before running audits.

