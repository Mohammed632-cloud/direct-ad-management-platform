# 🔍 Industry Gap Analysis: Reports & Analytics

**Page Analyzed:** Reporting & Analytics (`/reporting`)  
**Module:** Direct Ad Management – Reporting  
**Benchmark:** Google Ad Manager  
**Date:** January 28, 2026  

---

## 📊 Summary Scorecard

| Category | Your Score | Google Ad Manager | Gap |
|----------|-----------|-------------------|-----|
| Core metrics (impressions, clicks, CTR) | 8/10 | 10/10 | Revenue/eCPM missing |
| Dimensions & segmentation | 5/10 | 10/10 | No device, geo, creative, line item |
| Date & time flexibility | 4/10 | 9/10 | No presets, week/quarter; no timezone |
| Data visualization | 5/10 | 9/10 | Bar-only; no real charts, no drill-down |
| Export & sharing | 3/10 | 9/10 | CSV only; no Excel/PDF, no scheduling |
| Report customization | 3/10 | 10/10 | No custom builder, templates, or saved reports |
| Revenue & yield metrics | 0/10 | 10/10 | No revenue, eCPM, fill rate |
| Automation & scheduling | 0/10 | 8/10 | No scheduled or shared reports |

**Overall completeness:** ~40% vs Google Ad Manager for publisher/ad-manager reporting.

---

## ✅ Current Strengths

1. **Clear information architecture**
   - Single Reporting page with Overview / By Campaign / By Ad Unit / By Advertiser.
   - Matches common “breakdown by dimension” mental model.

2. **Core delivery metrics**
   - Impressions, clicks, and CTR are present and aggregated correctly.
   - Breakdowns by campaign, zone (ad unit), and advertiser are useful for sales and ops.

3. **Filtering**
   - Date range (start/end) and filters for Campaign and Ad Unit reduce noise and support focused analysis.

4. **Export**
   - CSV export with date range in filename supports basic data extraction.

5. **Empty and loading states**
   - Loading spinner and “No Data Available” with guidance improve UX when there’s no data.

6. **Brand alignment**
   - Uses ocean palette and layout consistent with the rest of the app.

---

## ❌ Missing Functionality (Prioritized)

### 🔴 CRITICAL GAPS (Do First)

#### 1. Revenue and eCPM metrics

**Why critical:** Revenue and yield are the main business outcomes for ad managers. Without them, reporting cannot support pricing, forecasting, or publisher conversations.

**Industry standard:** Google Ad Manager exposes Ad server total revenue, Ad server average eCPM, Total revenue, Total average eCPM, and CPM/CPC/CPD breakdowns.

**User impact:** Users cannot answer “How much did we make?” or “What’s our eCPM by campaign/unit?”

**Effort estimate:** 3–5 days (backend: revenue/eCPM in metrics API; frontend: new metric cards and table columns).

**Implementation plan:**
1. Extend backend metrics (or `directMetrics` resolver) to include revenue and eCPM (and optionally CPM/CPC) where data exists.
2. Add `revenue` and `ecpm` (and optional `cpm`, `cpc`) to the GraphQL `directMetrics` type and query.
3. In `DirectAnalytics.tsx`, add aggregate “Total Revenue” and “Average eCPM” cards.
4. Add Revenue and eCPM columns to Campaign, Ad Unit, and Advertiser tables.
5. Include revenue/eCPM in CSV export.

**Design tokens:** Use `var(--color-success-600)` or `var(--color-ocean-600)` for revenue; follow `DESIGN_TOKENS_REFERENCE.md` for typography and spacing.

**Files to modify:**
- Backend: resolver/schema for `directMetrics` (add revenue, eCPM).
- `frontend/src/components/direct-ads/DirectAnalytics.tsx` – metric cards, tables, CSV.

---

#### 2. Date presets and better date UX

**Why critical:** “Last 7 days”, “Last 30 days”, “This month” are standard; they reduce friction and errors. You already have `datePreset` state but it’s not wired to the UI.

**Industry standard:** Ad Manager supports week, quarter, month, and custom range; all in publisher timezone.

**User impact:** Every report run requires manual date picking; no one-click “last 30 days” or “this month.”

