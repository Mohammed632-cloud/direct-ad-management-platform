---
name: gap-analysis-module
description: Perform comprehensive gap analysis across an entire module, page by page
---

# 🔬 Automated Module Gap Analysis

Performs **automated gap analysis across ALL pages in a module**, generating a comprehensive improvement roadmap with prioritized features to add.

---

## 🎯 What This Command Does

1. **Discovers All Routes** - Finds every page in the target module
2. **Analyzes Each Page** - Runs gap analysis against industry standards
3. **Aggregates Results** - Combines all gaps into prioritized backlog
4. **Creates Implementation Plan** - Phase-by-phase roadmap for the entire module
5. **Generates Missing Features** - Provides code patterns for each gap
6. **Tracks Progress** - Creates checkable todo list for implementation

---

## 📋 Supported Modules

| Module Input | Routes Covered | Industry Benchmarks |
|--------------|----------------|---------------------|
| `subscription-management`, `chargebrite` | `/chargebrite/*`, `/subscription-*` | Stripe, Chargebee, Recurly, Zuora |
| `subscription-portal`, `portal` | `/portal/*` | Stripe Customer Portal, Chargebee Self-Service |
| `classified-ads`, `classifieds` | `/classified-ads/*` | Craigslist, Facebook Marketplace, OLX |
| `events` | `/events/*` | Eventbrite, Cvent, Bizzabo, Hopin |
| `products` | `/products/*` | Shopify, WooCommerce, BigCommerce |
| `project-management`, `pm` | `/project-management/*` | Jira, Asana, Monday.com, Linear |
| `lead-generation`, `leads` | `/lead-generation/*` | HubSpot, Salesforce, Pipedrive |
| `analytics` | `/analytics/*` | Google Analytics, Mixpanel, Amplitude |
| `sponsorships` | `/sponsorships/*` | SponsorUnited, OpenSponsorship |
| `competitive-tracking` | `/competitive-tracking/*` | Klue, Crayon, Kompyte |

---

## 🚀 Usage

### Basic Usage

```
/gap-analysis-module <module-name>
```

Examples:

```
/gap-analysis-module subscription-management
/gap-analysis-module classified-ads
/gap-analysis-module events
```

### With Options

```
/gap-analysis-module chargebrite --focus=critical
/gap-analysis-module classified-ads --limit=10
/gap-analysis-module events --include-quick-wins
```

---

## 📊 Output Format

### Phase 1: Discovery Report

```
╔═══════════════════════════════════════════════════════════════╗
║     MODULE GAP ANALYSIS - [Module Name]                       ║
╚═══════════════════════════════════════════════════════════════╝

📍 Module: [Module Name]
📋 Pages Found: [N pages]
🎯 Industry Benchmarks: [Leaders]
📅 Analysis Date: [Date]

┌─────────────────────────────────────────────────────────────┐
│ PAGES TO ANALYZE                                             │
├─────────────────────────────────────────────────────────────┤
│  1. /module/page-1       - [Page Description]               │
│  2. /module/page-2       - [Page Description]               │
│  3. /module/page-3/:id   - [Page Description]               │
│  ...                                                         │
└─────────────────────────────────────────────────────────────┘

Starting analysis...
```

### Phase 2: Page-by-Page Analysis

For each page, the AI will:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[1/N] ANALYZING: /module/page-name
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Current State:
  ✅ Feature A - Working well
  ✅ Feature B - Implemented
  ⚠️  Feature C - Incomplete
  ❌ Feature D - Missing
  ❌ Feature E - Missing

Gaps Found: 3
  🔴 Critical: 1
  🟡 Important: 1
  🟢 Enhancement: 1

Page Score: 7/10 vs Industry: 10/10 (30% gap)
```

### Phase 3: Module-Wide Summary

```
════════════════════════════════════════════════════════════════
📊 MODULE GAP ANALYSIS SUMMARY
════════════════════════════════════════════════════════════════

