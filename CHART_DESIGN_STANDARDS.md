# Chart Design Standards

## 📊 Overview

This document establishes the official design standards for **all charts and data visualizations** across Magazine Manager Kiro. These standards ensure consistency, accessibility, and visual excellence in every chart implementation.

**Status**: PRIMARY REFERENCE - Use this document for all chart creation and auditing  
**Last Updated**: November 14, 2025  
**Version**: 1.3 - Updated to use TailwindCSS classes instead of inline styles

⚠️ **IMPORTANT STYLING NOTE**: While this document shows inline styles for clarity in examples, **you should use TailwindCSS classes in actual implementation** wherever possible. Inline styles shown here are for demonstration purposes only. See the "Implementation Guidelines" section for Tailwind alternatives.

---

## 🎯 Core Principles

### Visual Hierarchy
1. **Titles** - Ocean 800 for maximum authority and brand consistency
2. **Data** - Bright fluorescent colors (500-600 range) for visual impact
3. **Supporting Elements** - Neutral grays for context without distraction
4. **Backgrounds** - Pure white for maximum clarity and contrast

### Design Philosophy
- **Fluorescent & Readable** - Use 500-600 shade colors for vibrant yet legible data visualization
- **No Black Elements** - Avoid pure black (#000000); use ocean/gray tones instead
- **No Colored Outlines** - Chart elements should have no borders or white strokes only
- **White Backgrounds** - All chart backgrounds must be white for consistency
- **Universal Tooltips** - Every chart must have tooltips on all data points
- **Accessibility First** - Maintain WCAG contrast ratios and keyboard navigation

---

## 🛠️ Implementation Guidelines

### Styling Approach

**PREFERRED: TailwindCSS Classes**
```tsx
// ✅ CORRECT - Use Tailwind classes
<CardTitle className="text-ocean-800 text-lg font-semibold">
  Revenue Chart
</CardTitle>
<div className="bg-white p-4 rounded-lg">
  <ResponsiveContainer width="100%" height={400}>
    {/* Chart content */}
  </ResponsiveContainer>
</div>
```

**ACCEPTABLE: Inline Styles for Chart Library Props**
```tsx
// ✅ OK - When required by chart library (Recharts, etc.)
<Bar 
  dataKey="revenue"
  fill="var(--color-ocean-600)"  // Chart library requires fill prop
/>
<XAxis 
  tick={{ fill: 'var(--color-ocean-700)' }}  // Library-specific styling
/>
```

**FORBIDDEN: Inline Styles for Container Elements**
```tsx
// ❌ WRONG - Don't use inline styles for containers
<div style={{ padding: '16px', backgroundColor: 'white' }}>
  {/* Use className="p-4 bg-white" instead */}
</div>
```

### When to Use Each Approach

| Element Type | Styling Method | Example |
|-------------|----------------|---------|
| **Card/Container** | TailwindCSS | `className="bg-white rounded-lg p-6"` |
| **Titles/Headers** | TailwindCSS | `className="text-ocean-800 text-lg font-semibold"` |
| **Chart Elements** | Chart Library Props | `fill="var(--color-ocean-600)"` |
| **Tooltips** | TailwindCSS + Props | Mix of both as needed |
| **Loading States** | TailwindCSS | `className="flex items-center justify-center"` |

---

## 🎨 Color Standards

### Chart Titles (REQUIRED)
```css
/* ALL chart titles MUST use Ocean 800 */
color: var(--color-ocean-800);  /* rgb(7, 89, 133) | #075985 */
font-size: var(--text-lg);      /* 18px */
font-weight: var(--font-semibold); /* 600 */
```

```

**Preferred Implementation (TailwindCSS):**
```tsx
<CardTitle className="text-ocean-800 text-lg font-semibold">
  Monthly Revenue Trends
</CardTitle>
```

### Data Visualization Colors (Primary Palette)

Use **fluorescent 500-600 range colors** for maximum visual impact while maintaining readability:

```css
/* Primary Data - Ocean 600 (Fluorescent Blue) */
--chart-primary: var(--color-ocean-600);    /* rgb(2, 132, 199) */

/* Positive Metrics - Success 600 (Fluorescent Green) */
--chart-success: var(--color-success-600);  /* rgb(22, 163, 74) */

/* Negative Metrics - Error 600 (Fluorescent Red) */
--chart-error: var(--color-error-600);      /* rgb(220, 38, 38) */

/* Warning/Caution - Warning 600 (Fluorescent Amber) */
--chart-warning: var(--color-warning-600);  /* rgb(217, 119, 6) */
```

### Multi-Series Color Palette

For charts with multiple data series, use this fluorescent palette:

```typescript
const CHART_PALETTE = [
  'var(--color-ocean-600)',    // rgb(2, 132, 199)   - Fluorescent ocean blue
  'var(--color-success-600)',  // rgb(22, 163, 74)   - Fluorescent green
  'var(--color-purple-600)',   // rgb(147, 51, 234)  - Fluorescent purple
  'var(--color-orange-600)',   // rgb(234, 88, 12)   - Fluorescent orange
  'var(--color-pink-600)',     // rgb(219, 39, 119)  - Fluorescent pink
  'var(--color-teal-600)',     // rgb(13, 148, 136)  - Fluorescent teal
  'var(--color-indigo-600)',   // rgb(79, 70, 229)   - Fluorescent indigo
  'var(--color-yellow-600)',   // rgb(202, 138, 4)   - Fluorescent yellow
] as const;
```

### Supporting Element Colors

```css
/* Axis Labels & Text - Ocean 700 */
--chart-axis-text: var(--color-ocean-700);     /* rgb(3, 105, 161) */

/* Grid Lines - Gray 200 */
--chart-grid: var(--color-gray-200);           /* rgb(229, 231, 235) */

/* Secondary Labels - Gray 600 */
--chart-secondary-text: var(--color-gray-600); /* rgb(75, 85, 99) */

/* Chart Background - Pure White */
--chart-background: var(--color-white);        /* rgb(255, 255, 255) */
```

### ❌ Forbidden Colors

**NEVER use these in charts:**
```css
/* Pure Black - TOO HARSH */
color: #000000;
color: rgb(0, 0, 0);

/* Gray 900 in chart elements - TOO DARK */
color: var(--color-gray-900);  /* Only for body text, not charts */

/* Solid/Opaque Backgrounds on Chart Elements */
background: rgba(59, 130, 246, 1.0);  /* BAD - No solid backgrounds */

/* Colored Borders/Outlines on Chart Elements - NEW */
border: 1px solid var(--color-ocean-700);  /* BAD - Colored outline */
stroke: var(--color-success-700);          /* BAD - Colored stroke */
border: 1px solid #3b82f6;                 /* BAD - Any colored border */
```

**Use instead:**
```css
/* Ocean/Gray tones for dark elements */
color: var(--color-ocean-800);      /* rgb(7, 89, 133) - Dark but branded */
color: var(--color-gray-700);       /* rgb(55, 65, 81) - Dark neutral */

/* Transparent/Semi-transparent backgrounds when needed */
background: rgba(59, 130, 246, 0.1);  /* GOOD - 10% opacity */

/* White or no outlines on chart elements */
border: none;                       /* BEST - No outline */
stroke: var(--color-white);         /* OK - White stroke for separation */
stroke: rgba(255, 255, 255, 0.3);  /* OK - Semi-transparent white */
```

---

## 🎯 Semantic Color Usage (REQUIRED)

### Use Colors Meaningfully

Charts MUST use colors that convey meaning to users at a glance:

#### Green = Good/Positive
```css
/* Use Success 600 for positive metrics */
--color-success-600: rgb(22, 163, 74)

/* Examples of when to use green: */
- Revenue growth, profit increase
- Tasks completed on time
- Performance improvements
- Success rates above target
- On-track projects
- Positive trends
```

#### Red = Bad/Negative
```css
/* Use Error 600 for negative metrics */
--color-error-600: rgb(220, 38, 38)

/* Examples of when to use red: */
- Revenue decline, losses
- Overdue tasks
- Performance degradation
- Failure rates
- At-risk projects
- Negative trends
```

#### Amber/Orange = Warning/Caution
```css
/* Use Warning 600 for caution metrics */
--color-warning-600: rgb(217, 119, 6)

/* Examples of when to use amber: */
- Metrics approaching thresholds
- Projects needing attention
- Moderate risk items
- Pending status
```

#### Blue/Ocean = Neutral/Information
```css
/* Use Ocean 600 for neutral data */
--color-ocean-600: rgb(2, 132, 199)

/* Examples of when to use blue: */
- General data points
- No positive/negative connotation
- Informational metrics
- Baseline/target lines
```

### Color Variety in Charts

**✅ DO: Use a mix of colors based on data meaning**
```tsx
<BarChart data={data}>
  <Bar dataKey="revenue" fill="var(--color-success-600)" />  {/* Green - good */}
  <Bar dataKey="costs" fill="var(--color-error-600)" />      {/* Red - bad */}
  <Bar dataKey="target" fill="var(--color-ocean-600)" />     {/* Blue - neutral */}
</BarChart>
```

**✅ DO: Color-code by status/health**
```tsx
const getBarColor = (value: number, target: number) => {
  if (value >= target) return 'var(--color-success-600)';  // Green - met target
  if (value >= target * 0.8) return 'var(--color-warning-600)';  // Amber - close
  return 'var(--color-error-600)';  // Red - below target
};
```

**❌ DON'T: Use all the same color when meaning differs**
```tsx
// BAD - All blue when some are good/bad
<Bar dataKey="profit" fill="var(--color-ocean-600)" />
<Bar dataKey="loss" fill="var(--color-ocean-600)" />
```

---

## 📏 Space Efficiency & Data Density (REQUIRED)

### Principle: Maximize Data, Minimize Wasted Space

Charts should be **data-dense** and **space-efficient**. Every pixel should serve a purpose.

### Bar Chart Sizing Standards

#### ❌ BAD: Oversized, Wasteful Bars
```tsx
// DON'T: Huge bars with excessive spacing
<BarChart width={800} height={600} data={data}>
  <Bar 
    dataKey="value"
    maxBarSize={200}  // ❌ TOO WIDE - wastes space
    barSize={150}     // ❌ Excessive
  />
</BarChart>

// Visual result: [████░░░░░░████░░░░░░] - Too much empty space
```

#### ✅ GOOD: Efficient, Readable Bars
```tsx
// DO: Compact bars with reasonable spacing
<BarChart width={800} height={400} data={data}>
  <Bar 
    dataKey="value"
    maxBarSize={60}   // ✅ Optimal - readable but compact
    barGap={4}        // ✅ Minimal gap
  />
</BarChart>

// Visual result: [██ ██ ██ ██ ██] - Clean, efficient
```

### Spacing Guidelines

| Chart Element | Max Size | Recommended Gap | Notes |
|--------------|----------|-----------------|-------|
| **Bar Width** | 60px | 4-8px | Never exceed 60px width |
| **Bar Height** | Dynamic | N/A | Based on data value |
| **Chart Height** | 300-400px | N/A | Standard charts |
| **Chart Margins** | See below | N/A | Minimal but readable |

### Chart Margins (Space-Efficient)

```typescript
// Standard margins - COMPACT
export const CHART_MARGINS = {
  default: { top: 20, right: 30, left: 50, bottom: 30 },  // Tight but readable
  compact: { top: 10, right: 20, left: 40, bottom: 20 },  // Extra compact
  horizontal: { top: 20, right: 30, left: 100, bottom: 20 }  // Labels on left
} as const;

// ❌ DON'T use excessive margins
const BAD_MARGINS = { top: 50, right: 80, left: 100, bottom: 60 };  // Wasteful!

// ✅ DO use minimal margins
const GOOD_MARGINS = { top: 20, right: 30, left: 50, bottom: 30 };  // Efficient
```

### Data Density Rules

#### 1. Show More Data Points
```tsx
// ✅ GOOD: Shows 12 months of data efficiently
<BarChart height={350} data={monthlyData}>  // 12 data points

// ❌ BAD: Shows only 4 quarters with huge bars
<BarChart height={600} data={quarterlyData}>  // 4 data points - wasteful
```

#### 2. Use Appropriate Chart Heights
```typescript
// ✅ Appropriate heights based on data complexity
const getChartHeight = (dataLength: number) => {
  if (dataLength <= 5) return 250;    // Few points = shorter chart
  if (dataLength <= 12) return 350;   // Standard = medium height
  if (dataLength <= 24) return 400;   // More data = taller chart
  return 450;  // Maximum for readability
};

// ❌ NEVER use fixed 600px+ height for simple data
const BAD_HEIGHT = 800;  // Way too tall for 6 data points!
```

#### 3. Multi-Column Layouts for Efficiency
```tsx
// ✅ GOOD: Two charts side-by-side uses space well
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
  <Chart1 height={350} />
  <Chart2 height={350} />
</div>

// ❌ BAD: Stacking everything vertically wastes horizontal space
<div>
  <Chart1 height={600} />  // User has to scroll unnecessarily
  <Chart2 height={600} />
</div>
```

### No Colored Outlines Rule (NEW)

**Chart elements must NOT have colored borders or strokes.**

#### ❌ WRONG: Colored Outlines
```tsx
// BAD - Colored borders on bars
<div style={{
  backgroundColor: 'var(--color-ocean-600)',
  border: '1px solid var(--color-ocean-700)',  // ❌ Colored outline
}} />

// BAD - Colored stroke on SVG elements
<circle
  fill="var(--color-success-600)"
  stroke="var(--color-success-700)"  // ❌ Colored stroke
  strokeWidth="2"
/>

// BAD - Using Recharts with colored strokes
<Bar 
  dataKey="value"
  fill="var(--color-ocean-600)"
  stroke="var(--color-ocean-800)"  // ❌ Colored outline
  strokeWidth={1}
/>
```

#### ✅ CORRECT: No Outlines or White Only
```tsx
// BEST - No border at all
<div style={{
  backgroundColor: 'var(--color-ocean-600)',
  // No border property - clean!
}} />

// GOOD - White stroke for separation
<circle
  fill="var(--color-success-600)"
  stroke="var(--color-white)"  // ✅ White stroke OK
  strokeWidth="2"
/>

// GOOD - Semi-transparent white stroke
<circle
  fill="var(--color-ocean-600)"
  stroke="rgba(255, 255, 255, 0.3)"  // ✅ Subtle white stroke
  strokeWidth="1"
/>

// PERFECT - Recharts bar without stroke
<Bar 
  dataKey="value"
  fill="var(--color-ocean-600)"
  radius={[6, 6, 0, 0]}
  // No stroke property - perfect!
/>
```

**Rationale**: Colored outlines add visual clutter and reduce the clean, modern appearance of charts. They can also create accessibility issues with overlapping colors.

---

### Bar Chart Best Practices

```tsx
// ✅ PERFECT: Space-efficient bar chart with NO colored outlines
<ResponsiveContainer width="100%" height={350}>
  <BarChart 
    data={data}
    margin={{ top: 20, right: 30, left: 50, bottom: 30 }}
    barGap={4}
    barCategoryGap={8}
  >
    <CartesianGrid 
      strokeDasharray="3 3"
      stroke="var(--color-gray-200)"
      vertical={false}  // ✅ Remove vertical lines - cleaner
    />
    <XAxis 
      tick={{ fontSize: 12 }}
      height={40}  // ✅ Compact axis
    />
    <YAxis 
      tick={{ fontSize: 12 }}
      width={50}  // ✅ Narrow Y-axis
    />
    <Tooltip />
    <Bar 
      dataKey="value"
      fill="var(--color-ocean-600)"
      maxBarSize={60}  // ✅ Never wider than 60px
      radius={[6, 6, 0, 0]}
      // ✅ No stroke property - no colored outline!
    />
  </BarChart>
</ResponsiveContainer>
```

### Space Efficiency Checklist

When reviewing charts, verify:

- [ ] **Bar width** ≤ 60px maximum
- [ ] **Chart height** appropriate for data (250-450px)
- [ ] **Margins** are minimal but readable (20-50px)
- [ ] **No vertical grid lines** (removes clutter)
- [ ] **Compact axis labels** (12px font, tight spacing)
- [ ] **Data density** is maximized (shows all relevant points)
- [ ] **Multi-column layouts** used when showing multiple charts
- [ ] **No excessive whitespace** between elements
- [ ] **Responsive** - uses full available width
- [ ] **Scrolling avoided** - charts fit in viewport when possible

### Examples: Before & After

#### ❌ BEFORE: Wasteful Chart (500 lines of wasted space!)
```tsx
<BarChart width={800} height={800} margin={{ top: 80, right: 100, left: 120, bottom: 80 }}>
  <Bar dataKey="value" maxBarSize={200} barGap={50} />
</BarChart>
// Result: Giant bars, huge margins, wasted vertical space
```

#### ✅ AFTER: Efficient Chart
```tsx
<BarChart width={800} height={350} margin={{ top: 20, right: 30, left: 50, bottom: 30 }}>
  <Bar dataKey="value" maxBarSize={60} barGap={4} />
</BarChart>
// Result: Compact, readable, efficient use of space
```

---

## 📐 Chart Structure Standards

### Required Chart Elements

Every chart MUST include:

1. **Title** (Ocean 800, 18px, semibold)
2. **Axis Labels** (Ocean 700, 12px) with units (K, M, %)
3. **Tooltips** (on all data points) with formatted values
4. **Legend** (for multi-series charts)
5. **White Background** (pure white, no gradients)
6. **Loading State** (with spinner)
7. **Error State** (with retry option)
8. **No Data State** (with helpful message)

### Chart Container Template

**Preferred TailwindCSS Implementation:**
```tsx
<Card className="bg-white">
  <CardHeader>
    <CardTitle className="text-ocean-800 text-lg font-semibold">
      Chart Title
    </CardTitle>
  </CardHeader>
  <CardContent>
    {/* Loading, Error, No Data, or Chart */}
  </CardContent>
</Card>
```

---

## 💬 Tooltip Standards (MANDATORY)

### Requirement
**Every chart MUST have tooltips on ALL interactive data points.**

### Tooltip Structure

```typescript
const TOOLTIP_STYLE = {
  backgroundColor: 'var(--color-white)',
  border: `1px solid var(--color-gray-200)`,
  borderRadius: 'var(--space-2)',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  padding: 'var(--space-3)',
  minWidth: '200px'
} as const;

const TOOLTIP_TITLE_STYLE = {
  fontSize: 'var(--text-sm)',
  fontWeight: 'var(--font-semibold)',
  color: 'var(--color-ocean-800)',
  marginBottom: 'var(--space-2)'
} as const;

const TOOLTIP_VALUE_STYLE = {
  fontSize: 'var(--text-base)',
  fontWeight: 'var(--font-bold)',
  color: 'var(--color-ocean-600)'  // Match data point color
} as const;
```

### Tooltip Implementation Example

```tsx
const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div style={TOOLTIP_STYLE}>
      <p style={TOOLTIP_TITLE_STYLE}>
        {payload[0].payload.name}
      </p>
      {payload.map((entry: any, index: number) => (
        <div key={index} style={{ marginBottom: 'var(--space-1)' }}>
          <span style={{ 
            fontSize: 'var(--text-xs)', 
            color: 'var(--color-gray-600)' 
          }}>
            {entry.name}:
          </span>
          <span style={TOOLTIP_VALUE_STYLE}>
            {formatValue(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

// Apply to chart
<Tooltip content={<CustomTooltip />} />
```

### Tooltip Content Requirements

Tooltips must display:
- **Label/Name** - What data point is being shown
- **Formatted Value** - Currency ($125.4K), Percentage (45.7%), or Number (1.3M)
- **Context** - Additional info when helpful (e.g., "vs. last month")
- **Color Coding** - Values should match their visual representation

---

## 📊 Chart Type Guidelines

### Bar Charts

**Colors:**
- Single series: `var(--color-ocean-600)`
- Positive trends: `var(--color-success-600)`
- Negative trends: `var(--color-error-600)`
- Multi-series: Use CHART_PALETTE

**Configuration:**
```tsx
<Bar 
  dataKey="revenue"
  fill="var(--color-ocean-600)"
  radius={[6, 6, 0, 0]}  // Rounded top corners
  maxBarSize={60}
  background={{ fill: 'transparent' }}  // NO solid backgrounds
/>
```

### Line Charts

**Colors:**
- Primary line: `var(--color-ocean-600)`
- Secondary line: `var(--color-success-600)`
- Comparison line: `var(--color-gray-600)`

**Configuration:**
```tsx
<Line 
  dataKey="revenue"
  stroke="var(--color-ocean-600)"
  strokeWidth={2}
  type="monotone"
  dot={{ 
    r: 3, 
    fill: 'var(--color-ocean-600)',
    strokeWidth: 2,
    stroke: 'var(--color-white)'  // White outline for visibility
  }}
  activeDot={{ r: 5 }}
/>
```

### Pie/Donut Charts

**Colors:** Use full CHART_PALETTE for variety

**Configuration:**
```tsx
<Pie
  data={data}
  dataKey="value"
  nameKey="name"
  cx="50%"
  cy="50%"
  innerRadius={60}  // For donut
  outerRadius={80}
  paddingAngle={2}
  label
>
  {data.map((entry, index) => (
    <Cell 
      key={`cell-${index}`}
      fill={CHART_PALETTE[index % CHART_PALETTE.length]}
    />
  ))}
</Pie>
```

### Area Charts

**Colors:** Use fluorescent colors with LOW opacity for fills

```tsx
<Area
  dataKey="revenue"
  stroke="var(--color-ocean-600)"
  fill="var(--color-ocean-600)"
  fillOpacity={0.1}  // 10% opacity - NEVER solid
  strokeWidth={2}
/>
```

---

## 🎭 Axis & Grid Standards

### X-Axis Configuration

```tsx
<XAxis 
  dataKey="month"
  tick={{ 
    fontSize: 12,
    fill: 'var(--color-ocean-700)'  // Ocean 700 for axis text
  }}
  axisLine={{ stroke: 'var(--color-gray-200)' }}
  tickLine={{ stroke: 'var(--color-gray-200)' }}
  label={{ 
    value: 'Period', 
    position: 'insideBottom',
    offset: -10,
    style: {
      fontSize: 12,
      fill: 'var(--color-ocean-700)',
      fontWeight: 500
    }
  }}
/>
```

### Y-Axis Configuration

```tsx
<YAxis 
  tick={{ 
    fontSize: 12,
    fill: 'var(--color-ocean-700)'
  }}
  axisLine={{ stroke: 'var(--color-gray-200)' }}
  tickLine={{ stroke: 'var(--color-gray-200)' }}
  tickFormatter={(value) => formatCurrency(value)}  // $125K format
  label={{ 
    value: 'Revenue ($)', 
    angle: -90, 
    position: 'insideLeft',
    offset: 10,
    style: {
      fontSize: 12,
      fill: 'var(--color-ocean-700)',
      fontWeight: 500
    }
  }}
/>
```

### Grid Configuration

```tsx
<CartesianGrid 
  strokeDasharray="3 3"
  stroke="var(--color-gray-200)"
  vertical={false}  // Usually disable vertical lines
  opacity={0.5}
/>
```

---

## 🎨 Background & Surface Standards

### Chart Backgrounds (REQUIRED)

**All charts MUST have pure white backgrounds:**

```tsx
// Card/Container level
<Card style={{ backgroundColor: 'var(--color-white)' }}>
  <CardContent>
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data}>
        {/* Chart elements */}
      </BarChart>
    </ResponsiveContainer>
  </CardContent>
</Card>

// Recharts background (if needed)
<BarChart data={data}>
  <defs>
    <rect fill="var(--color-white)" />
  </defs>
</BarChart>
```

### ❌ Forbidden Backgrounds

**NEVER use:**
- Solid colors on chart elements (bars, areas)
- Gradients on chart backgrounds
- Dark backgrounds (#000, gray-900, etc.)
- Textured or patterned backgrounds

**Instead:**
- Pure white backgrounds
- Transparent or 5-15% opacity fills when needed
- Let data colors be the focus

---

## 📱 Responsive & Accessibility Standards

### Responsive Container

**Every chart MUST use ResponsiveContainer:**

```tsx
<ResponsiveContainer width="100%" height={400}>
  <BarChart data={data}>
    {/* Chart content */}
  </BarChart>
</ResponsiveContainer>
```

### Dynamic Height

For variable data sets:

```typescript
const chartHeight = Math.max(300, data.length * 40);

<ResponsiveContainer width="100%" height={chartHeight}>
```

### Font Size Requirements

**Minimum font sizes for accessibility:**
- Axis labels: 12px minimum
- Axis tick values: 12px minimum
- Tooltip text: 12px minimum (14px preferred)
- Chart titles: 18px minimum
- Legend text: 13px minimum

### Keyboard Navigation

All charts must support:
- Tab to focus on chart
- Arrow keys to navigate data points (when applicable)
- Enter/Space to trigger tooltip
- Escape to close tooltip

### ARIA Labels

```tsx
<div 
  role="region"
  aria-label="Revenue trend chart showing monthly data"
  tabIndex={0}
>
  <ResponsiveContainer>
    {/* Chart */}
  </ResponsiveContainer>
</div>
```

---

## 🚦 State Management (REQUIRED)

### Loading State

```tsx
const ChartLoading = ({ message = 'Loading chart data...' }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'var(--space-12)',
    background: 'var(--color-white)'
  }}>
    <div style={{
      width: '48px',
      height: '48px',
      border: '4px solid var(--color-gray-200)',
      borderTop: '4px solid var(--color-ocean-600)',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }} />
    <p style={{
      marginTop: 'var(--space-4)',
      fontSize: 'var(--text-sm)',
      color: 'var(--color-gray-600)'
    }}>
      {message}
    </p>
  </div>
);
```

### Error State

```tsx
const ChartError = ({ error, onRetry }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'var(--space-12)',
    background: 'var(--color-white)',
    textAlign: 'center'
  }}>
    <div style={{
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      backgroundColor: 'var(--color-error-50)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 'var(--space-4)'
    }}>
      {/* Error icon */}
    </div>
    <h3 style={{
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--font-semibold)',
      color: 'var(--color-ocean-800)',
      marginBottom: 'var(--space-2)'
    }}>
      Error Loading Chart
    </h3>
    <p style={{
      fontSize: 'var(--text-sm)',
      color: 'var(--color-gray-600)',
      marginBottom: 'var(--space-4)'
    }}>
      {error}
    </p>
    {onRetry && (
      <button onClick={onRetry}>
        Try Again
      </button>
    )}
  </div>
);
```

### No Data State

```tsx
const NoDataAvailable = ({ 
  title = 'No Data Available',
  message = 'No data found for the selected criteria.',
  suggestion = 'Try adjusting your filters.'
}) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'var(--space-12)',
    background: 'var(--color-white)',
    textAlign: 'center'
  }}>
    {/* Chart icon in gray */}
    <h3 style={{
      fontSize: 'var(--text-lg)',
      fontWeight: 'var(--font-semibold)',
      color: 'var(--color-ocean-800)',
      marginBottom: 'var(--space-2)'
    }}>
      {title}
    </h3>
    <p style={{
      fontSize: 'var(--text-sm)',
      color: 'var(--color-gray-600)'
    }}>
      {message}
    </p>
    <p style={{
      fontSize: 'var(--text-xs)',
      color: 'var(--color-gray-500)',
      marginTop: 'var(--space-2)'
    }}>
      {suggestion}
    </p>
  </div>
);
```

---

## 📋 Implementation Checklist

Use this checklist for every chart implementation:

### Pre-Implementation
- [ ] Review this document (CHART_DESIGN_STANDARDS.md)
- [ ] Check DESIGN_TOKENS_REFERENCE.md for available tokens
- [ ] Review similar charts in the codebase for patterns
- [ ] Confirm data structure and formatting requirements

### Visual Design
- [ ] **Title** uses Ocean 800 (`var(--color-ocean-800)`)
- [ ] **Data colors** use fluorescent 500-600 range
- [ ] **No black** elements (`#000000`, `rgb(0,0,0)`)
- [ ] **No colored outlines** on chart elements (bars, circles, areas)
- [ ] **White background** on chart container
- [ ] **No solid backgrounds** on chart elements (use opacity 0.05-0.15 if needed)
- [ ] All colors use design tokens (no hardcoded values)