**Effort estimate:** 0.5–1 day.

**Implementation plan:**
1. Add a preset control (e.g. tabs or dropdown): Today, Last 7 days, Last 30 days, This month, Custom.
2. On preset change, set `dateRange.start` and `dateRange.end` accordingly; when “Custom” is selected, show the existing date inputs.
3. Ensure the metrics query uses the same range (you already pass `dateRange`).

**Code pattern:**
```tsx
// Preset buttons above or beside date inputs
const presets = [
  { id: 'last7', label: 'Last 7 days', getRange: () => ({ start: subtractDays(7), end: today }) },
  { id: 'last30', label: 'Last 30 days', getRange: () => ({ start: subtractDays(30), end: today }) },
  { id: 'thisMonth', label: 'This month', getRange: () => ({ start: firstOfMonth(), end: today }) },
  { id: 'custom', label: 'Custom', getRange: null },
];
```

**Files to modify:**
- `frontend/src/components/direct-ads/DirectAnalytics.tsx` – filters section.

---

#### 3. Real time-series chart (line/area, not only bars)

**Why critical:** Trends over time are best read from a line or area chart. Your current “Performance Over Time” is a list of horizontal bars, which is harder to scan.

**Industry standard:** Ad Manager and similar tools use line/area charts for impressions, clicks, revenue over time, often with comparison to prior period.

**User impact:** Harder to spot trends, peaks, and drops at a glance.

**Effort estimate:** 1–2 days (add Recharts or existing chart lib; one main chart).

**Implementation plan:**
1. Use your existing chart stack (e.g. Recharts) and `CHART_DESIGN_STANDARDS.md` (Tailwind + design tokens).
2. Replace or supplement the bar list with a single time-series chart: X = date, Y = impressions (and optionally clicks or revenue).
3. Reuse `timeSeriesData`; ensure dates are sorted and formatted per chart standards.
4. Add tooltips for every point (required by your chart standards).

**Design tokens:** `var(--color-ocean-600)`, `var(--color-gray-200)`; white background; see `CHART_DESIGN_STANDARDS.md`.

**Files to modify:**
- `frontend/src/components/direct-ads/DirectAnalytics.tsx` – Overview tab “Performance Over Time” block.
- If you introduce a shared chart component: `frontend/src/shared/components/ui/` (e.g. `TimeSeriesChart.tsx`).

---

### 🟡 IMPORTANT GAPS (Plan Next)

#### 4. Export to Excel and PDF

**Why important:** Finance and leadership often want Excel for further analysis and PDF for presentations. CSV alone is limiting.

**Industry standard:** Ad Manager supports Excel and CSV; many tools also offer PDF for dashboards.

**Effort estimate:** 1–2 days (e.g. xlsx + a simple PDF export or print-to-PDF).

**Implementation plan:**
1. Add “Export Excel” using a library such as `xlsx` (same data as CSV).
2. Add “Export PDF” or “Print report” (window.print with a print-friendly layout, or a PDF lib for a summary page).
3. Keep “Export CSV” as is.

**Files to modify:**
- `frontend/src/components/direct-ads/DirectAnalytics.tsx` – header actions; optional shared `useReportExport` hook.

---

#### 5. Period-over-period comparison (e.g. vs previous period)

**Why important:** “Up or down vs last week/month?” is the first question for many users. You compute `previousStart`/`previousEnd` but don’t use them.

**Industry standard:** Ad Manager and analytics tools show current period vs previous period (e.g. % change) on key metrics.

**Effort estimate:** 1 day.

**Implementation plan:**
1. Fetch or compute metrics for the previous period (same length as selected range) using existing `previousStart`/`previousEnd`.
2. Show delta and % change on the main KPI cards (e.g. “Impressions +12% vs prior period”).
3. Optional: add a small trend indicator (e.g. up/down arrow + color) using success/warning/error tokens.

**Files to modify:**
- `frontend/src/components/direct-ads/DirectAnalytics.tsx` – aggregate metrics and KPI cards; backend if you need a separate previous-period query.

---

#### 6. Device and geography dimensions

**Why important:** “Performance on mobile vs desktop” and “Which regions perform best?” are standard segmentation needs.

