# 🎯 Strategic Planning & Analysis Commands

Quick reference for high-level analysis and planning commands in Cursor.

---

## 🔍 Analysis & Planning Commands

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   STRATEGIC ANALYSIS COMMANDS                           │
└─────────────────────────────────────────────────────────────────────────┘

🔍 /gap-analysis              🎯 Compare to industry leaders (10-15 min)
   → Identify missing features
   → Benchmark against competitors
   → Get prioritized implementation plan
   → Receive code examples

🔬 /gap-analysis-module       🎯 Analyze ENTIRE module (15-30 min) ⭐ NEW
   → Discover all pages in module
   → Analyze each page automatically
   → Generate unified backlog
   → Create phased roadmap

🔍 /component-review          ⚡ Check component exists (2 min)
   → Before creating new components
   → Find reusable components
   → Avoid duplication

🔍 /audit-component           📊 Comprehensive audit (5 min)
   → Design token compliance
   → Architecture compliance
   → TypeScript quality
   → Accessibility check

🏗️ /audit-architecture        🏛️ Architecture compliance (5-10 min)
   → Directory structure check
   → Cross-feature dependencies
   → Public API exports
   → Dependency injection
   → Feature manifest compliance

🎨 /audit-charts              📊 Chart standards audit (3-5 min)
   → Verify chart design standards
   → Check Ocean 800 titles
   → Validate fluorescent colors
   → Ensure tooltips present

🏗️ /pre-flight-check          ✅ Pre-coding checklist (3 min)
   → Database schema check
   → Design tokens verification
   → Component catalog review
   → Architecture validation

📊 /performance-check         ⚡ Performance analysis (5 min)
   → Bundle size analysis
   → Load time metrics
   → Optimization suggestions

🔒 /security-audit            🔐 Security review (10 min)
   → Code security scan
   → Dependency vulnerabilities
   → Best practices check

♿ /accessibility-audit        ✨ A11y compliance (5-10 min)
   → WCAG compliance check
   → Screen reader testing
   → Keyboard navigation
   → Color contrast

🔍 /find-duplicate-code        ⚡ Page-level duplication (2-3 min)
   → Find copy-paste code in current file
   → Detect repeated patterns
   → Suggest extraction opportunities
   → Quick refactoring plan

🔎 /audit-component-duplication  📊 Module-level duplication (10-15 min)
   → Find duplicates across all features
   → Identify shared component candidates
   → Architecture compliance check
   → Full migration plan

🔧 /fix-filter-bar             🎯 Standardize filter bars (5-10 min) ⭐ NEW
   → Ensure filter bar fits on 14" screen
   → Move actions to proper locations
   → Remove duplicate view controls
   → Apply consistent layout pattern
```

---

## 🔍 Gap Analysis Command - Detailed

### What It Does
Performs comprehensive competitive analysis comparing your page/feature to industry-leading providers, identifies missing functionality, and generates prioritized implementation roadmap.

### When to Use
- **New Feature Planning** - Before building something new
- **Feature Enhancement** - Improving existing pages
- **Competitive Analysis** - Understanding market gaps
- **Product Roadmap** - Strategic planning
- **Client Presentations** - Show feature maturity
- **Technical Debt** - Identify what's missing

### Industry Benchmarks Available

| Your Module | Compared Against |
|-------------|-----------------|
| **Subscription Management** | Stripe, Chargebee, Recurly, Zuora |
| **E-Commerce** | Shopify, WooCommerce, BigCommerce |
| **Event Management** | Eventbrite, Cvent, Bizzabo |
| **Classified Ads** | Craigslist, Facebook Marketplace, eBay |
| **CRM** | Salesforce, HubSpot, Pipedrive |
| **Analytics** | Google Analytics, Mixpanel, Tableau |

### Usage Example
```
/gap-analysis

AI: Which page would you like to analyze?
You: /chargebrite/subscriptions

[AI performs analysis]

✅ Current Strengths: 7/10 core features
❌ Missing: Dunning, proration, usage-based billing
📊 Completeness: 60% vs industry standard (Stripe 100%)

🎯 Implementation Plan:
Phase 1 (Week 1-2): Critical gaps
  - Dunning management (8-12 hours)
  - Payment retry logic (6-8 hours)
  
Phase 2 (Week 3-4): Important gaps
  - Proration (6-10 hours)
  - Usage-based billing (12-15 hours)