### Semantic Color Usage (NEW)
- [ ] **Green** used for positive/good metrics (revenue growth, completed tasks, etc.)
- [ ] **Red** used for negative/bad metrics (losses, overdue items, failures, etc.)
- [ ] **Amber/Orange** used for warnings and caution items
- [ ] **Blue/Ocean** used for neutral/informational data
- [ ] **Color variety** - multiple colors used when data has different meanings
- [ ] **Meaningful colors** - colors match the semantic meaning of data

### Space Efficiency (NEW)
- [ ] **Bar width** ≤ 60px maximum (never wider)
- [ ] **Chart height** appropriate for data (250-450px, not 600px+)
- [ ] **Margins** are compact (20-50px, not 80-120px)
- [ ] **Bar gaps** minimal (4-8px between bars)
- [ ] **No vertical grid lines** (cleaner, less clutter)
- [ ] **Data density** maximized (shows all relevant data points)
- [ ] **Multi-column layouts** used when displaying multiple charts
- [ ] **No excessive whitespace** or wasted space
- [ ] **Chart fits viewport** without unnecessary scrolling

### Structure
- [ ] Tooltips present on ALL data points
- [ ] Axis labels with units (K, M, %)
- [ ] Legend for multi-series charts
- [ ] Proper axis configuration (Ocean 700 text, Gray 200 lines)
- [ ] Grid lines (Gray 200, dashed, no vertical)