MODULE SCORECARD
┌──────────────────────────────────────────────────────────────┐
│ Category          │ Your Score │ Industry │ Gap    │ Status │
├──────────────────────────────────────────────────────────────┤
│ Core Features     │   72%      │  100%    │ -28%   │ 🔴     │
│ UX Quality        │   65%      │   95%    │ -30%   │ 🔴     │
│ Automation        │   45%      │   90%    │ -45%   │ 🔴     │
│ Integrations      │   30%      │   85%    │ -55%   │ 🔴     │
│ Analytics         │   50%      │   95%    │ -45%   │ 🔴     │
├──────────────────────────────────────────────────────────────┤
│ OVERALL           │   52%      │   93%    │ -41%   │        │
└──────────────────────────────────────────────────────────────┘

TOTAL GAPS FOUND: [N]
  🔴 Critical:    [X] gaps (must fix)
  🟡 Important:   [Y] gaps (should fix)
  🟢 Enhancement: [Z] gaps (nice to have)

EFFORT ESTIMATE:
  Critical gaps:    ~[X] hours
  Important gaps:   ~[Y] hours
  Enhancements:     ~[Z] hours
  ─────────────────────────
  Total:            ~[N] hours (~[W] weeks)
```

### Phase 4: Prioritized Feature Backlog

```
════════════════════════════════════════════════════════════════
📋 PRIORITIZED FEATURE BACKLOG
════════════════════════════════════════════════════════════════

🔴 CRITICAL FEATURES (Do First - [N] items)
────────────────────────────────────────────

1. [FEATURE-001] Dunning Management
   ├─ Page: /chargebrite/subscriptions
   ├─ Why: 23% of payments fail, no automatic retry
   ├─ Effort: 8-12 hours
   ├─ Impact: High (reduces churn by ~15%)
   └─ Files: src/features/subscription-management/...

2. [FEATURE-002] Proration Support
   ├─ Page: /chargebrite/subscriptions/:id
   ├─ Why: Users can't upgrade/downgrade mid-cycle
   ├─ Effort: 6-10 hours
   ├─ Impact: High (reduces support tickets 40%)
   └─ Files: src/features/subscription-management/...

... (all critical features)

🟡 IMPORTANT FEATURES (Plan Next - [N] items)
─────────────────────────────────────────────