**Industry standard:** Ad Manager has Device (Desktop, Mobile Web, Mobile App, Tablet) and Geography (Country, Region, City, etc.).

**User impact:** No way to optimize or sell by device or region.

**Effort estimate:** 3–5 days (backend: device/geo in tracking and in metrics; frontend: dimension selector and breakdown tables/charts).

**Implementation plan:**
1. Backend: Ensure metrics (or raw events) include device and country/region; add to `directMetrics` (or equivalent) schema and resolver.
2. Frontend: Add optional “Device” and “Geography” filters; add “By Device” and “By Geography” breakdown views or columns.
3. Reuse existing table/chart patterns; keep dimension count manageable (e.g. top 10 + “Other”).

**Files to modify:**
- Backend: metrics schema, resolvers, and any ETL/aggregation.
- `frontend/src/components/direct-ads/DirectAnalytics.tsx` – filters and views.

---

#### 7. Creative and line-item dimensions

**Why important:** Sales and ops need to see performance by creative and by order/line item for optimization and reporting to advertisers.

**Industry standard:** Ad Manager reports by Line item, Order, Creative, Creative size.

**Effort estimate:** 2–4 days (depends on whether creative/order/line item are already in your data model).

**Implementation plan:**
1. Expose creative and line item (and order if applicable) in metrics API and GraphQL.
2. Add “By Creative” and “By Line Item” (and optionally “By Order”) tabs or table columns.
3. Reuse existing aggregation pattern (e.g. `campaignMetrics`-style grouping).

**Files to modify:**
- Backend: schema and resolvers.
- `frontend/src/components/direct-ads/DirectAnalytics.tsx` – tabs and tables.

---

### 🟢 ENHANCEMENT GAPS (Consider Later)

#### 8. Scheduled and shared reports

**Industry standard:** Ad Manager allows scheduling (e.g. daily/weekly) and sharing (email, drive) of report results.

**Effort estimate:** 5–8 days (backend jobs, email or storage integration, UI for schedule and recipients).

---

#### 9. Report templates and saved reports

**Industry standard:** Predefined templates (e.g. “Publisher summary”, “Campaign delivery”) and user-saved report configs (filters, dimensions, metrics).

**Effort estimate:** 3–5 days (templates as config; saved reports as user preferences or stored configs).

---

#### 10. Viewability and advanced metrics (Active View–style)

**Industry standard:** Ad Manager offers Active View (viewable impressions, % measurable, % viewable) and MRC-accredited metrics.

**Effort estimate:** High (requires viewability measurement in ad serving and new metrics pipeline). Only consider if you have or plan viewability collection.

---

#### 11. Unfilled impressions and fill rate

**Industry standard:** Ad Manager reports Unfilled impressions, Total ad requests, Total fill rate (impressions / requests).

**User impact:** Helps diagnose inventory and demand issues.

**Effort estimate:** 2–3 days if ad requests and unfilled events are already available in your system.

---

#### 12. Interactive reports / custom report builder

**Industry standard:** Ad Manager is moving to “Interactive reports” with flexible dimension/metric selection and on-the-fly breakdowns.

**Effort estimate:** 2–4 weeks for a minimal builder (select dimensions, metrics, filters; run and export).

---

## 🏗️ Implementation Roadmap

### Phase 1: Foundation (Weeks 1–2)

**Goal:** Align with minimum expectations of an ad-manager-style report (revenue, dates, readability).