### States
- [ ] Loading state with spinner
- [ ] Error state with retry option
- [ ] No data state with helpful message
- [ ] All states have white backgrounds

### Formatting
- [ ] Currency values: `$125.4K` format
- [ ] Percentages: `45.7%` format (1 decimal)
- [ ] Large numbers: `1.3M` format
- [ ] Consistent decimal places

### Responsive
- [ ] Uses ResponsiveContainer
- [ ] Minimum 12px font sizes
- [ ] Works on mobile, tablet, desktop
- [ ] Touch-friendly hover areas (min 44px)

### Accessibility
- [ ] Keyboard navigation supported
- [ ] ARIA labels present
- [ ] Color contrast meets WCAG 4.5:1
- [ ] Focus indicators visible

### Code Quality
- [ ] TypeScript types defined
- [ ] No hardcoded values (uses tokens)
- [ ] Reuses shared utilities
- [ ] Clean, documented code

---

## 🔍 Chart Audit Process

### Auditing Existing Charts

When auditing or updating existing charts:

1. **Visual Inspection**
   - Screenshot the chart
   - Check title color (must be Ocean 800)
   - Verify data colors (500-600 fluorescent range)
   - Confirm white background
   - Look for black elements (forbidden)

2. **Code Review**
   - Search for hardcoded colors (`#`, `rgb()`)
   - Verify design token usage
   - Check tooltip implementation
   - Review state handling (loading, error, no data)