3. [FEATURE-003] Customer Self-Service Portal
   ├─ Page: /portal/*
   ├─ Why: All admin-managed, customers want self-service
   ├─ Effort: 15-20 hours
   ├─ Impact: Medium (reduces support load 30%)
   └─ Files: src/features/subscription-portal/...

... (all important features)

🟢 ENHANCEMENT FEATURES (Consider Later - [N] items)
────────────────────────────────────────────────────

... (all enhancements)
```

### Phase 5: Implementation Roadmap

```
════════════════════════════════════════════════════════════════
🗺️ IMPLEMENTATION ROADMAP
════════════════════════════════════════════════════════════════

PHASE 1: FOUNDATION (Week 1-2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Goal: Fix critical blocking issues

Sprint 1 (Week 1):
  □ [FEATURE-001] Dunning Management (8h)
  □ [FEATURE-002] Proration Quick Win (4h)
  □ [QUICK-001] Email notifications (2h)
  
Sprint 2 (Week 2):
  □ [FEATURE-002] Complete proration (6h)
  □ [FEATURE-003] Usage billing quick win (4h)
  □ [QUICK-002] Status badges (1h)

Success Metrics:
  • Payment recovery rate: baseline → +15%
  • Support tickets: baseline → -30%
  • User complaints: baseline → -50%

PHASE 2: ENHANCEMENT (Week 3-4)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Goal: Improve UX and add important features

Sprint 3 (Week 3):
  □ [FEATURE-004] Customer portal (12h)
  □ [FEATURE-005] Subscription analytics (8h)

Sprint 4 (Week 4):
  □ [FEATURE-006] Advanced filters (4h)
  □ [FEATURE-007] Bulk operations (6h)

Success Metrics:
  • Feature parity: 52% → 80%
  • User satisfaction: baseline → +25%

PHASE 3: POLISH (Week 5-6)
━━━━━━━━━━━━━━━━━━━━━━━━━━
Goal: Add competitive advantages

Sprint 5-6:
  □ [FEATURE-008] Multi-currency (10h)
  □ [FEATURE-009] Revenue forecasting (12h)
  □ [FEATURE-010] Churn prediction (15h)

Success Metrics:
  • Feature parity: 80% → 95%
  • Industry competitiveness: Strong
```

### Phase 6: Quick Wins List

```
════════════════════════════════════════════════════════════════
⚡ QUICK WINS (< 4 hours each)
════════════════════════════════════════════════════════════════

Implement these immediately for fast improvements:

1. [QUICK-001] Add email notifications (2h)
   Page: /chargebrite/subscriptions
   What: Send email on subscription status changes
   Why: Users don't know when things change
   How: Use existing email service + event hooks

2. [QUICK-002] Status badges with tooltips (1h)
   Page: All subscription pages
   What: Add semantic status badges
   Why: Visual status unclear
   How: Use existing Badge component

3. [QUICK-003] Advanced table filters (3h)
   Page: /chargebrite/subscriptions
   What: Filter by status, plan, date range
   Why: Hard to find specific subscriptions
   How: Use existing AdvancedFilterBar component

... (all quick wins)

Total Quick Wins: [N]
Total Effort: [X] hours
Impact: High visibility improvements in ~1 day
```

---

## 🔄 Workflow

### Step 1: Specify Module

When you run `/gap-analysis-module`, specify:
- Module name (e.g., `subscription-management`)
- Optional focus area (e.g., `--focus=critical`)
- Optional page limit (e.g., `--limit=5`)

### Step 2: AI Route Discovery

The AI will:
1. Read the codebase to find all routes for the module
2. Identify page components and their locations
3. Generate list of pages to analyze
4. Request confirmation before proceeding

### Step 3: Page-by-Page Analysis

For each page, the AI:
1. Reads the page component code
2. Identifies implemented features
3. Compares to industry standards
4. Scores the page
5. Lists specific gaps
6. Moves to next page

### Step 4: Aggregation

After all pages:
1. Combines all gaps
2. Removes duplicates
3. Prioritizes by impact/effort
4. Creates unified backlog

### Step 5: Roadmap Generation

The AI creates:
1. Phase-by-phase implementation plan
2. Sprint breakdown with effort estimates
3. Success metrics for each phase
4. Dependencies and ordering

### Step 6: Implementation Mode (Optional)

If requested, the AI can:
1. Start implementing quick wins immediately
2. Create feature branches
3. Generate code for each gap
4. Run tests after implementation

---

## 💡 Usage Examples

### Example 1: Full Module Analysis

```
User: /gap-analysis-module subscription-management

AI: Starting module-wide gap analysis for Subscription Management...

📍 Discovering routes for: subscription-management
📋 Found 24 pages to analyze

Pages:
  1. /chargebrite/subscriptions
  2. /chargebrite/subscriptions/:id
  3. /chargebrite/plans
  4. /chargebrite/plans/:id
  5. /chargebrite/invoices
  ...

Proceed with analysis of all 24 pages? (This may take 15-20 minutes)

User: Yes, proceed

AI: [Analyzes each page, generates comprehensive report]
```

### Example 2: Critical Gaps Only

```
User: /gap-analysis-module classified-ads --focus=critical

AI: Analyzing classified-ads module for CRITICAL gaps only...

[Faster analysis, only identifies blocking issues]

Found 8 critical gaps across 15 pages:
1. No payment verification on checkout
2. Missing ad expiration management
3. No image optimization
...
```

### Example 3: Limited Analysis + Implementation

```
User: /gap-analysis-module events --limit=5 --implement

AI: Analyzing first 5 event pages, will implement quick wins...

[Analyzes 5 pages]
[Identifies 3 quick wins]
[Implements quick wins]

✅ Implemented:
  - Status badges on EventListPage
  - Tooltip improvements on EventDetailPage
  - Filter enhancement on EventsPage
```

---

## 🎯 Best Practices

### ✅ DO

1. **Start with one module** - Don't try to analyze everything at once
2. **Use --limit for large modules** - Test the workflow first
3. **Review before implementing** - Check the prioritization makes sense
4. **Implement in phases** - Don't try to fix everything at once
5. **Track metrics** - Measure before/after for each phase
6. **Check existing components** - Use `src/shared/components/ui/` first

### ❌ DON'T

1. **Skip the review** - Always check the gap analysis before implementing
2. **Implement enhancements first** - Fix critical gaps before polish
3. **Ignore effort estimates** - They're based on real complexity
4. **Create new components** - Without checking existing design system
5. **Use hardcoded values** - Always use design tokens
6. **Skip testing** - Test each implementation before moving on

---

## 🔧 Options Reference

| Option | Description | Default |
|--------|-------------|---------|
| `--focus=critical` | Only analyze critical gaps | All gaps |
| `--focus=important` | Critical + important gaps | All gaps |
| `--limit=N` | Only analyze first N pages | All pages |
| `--include-quick-wins` | Highlight quick wins separately | Included |
| `--implement` | Start implementing after analysis | Analysis only |
| `--export=json` | Export results as JSON | Markdown only |
| `--compare=competitor` | Focus comparison on specific competitor | All benchmarks |

---

## 📊 Metrics Tracking

### Before Analysis

Document current state:
- Feature completeness percentage
- User satisfaction scores
- Support ticket volume
- Conversion rates
- Performance metrics

### After Each Phase

Track improvements:
- Features added
- Effort spent vs estimated
- User feedback
- Metric changes

### Final Assessment

Compare:
- Starting score vs final score
- Industry parity percentage
- ROI of implementation effort

---

## 🔄 Iterative Analysis

### First Pass (Strategic)

```
/gap-analysis-module subscription-management

→ Get overview of all gaps
→ Create high-level roadmap
→ Identify quick wins
```

### Second Pass (After Phase 1)

```
/gap-analysis-module subscription-management

→ Re-score after implementing Phase 1
→ Validate improvements
→ Adjust Phase 2 priorities
```

### Third Pass (After Phase 2)

```
/gap-analysis-module subscription-management

→ Measure progress
→ Identify remaining gaps
→ Plan Phase 3
```

---

## 📚 Related Commands

- `/gap-analysis` - Single page analysis (detailed)
- `/component-review` - Check component existence
- `/audit-component` - Audit component quality
- `/fix-module-page-bugs` - Fix runtime errors
- `/pre-flight-check` - Verify standards

---

## 🎯 Module-Specific Industry Benchmarks

### Subscription Management

**Leaders:** Stripe Billing, Chargebee, Recurly, Zuora

**Expected Features:**
- Subscription lifecycle (create, pause, cancel, resume)
- Billing cycles (monthly, annual, custom)
- Proration & mid-cycle changes
- Dunning management (failed payment retry)
- Usage-based billing
- Multi-currency
- Tax calculation
- Analytics & metrics
- Trial management
- Coupon system
- Customer portal
- Webhook events
- Revenue recognition

### Classified Ads

**Leaders:** Craigslist, Facebook Marketplace, OLX, eBay Classifieds

**Expected Features:**
- Ad posting & management
- Category hierarchy
- Location-based search
- Featured/promoted ads
- Ad expiration & renewal
- Multi-image uploads
- Saved searches
- Favorite ads
- Messaging system
- Ad reporting/flagging
- Pricing tiers
- Ad analytics
- Social sharing
- Seller ratings

### Events

**Leaders:** Eventbrite, Cvent, Bizzabo, Hopin

**Expected Features:**
- Event creation & management
- Multi-ticket types
- Early bird pricing
- Group registration
- Waitlist management
- QR code check-in
- Attendee management
- Seating assignments
- Calendar integration
- Email reminders
- Event analytics
- Speaker management
- Sponsor management
- Virtual/hybrid support

---

## 🚀 Getting Started

**Ready to analyze your module?**

```
/gap-analysis-module <module-name>
```

The AI will guide you through:
1. Route discovery
2. Page-by-page analysis
3. Gap prioritization
4. Implementation roadmap
5. Optional: Quick win implementation

**Time:** 15-30 minutes depending on module size
**Output:** Complete strategic roadmap with code patterns
**Value:** Months of planning compressed into actionable sprints

---

**Transform your entire module to industry standards!** 🚀