- [ ] Add revenue and eCPM to backend and frontend (Critical #1).
- [ ] Implement date presets and wire to date range (Critical #2).
- [ ] Replace or add a real time-series line/area chart (Critical #3).
- [ ] Add period-over-period comparison on main KPIs (Important #5).

**Success metrics:**  
Users can see revenue and eCPM; can run “Last 30 days” in one click; can read trends from a chart; can see “vs prior period” on key numbers.

---

### Phase 2: Export and segmentation (Weeks 3–4)

**Goal:** Better export and more dimensions.

- [ ] Export to Excel and PDF (Important #4).
- [ ] Add Device and Geography dimensions (Important #6) if data exists.
- [ ] Add Creative and Line Item dimensions (Important #7) if data exists.

**Success metrics:**  
Reports can be shared in Excel/PDF; performance can be analyzed by device and region (and creative/line item where supported).

---

### Phase 3: Automation and polish (Weeks 5–6)

**Goal:** Scheduling, templates, and UX polish.

- [ ] Scheduled and shared reports (Enhancement #8).
- [ ] Predefined report templates (Enhancement #9).
- [ ] Unfilled impressions and fill rate (Enhancement #11) if data is available.
- [ ] Accessibility and mobile pass; any remaining chart/table polish.

**Success metrics:**  
Key reports can be scheduled and shared; templates reduce setup time; fill rate visible where applicable.

---

## 🎨 Design Considerations

- **Charts:** Follow `CHART_DESIGN_STANDARDS.md` – Tailwind + design tokens; no hardcoded colors; tooltips on every data point; white background.
- **Metrics cards:** Use existing ocean/success semantic colors; add subtle trend (e.g. up/down) when period comparison is shown.
- **Tables:** Keep header labels and alignment consistent with current Campaign/Ad Unit/Advertiser tables; add Revenue and eCPM columns with right-align and sensible formatting (e.g. currency, 2 decimals for eCPM).
- **Filters:** Group date presets and date range in one block; keep Campaign and Ad Unit filters; add Device/Geography only when backend supports them.
- Reuse components from `src/shared/components/ui/` where possible (e.g. `CustomDateRangePicker`, `Card`); avoid new one-off components if a shared one exists.

---

## 🔄 Integration with Your Stack

- **Data:** Keep using `directMetrics` (and existing campaigns/zones queries); extend schema and resolvers for revenue, eCPM, and new dimensions (device, geo, creative, line item) when needed.
- **State:** Keep filter state in `DirectAnalytics`; consider URL query params for date range and preset so “share link” preserves view (optional in Phase 2).
- **Design system:** Use only design tokens and Tailwind; no hardcoded colors/spacing. See `DESIGN_TOKENS_REFERENCE.md` and `CHART_DESIGN_STANDARDS.md`.
- **Feature layout:** If you split reporting into a feature module later, use `src/features/reporting/` with components, hooks, and types; keep the page thin and delegate to feature components.

---

## 📈 Success Metrics to Track

**Right after Phase 1:**  
- Use of date presets (e.g. % of report runs with “Last 7” or “Last 30”).  
- Use of new revenue/eCPM cards and columns.  
- Any support or feedback related to “can’t see revenue” or “hard to see trends.”

**30–90 days:**  
- Export usage (CSV vs Excel vs PDF once available).  
- Time spent on Reporting page (goal: efficient answers).  
- Feature requests for new dimensions or scheduled reports.

---

## 🚀 Quick Wins (< 1 day each)

1. **Date presets** – Wire existing `datePreset` state to UI (Last 7, Last 30, This month, Custom).  
2. **Period comparison** – Use existing `previousStart`/`previousEnd` to show “vs prior period” and % change on the 4 main KPI cards.  
3. **CSV filename** – Include preset or range label in export filename (e.g. `ad-metrics-last30-2026-01-28.csv`) for clarity.  
4. **Table sort** – Add sortable column headers on Campaign/Ad Unit/Advertiser tables (client-side sort on current page).  
5. **Refresh on preset change** – Ensure changing date preset triggers a refetch (you may already do this via `dateRange` in query vars).

---

## 📚 Reference: Google Ad Manager (Summary)

- **Report types:** Historical (and moving to Interactive reports); week/quarter/month/custom; publisher timezone.
- **Dimensions:** Date, Week, Month, Ad unit, Placement, Line item, Order, Creative, Geography, Device, Audience, and more (many categories).
- **Metrics:** Impressions, Clicks, CTR, Revenue, eCPM, CPC; Active View (viewable, % measurable); Video (starts, quartiles, completion, VTR); Rich Media; Unfilled impressions; Fill rate; and 100+ more.
- **Features:** Schedule and share; predefined templates; export Excel + CSV; large report export; best practice to keep dimensions ≤10 and break very large reports.

Your current page already covers the “core delivery” slice (impressions, clicks, CTR by campaign/unit/advertiser). Closing the gaps above will move you toward parity with Google Ad Manager for day-to-day reporting and export, while staying within your architecture and design system.