3. **Interaction Testing**
   - Hover over all data points (tooltips must appear)
   - Test loading state
   - Test error state with retry
   - Test no data state
   - Verify keyboard navigation

4. **Responsive Testing**
   - Test on mobile (320px width)
   - Test on tablet (768px width)
   - Test on desktop (1920px width)
   - Check font size minimums

5. **Accessibility Testing**
   - Run axe DevTools
   - Test keyboard navigation
   - Verify ARIA labels
   - Check color contrast ratios

### Common Issues to Fix

| Issue | Fix |
|-------|-----|
| Black elements (`#000`) | Use `var(--color-ocean-800)` or `var(--color-gray-700)` |
| Hardcoded blue (`#3b82f6`) | Use `var(--color-ocean-600)` |
| Missing tooltips | Add tooltips to all data points |
| Gray title text | Change to `var(--color-ocean-800)` |
| Solid backgrounds on bars | Remove or set opacity to 0.1 |
| Non-white chart background | Set to `var(--color-white)` |
| Missing states | Add loading, error, no data components |
| No axis labels | Add labels with units |

---

## 📚 Quick Reference

### Essential Tokens

```css
/* Titles */
--color-ocean-800: rgb(7, 89, 133)

/* Data Colors (Fluorescent 600s) */
--color-ocean-600: rgb(2, 132, 199)
--color-success-600: rgb(22, 163, 74)
--color-error-600: rgb(220, 38, 38)
--color-warning-600: rgb(217, 119, 6)

/* Supporting */
--color-ocean-700: rgb(3, 105, 161)    /* Axis text */
--color-gray-200: rgb(229, 231, 235)   /* Grid, borders */
--color-gray-600: rgb(75, 85, 99)      /* Secondary text */
--color-white: rgb(255, 255, 255)      /* Backgrounds */
```