[Includes code examples, file locations, design tokens]
```

### What You'll Get

**1. Summary Scorecard**
- Feature completeness score (X/10)
- Gap analysis vs industry standard
- Your strengths highlighted

**2. Prioritized Missing Features**
- 🔴 **Critical** - Blocking users, must-have
- 🟡 **Important** - Significantly improves UX
- 🟢 **Enhancement** - Nice-to-have, competitive edge

**3. Each Gap Includes:**
- Why it's important (user/business impact)
- How industry leaders do it
- Effort estimate (hours/days)
- Step-by-step implementation plan
- Code examples (following your architecture)
- Files to modify with specific changes
- Design tokens to use
- Database schema considerations

**4. Implementation Roadmap**
- Phase 1: Foundation (critical gaps)
- Phase 2: Enhancement (important features)
- Phase 3: Polish (competitive advantages)
- Success metrics for each phase

**5. Quick Wins**
- Features you can implement in < 1 day
- High impact, low effort wins

**6. Integration Opportunities**
- Recommended third-party integrations
- Priority ranking with effort/value

---

## 📋 Common Workflows

### Workflow 1: New Feature Planning
```
1. /gap-analysis                  (Identify what's needed)
2. /component-review              (Check existing components)
3. /pre-flight-check              (Verify standards)
4. [Build feature]
5. /audit-component               (Quality check)
6. /accessibility-audit           (A11y check)
```

### Workflow 2: Improving Existing Page
```
1. /gap-analysis                  (Find missing features)
2. /audit-component               (Current quality baseline)
3. [Implement top priorities]
4. /performance-check             (Optimize)
5. /accessibility-audit           (Ensure compliance)
```

### Workflow 3: Competitive Analysis (Single Pages)
```
1. /gap-analysis [Page 1]
2. /gap-analysis [Page 2]
3. /gap-analysis [Page 3]
4. [Compare results across pages]
5. [Create strategic roadmap]
```

### Workflow 3b: Module-Wide Analysis (Recommended) ⭐ NEW
```
1. /gap-analysis-module subscription-management
   → Analyzes ALL pages in module automatically
   → Generates unified prioritized backlog
   → Creates phased implementation roadmap

2. [Review unified backlog]
3. [Implement in phases]
4. [Re-analyze after each phase]
```

### Workflow 4: Design System Work
```
1. /component-review              (Check what exists)
2. /audit-component               (Design token compliance)
3. /audit-charts                  (If working with charts)
4. [Create/update components]
5. /audit-component               (Verify standards)
```

### Workflow 4b: Code Deduplication (DRY Cleanup)
```
1. /find-duplicate-code           (Page-level - find duplicates in current file)
   → Quick: 2-3 minutes
   → Finds: copy-paste, repeated patterns
   → Output: Refactoring opportunities

2. /audit-component-duplication   (Module-level - find cross-feature duplicates)
   → Deep: 10-15 minutes
   → Finds: shared component candidates
   → Output: Migration plan to src/shared/
```

### Workflow 5: Pre-Production Checklist
```
1. /pre-flight-check              (Standards compliance)
2. /audit-component               (Quality check)
3. /performance-check             (Speed optimization)
4. /security-audit                (Security review)
5. /accessibility-audit           (A11y compliance)
6. /test-pages                    (Functional testing)
```

---

## 🎯 Command Comparison Matrix

| Command | Time | Depth | Use Case | Output Type |
|---------|------|-------|----------|-------------|
| `/gap-analysis` | 10-15 min | 🔬 Deep | Strategic planning | Roadmap + Code |
| `/gap-analysis-module` | 15-30 min | 🔬 Deep | Module-wide analysis | Unified Backlog |
| `/component-review` | 2 min | 📋 Quick | Before creating | Component list |
| `/audit-component` | 5 min | 📊 Medium | Quality check | Issue list |
| `/audit-architecture` | 5-10 min | 🔬 Deep | Architecture compliance | Compliance report |
| `/audit-charts` | 3-5 min | 📊 Medium | Chart validation | Standards check |
| `/find-duplicate-code` | 2-3 min | ⚡ Fast | Page-level DRY | Refactoring plan |
| `/audit-component-duplication` | 10-15 min | 🔬 Deep | Module-level DRY | Migration plan |
| `/pre-flight-check` | 3 min | 📋 Quick | Before coding | Checklist |
| `/performance-check` | 5 min | 📊 Medium | Optimization | Metrics + Fixes |
| `/security-audit` | 10 min | 🔬 Deep | Security review | Vulnerability list |
| `/accessibility-audit` | 5-10 min | 📊 Medium | A11y compliance | WCAG report |

---

## 🚀 Real-World Examples

### Example 1: Building Subscription Portal
```bash
# Step 1: Understand the gap
/gap-analysis
> /chargebrite/subscriptions

Result: Need dunning, self-service portal, usage billing
Priority: Dunning is critical (blocks payment recovery)

# Step 2: Check existing components
/component-review
> "customer portal components"

Result: Can reuse Card, Modal, Button, Form components

# Step 3: Pre-flight check
/pre-flight-check

Result: ✅ Database has tblPlanSubscription
        ✅ Design tokens available
        ✅ Architecture docs reviewed

# Step 4: Build feature
[Implement dunning management following the plan]

# Step 5: Quality check
/audit-component
> DunningManagementComponent.tsx

Result: ✅ Design tokens used
        ✅ TypeScript proper
        ⚠️  Missing loading state → Fixed

# Step 6: Deploy
```

### Example 2: Chart Dashboard Overhaul
```bash
# Step 1: Audit current charts
/audit-charts
> src/features/analytics/pages/Dashboard.tsx

Result: ❌ Using #000000 (should be Ocean 800)
        ❌ Missing tooltips on 3 charts
        ❌ Hardcoded colors instead of fluorescent

# Step 2: Gap analysis
/gap-analysis
> /analytics/dashboard

Result: Missing: drill-down, export, date comparison
Priority: Export is high-demand feature

# Step 3: Fix and enhance
[Fix chart standards violations]
[Add export feature]
[Add drill-down]

# Step 4: Verify
/audit-charts
> src/features/analytics/pages/Dashboard.tsx

Result: ✅ All standards met
        ✅ Fluorescent colors used
        ✅ Tooltips present
```

### Example 3: Event Checkout Improvement
```bash
# Step 1: Competitive analysis
/gap-analysis
> /events/checkout

Result: You: 50% vs Eventbrite: 100%
Missing:
  🔴 Group registration (critical)
  🔴 Early bird pricing (critical)
  🟡 Waitlist (important)
  🟢 Social sharing (enhancement)

# Step 2: Check component availability
/component-review
> "group registration form"

Result: Can extend existing TicketSelection component

# Step 3: Implement Phase 1
[Add group registration - 12 hours]
[Add early bird pricing - 8 hours]

# Step 4: Performance check
/performance-check
> /events/checkout

Result: Load time: 3.2s (good)
        Bundle size: 245KB (acceptable)
        Suggestions: Lazy load confirmation page

# Result: Conversion rate +35%!
```

---

## 💡 Pro Tips

### Tip 1: Start Strategic, End Tactical
```
Big Picture: /gap-analysis      (What should we build?)
Validation:  /component-review  (Can we reuse anything?)
Quality:     /audit-component   (Is it built right?)
```

### Tip 2: Use Gap Analysis for Roadmap Planning
```
Run /gap-analysis on key pages quarterly:
- Q1: Analyze subscription management
- Q2: Analyze event management  
- Q3: Analyze analytics & reporting
- Q4: Analyze CRM features

Result: Data-driven product roadmap!
```

### Tip 3: Gap Analysis for Sales/Marketing
```
/gap-analysis produces client-ready reports:
- Feature completeness scores
- Competitive positioning
- Implementation timelines
- ROI justification
```

### Tip 4: Before Major Refactoring
```
1. /gap-analysis           (Understand current gaps)
2. [Plan refactoring]
3. /gap-analysis           (Compare before/after)
4. [Show gap reduction!]
```

### Tip 5: Chain Commands for Deep Analysis
```
/gap-analysis              → Strategic view
↓
"Focus on dunning gap"     → Tactical details
↓  
"Show database changes"    → Implementation specifics
↓
"Provide code example"     → Ready-to-use code
```

---

## 📊 Success Metrics

### After Using Gap Analysis

**Track These Metrics:**
- Feature completeness score improvement
- User satisfaction increase
- Support ticket reduction
- Conversion rate changes
- Competitive win rate

**Expected Improvements:**
- Feature parity: 60% → 90% (6-12 weeks)
- User satisfaction: +20-40%
- Support tickets: -30-50%
- Competitive losses: -25%

---

## 🎯 When to Use Each Command

| Situation | Command | Why |
|-----------|---------|-----|
| **Planning new feature** | `/gap-analysis` | Understand requirements |
| **Before creating component** | `/component-review` | Avoid duplication |
| **Code quality check** | `/audit-component` | Ensure standards |
| **Working with charts** | `/audit-charts` | Chart standards |
| **Clean up current file** | `/find-duplicate-code` | Find copy-paste, DRY cleanup |
| **Find duplicates across modules** | `/audit-component-duplication` | Move to shared |
| **Before starting work** | `/pre-flight-check` | Verify readiness |
| **Architecture compliance** | `/audit-architecture` | Check against ENHANCED_MODULAR_ARCHITECTURE.md |
| **Slow page** | `/performance-check` | Find bottlenecks |
| **Before production** | `/security-audit` | Security review |
| **A11y compliance** | `/accessibility-audit` | WCAG standards |

---

## 🔄 Monthly Strategic Review Process

### Week 1: Assessment
```bash
/gap-analysis [Key Page 1]
/gap-analysis [Key Page 2]
/gap-analysis [Key Page 3]

→ Compile gap analysis results
→ Identify common themes
→ Prioritize by business impact
```

### Week 2: Planning
```bash
→ Review implementation plans
→ Estimate resources needed
→ Create sprint plan
→ Assign priorities
```

### Week 3-4: Implementation
```bash
→ Implement Phase 1 items
→ Use /component-review for each feature
→ Use /audit-component for quality
→ Use /pre-flight-check before each task
```

### Month End: Review
```bash
→ Re-run /gap-analysis on improved pages
→ Measure improvement (before/after scores)
→ Track success metrics
→ Plan next month
```

---

## 🎯 Gap Analysis Output Quality

### What Good Analysis Looks Like

✅ **Specific & Actionable**
```
❌ Bad:  "Improve subscription management"
✅ Good: "Add dunning management with 3-retry logic, 
         7-day intervals, custom email templates"
```

✅ **Prioritized with Rationale**
```
🔴 Critical: Dunning management
   Why: 23% of payments fail, no retry = 23% revenue loss
   Impact: ~$50K MRR recovery potential
   Effort: 8-12 hours
```

✅ **Includes Code Examples**
```typescript
// Following your architecture
// src/features/chargebrite/components/DunningManager.tsx
export const DunningManager = ({ subscriptionId }: Props) => {
  // ... implementation using design tokens
}
```

✅ **Respects Your Architecture**
```
- Uses design tokens (no hardcoded values) ✅
- Follows feature-based structure ✅
- TypeScript with proper types ✅
- Checks database compatibility ✅
```

---

## 🚀 Getting Started

### Your First Gap Analysis

**Step 1:** Pick your most important page
```
Examples:
- /chargebrite/subscriptions (if subscription business)
- /events/checkout (if event-driven)
- /products (if e-commerce)
```

**Step 2:** Run the command
```
/gap-analysis
> [your page route]
```

**Step 3:** Review the results (10 min)
- Read summary scorecard
- Review critical gaps
- Check effort estimates

**Step 4:** Implement Quick Wins (same day)
- Start with < 4 hour items
- Get momentum
- Show quick improvements

**Step 5:** Plan Phase 1 (1-2 weeks)
- Critical gaps only
- Create tickets/tasks
- Assign resources

**Step 6:** Measure & Iterate
- Track success metrics
- Run gap analysis again after Phase 1
- Celebrate gap reduction!

---

## 📚 Related Documentation

- **Full Gap Analysis Guide**: `.cursor/commands/gap-analysis.md`
- **Module Gap Analysis**: `.cursor/commands/gap-analysis-module.md` ⭐ NEW
- **Module Analysis Quick Start**: `.cursor/commands/GAP_ANALYSIS_MODULE_QUICK_START.md` ⭐ NEW
- **Find Duplicate Code (Page)**: `.cursor/commands/find-duplicate-code.md` ⭐ NEW
- **Audit Component Duplication (Module)**: `.cursor/commands/audit-component-duplication.md`
- **Component Review**: `.cursor/commands/component-review.md`
- **Audit Component**: `.cursor/commands/audit-component.md`
- **Architecture**: `ENHANCED_MODULAR_ARCHITECTURE.md`
- **Design Tokens**: `DESIGN_TOKENS_REFERENCE.md`

---

## 🎉 Start Analyzing!

```
Type / in Cursor chat
Select /gap-analysis
Specify your page
Get strategic roadmap!
```

**Transform competitive gaps into actionable plans!** 🚀