### Essential Imports

```typescript
import { 
  ResponsiveContainer,
  BarChart, Bar,
  LineChart, Line,
  PieChart, Pie,
  XAxis, YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
```

### Formatting Functions

```typescript
// Currency: $125.4K
const formatCurrency = (value: number): string => {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
  return `$${value}`;
};

// Percentage: 45.7%
const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

// Number: 1.3M
const formatNumber = (value: number): string => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return `${value}`;
};
```

---

## 🔗 Related Documentation

- **Primary Reference**: `DESIGN_TOKENS_REFERENCE.md` - All design tokens
- **Component Catalog**: `AVAILABLE_COMPONENTS_CATALOG.md` - Reusable components
- **Architecture**: `ENHANCED_MODULAR_ARCHITECTURE.md` - Project structure
- **Feature-Specific**: `src/features/opportunity/utils/CHART_UTILITIES_GUIDE.md` - Opportunity charts

---

## ✅ Summary

### Golden Rules
1. ✅ **Titles** = Ocean 800
2. ✅ **Data** = Fluorescent 500-600 colors
3. ✅ **Backgrounds** = Pure white
4. ✅ **Tooltips** = On every data point
5. ✅ **No Black** = Use ocean/gray instead
6. ✅ **Design Tokens** = Always, no hardcoded values

### Before You Ship
- [ ] Title is Ocean 800
- [ ] Colors are fluorescent 500-600 range
- [ ] Background is white
- [ ] Tooltips work on all data points
- [ ] No black elements anywhere
- [ ] All states implemented (loading, error, no data)
- [ ] Responsive on all screen sizes
- [ ] Accessible (keyboard, ARIA, contrast)

---

**Questions or Issues?**  
Refer to `DESIGN_TOKENS_REFERENCE.md` for token definitions or review existing chart implementations in `src/features/opportunity/components/`.

---

**Remember**: Consistent, accessible, beautiful charts create trust and delight users. Follow these standards every time.

**Last Updated**: November 3, 2025  
**Maintained By**: Design System Team

