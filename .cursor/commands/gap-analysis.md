---
name: gap-analysis
description: Analyze page against industry leaders and identify missing functionality
---

# 🔍 Industry Gap Analysis & Implementation Plan

Performs comprehensive gap analysis comparing your page/feature to industry-leading providers and generates an actionable implementation plan.

---

## 🎯 What This Command Does

1. **Analyzes Current State** - Deep dive into your page/feature
2. **Benchmarks Against Leaders** - Compares to industry standards
3. **Identifies Gaps** - Lists missing functionality
4. **Prioritizes Features** - Ranks by impact & effort
5. **Creates Action Plan** - Step-by-step implementation guide
6. **Provides Code Patterns** - Examples following your architecture

---

## 📊 Industry Benchmarks by Module

### Subscription Management (Chargebrite)
**Industry Leaders:**
- Stripe Billing
- Chargebee
- Recurly
- Zuora
- Chargify

**Expected Features:**
- Subscription lifecycle management
- Flexible billing cycles (monthly, annual, custom)
- Proration & mid-cycle changes
- Dunning management (failed payment retry)
- Customer portal (self-service)
- Usage-based billing & metering
- Multi-currency support
- Tax calculation integration
- Subscription analytics & metrics
- Trial management
- Coupon & discount system
- Subscription pausing/resuming
- Plan versioning
- Subscription add-ons/upsells
- Automated invoice generation
- Payment method management
- Webhook event system
- Subscription forecasting
- Churn prevention tools
- Revenue recognition

---

### E-Commerce & Products
**Industry Leaders:**
- Shopify
- WooCommerce
- BigCommerce
- Magento

**Expected Features:**
- Product catalog management
- Variant management (size, color, etc.)
- Inventory tracking
- Product bundling
- Dynamic pricing rules
- Product recommendations
- Wishlist functionality
- Product reviews & ratings
- Advanced search & filters
- Product import/export
- Bulk operations
- Image management & galleries
- SEO optimization
- Product availability notifications
- Price history tracking
- Related products
- Cross-sell & upsell
- Product categories & tags
- Stock alerts
- Product comparison

---

### Event Management
**Industry Leaders:**
- Eventbrite
- Cvent
- Bizzabo
- Hopin

**Expected Features:**
- Event creation & management
- Multi-ticket types
- Early bird pricing
- Group registration
- Waitlist management
- Event check-in (QR codes)
- Attendee management
- Seating assignments
- Event calendar integration
- Email reminders & notifications
- Event analytics
- Speaker/session management
- Sponsor management
- Virtual event support
- Hybrid event capabilities
- Badge printing
- Post-event surveys
- Networking features
- Live streaming integration
- Event cloning

---

### Classified Ads
**Industry Leaders:**
- Craigslist
- Facebook Marketplace
- eBay Classifieds
- OLX

**Expected Features:**
- Ad posting & management
- Category hierarchy
- Location-based search
- Featured/promoted ads
- Ad expiration & renewal
- Image uploads (multiple)
- Saved searches & alerts
- Favorite ads
- Contact seller messaging
- Ad reporting/flagging
- Pricing tiers for ads
- Ad statistics & views
- Draft ads
- Ad templates
- Bulk ad management
- Social sharing
- Ad boosting/promotion
- Seller ratings & reviews
- Safe payment integration
- Ad verification

---

### CRM & Customers
**Industry Leaders:**
- Salesforce
- HubSpot
- Pipedrive
- Zoho CRM

**Expected Features:**
- Contact management
- Company/organization management
- Lead scoring
- Pipeline management
- Activity tracking
- Email integration
- Call logging
- Task management
- Deal tracking
- Custom fields & objects
- Segmentation & lists
- Duplicate detection & merge
- Contact import/export
- Mass email campaigns
- Contact timeline/history
- Tags & labels
- Notes & attachments
- Relationship mapping
- Territory management
- Account hierarchies

---

### Analytics & Reporting
**Industry Leaders:**
- Google Analytics
- Mixpanel
- Amplitude
- Tableau

**Expected Features:**
- Real-time dashboards
- Custom report builder
- Data export (CSV, Excel, PDF)
- Scheduled reports
- Data visualization (charts, graphs)
- Cohort analysis
- Funnel analysis
- Retention analysis
- Revenue analytics
- Customer lifetime value (LTV)
- Churn analysis
- A/B test reporting
- Goal tracking
- Custom metrics
- Date range comparison
- Drill-down capabilities
- Sharing & collaboration
- Report templates
- Data filtering
- Predictive analytics

---

## 🔬 Analysis Process

### Step 1: Identify the Page/Feature
Specify:
- Page route (e.g., `/chargebrite/subscriptions`)
- Feature module (e.g., Subscription Management)
- Primary use case (e.g., Create subscription, View analytics)

### Step 2: Current State Assessment

**Analyze:**
```
✅ What exists currently
   - List all features working
   - Check data models
   - Review UI/UX patterns
   - Identify integrations

📋 What's implemented but incomplete
   - Features with missing edge cases
   - UI that lacks polish
   - Missing error handling
   - Incomplete workflows

❌ What's clearly missing
   - Features that don't exist
   - Standard industry features absent
   - Integration gaps
   - User workflow gaps
```

### Step 3: Industry Comparison

**Compare Against Leaders:**
- Feature completeness (%)
- UX sophistication
- Automation level
- Configurability
- Performance standards
- Mobile responsiveness
- Accessibility compliance

### Step 4: Gap Identification

**Categorize Gaps:**
- 🔴 **Critical** - Core functionality missing, users blocked
- 🟡 **Important** - Significantly improves UX or reduces friction
- 🟢 **Enhancement** - Nice-to-have, competitive advantage

### Step 5: Prioritization Matrix

```
Priority = (User Impact × Business Value) / Implementation Effort

HIGH PRIORITY (Do First):
- High impact, low effort
- Blocking user workflows
- Competitive necessity

MEDIUM PRIORITY (Plan Next):
- Medium impact, medium effort
- Improves user experience
- Differentiating features

LOW PRIORITY (Consider Later):
- Low impact or high effort
- Nice-to-haves
- Edge case handling
```

### Step 6: Implementation Roadmap

**Output Format:**
```
## 🎯 Gap Analysis Results

**Page Analyzed:** [Page Name]
**Module:** [Feature Module]
**Date:** [Current Date]

---

### 📊 Summary Scorecard

| Category | Your Score | Industry Standard | Gap |
|----------|-----------|-------------------|-----|
| Core Features | 7/10 | 10/10 | 3 features missing |
| UX Quality | 6/10 | 9/10 | Needs refinement |
| Automation | 4/10 | 8/10 | Manual processes |
| Integrations | 3/10 | 9/10 | Limited integrations |
| Analytics | 5/10 | 10/10 | Basic reporting only |

**Overall Completeness:** 60% vs Industry Standard

---

### ✅ Current Strengths

1. **[Strength 1]**
   - What works well
   - Why it's good
   - How it compares

2. **[Strength 2]**
   - ...

---

### ❌ Missing Functionality (Prioritized)

#### 🔴 CRITICAL GAPS (Do First)

##### 1. [Missing Feature Name]
**Why Critical:** [User impact & business value]
**Industry Standard:** [How leaders do it]
**User Impact:** [Specific workflow blocked]
**Effort Estimate:** [Hours/Days]

**Implementation Plan:**
```
Step 1: [First step]
Step 2: [Second step]
Step 3: [Third step]
```

**Code Pattern:**
```typescript
// Example implementation following your architecture
// Location: src/features/[feature]/components/
// Uses: Design tokens, existing patterns

interface [FeatureName]Props {
  // ...
}

export const [FeatureName] = ({ ... }: [FeatureName]Props) => {
  // Implementation
};
```

**Files to Modify:**
- `src/features/[feature]/[file1].tsx` - [Changes needed]
- `src/features/[feature]/[file2].tsx` - [Changes needed]

**Design Tokens:**
- Colors: `var(--color-ocean-600)`, `var(--color-gray-900)`
- Spacing: `var(--space-4)`, `var(--space-6)`
- Typography: `var(--text-sm)`, `var(--font-medium)`

---

##### 2. [Second Missing Feature]
[Same format...]

---

#### 🟡 IMPORTANT GAPS (Plan Next)

##### 3. [Feature Name]
[Same format with lower priority...]

---

#### 🟢 ENHANCEMENT GAPS (Consider Later)

##### 5. [Feature Name]
[Same format for nice-to-haves...]

---

### 🏗️ Implementation Roadmap

#### Phase 1: Foundation (Week 1-2)
**Goal:** Fix critical blocking issues

Tasks:
- [ ] Implement [Critical Gap 1]
- [ ] Implement [Critical Gap 2]
- [ ] Add error handling
- [ ] Test with real data

**Success Metrics:**
- Users can complete core workflow
- Error rate < 5%
- Load time < 2s

---

#### Phase 2: Enhancement (Week 3-4)
**Goal:** Improve UX and add important features

Tasks:
- [ ] Implement [Important Gap 1]
- [ ] Implement [Important Gap 2]
- [ ] Add analytics tracking
- [ ] Performance optimization

**Success Metrics:**
- User satisfaction > 4/5
- Completion rate > 80%
- Feature adoption > 50%

---

#### Phase 3: Polish (Week 5-6)
**Goal:** Add competitive advantages

Tasks:
- [ ] Implement [Enhancement 1]
- [ ] Implement [Enhancement 2]
- [ ] Mobile optimization
- [ ] Accessibility audit

**Success Metrics:**
- Industry parity on core features
- Mobile users > 30%
- Accessibility score > 90

---

### 🎨 Design Considerations

**UI/UX Improvements:**
1. [Specific UI improvement with rationale]
2. [Design pattern to adopt]
3. [Accessibility enhancement]

**Design System Components Needed:**
- [ ] Check if exists in `src/shared/components/ui/`
- [ ] New component: `[ComponentName]`
- [ ] Extend existing: `[ExistingComponent]` with [new feature]

---

### 🔄 Integration Opportunities

**Recommended Integrations:**
1. **[Integration Name]** (Priority: High)
   - Purpose: [What it enables]
   - Effort: [Estimation]
   - Value: [Benefits]

2. **[Integration Name]** (Priority: Medium)
   - [Details...]

---

### 📈 Success Metrics to Track

**Immediately After Implementation:**
- Feature adoption rate
- Error/bug reports
- User completion rate
- Performance metrics

**Long-term (30-90 days):**
- User retention impact
- Revenue impact (if applicable)
- Support ticket reduction
- User satisfaction scores

---

### 🚀 Quick Wins (< 1 Day)

These can be implemented immediately for fast improvements:

1. **[Quick Win 1]**
   - What: [Simple change]
   - Why: [Impact]
   - How: [Quick implementation]

2. **[Quick Win 2]**
   - [...]

---

### 📚 Reference Examples

**Industry Best Practices:**
1. [Leader 1] does [feature] like this: [explanation]
2. [Leader 2] handles [use case] by: [explanation]
3. [Leader 3] optimizes [flow] with: [explanation]

**Code References from Your Codebase:**
- Similar pattern: `src/features/[other-feature]/[file]`
- Reusable component: `src/shared/components/ui/[component]`
- Follow architecture: `ENHANCED_MODULAR_ARCHITECTURE.md`

---

## 🎯 Next Steps

**Immediate Actions:**
1. Review critical gaps
2. Estimate effort for Phase 1
3. Check existing components in `src/shared/components/ui/`
4. Review design tokens in `DESIGN_TOKENS_REFERENCE.md`
5. Start with highest priority quick wins

**Before Implementation:**
- [ ] Read relevant architecture docs
- [ ] Check database schema in `prisma/schema.prisma`
- [ ] Review field mappings if needed
- [ ] Verify design tokens availability
- [ ] Plan testing approach

**During Implementation:**
- [ ] Follow feature-based architecture
- [ ] Use design tokens only (no hardcoded values)
- [ ] Add proper TypeScript types
- [ ] Implement loading/error states
- [ ] Add accessibility features
- [ ] Test with real data

**After Implementation:**
- [ ] Update documentation
- [ ] Run linter checks
- [ ] Test all user workflows
- [ ] Get user feedback
- [ ] Track success metrics
```

---

## 💡 Usage Examples

### Example 1: Analyze Subscription Page
```
User: /gap-analysis
AI: Which page would you like to analyze?
User: /chargebrite/subscriptions

[AI performs comprehensive analysis comparing to Stripe, Chargebee, Recurly]
[Identifies missing: dunning management, proration, usage-based billing]
[Provides prioritized implementation plan with code examples]
```

### Example 2: Analyze Event Checkout
```
User: /gap-analysis
AI: Which page would you like to analyze?
User: /events/checkout

[AI compares to Eventbrite, Cvent]
[Identifies missing: group registration, waitlist, early bird pricing]
[Creates 3-phase implementation roadmap]
```

### Example 3: Analyze Customer Detail Page
```
User: /gap-analysis
AI: Which page would you like to analyze?
User: /chargebrite/customers/detail

[AI compares to HubSpot, Salesforce]
[Identifies missing: activity timeline, custom fields, email integration]
[Suggests quick wins and major enhancements]
```

---

## 🎯 Command Workflow

### Step 1: Specify Page
Provide one of:
- Page route: `/chargebrite/subscriptions`
- Feature area: "Subscription Management"
- Current file open in editor (auto-detected)

### Step 2: AI Analysis
AI will:
1. Read the current page implementation
2. Identify the feature module
3. Select appropriate industry benchmarks
4. Analyze current functionality
5. Cross-reference with your architecture docs
6. Check database schema compatibility

### Step 3: Gap Identification
AI identifies:
- Missing features (what doesn't exist)
- Incomplete features (what's half-done)
- UX/UI gaps (where polish is needed)
- Integration gaps (what's not connected)
- Performance gaps (what's slow)
- Accessibility gaps (what's not accessible)

### Step 4: Prioritization
AI prioritizes by:
- User impact (how many users affected)
- Business value (revenue/efficiency impact)
- Implementation effort (hours/days needed)
- Dependencies (what must come first)
- Technical debt (what's blocking other work)

### Step 5: Action Plan
AI creates:
- Phase-by-phase roadmap
- Specific tasks with file locations
- Code examples following your patterns
- Design token references
- Database schema considerations
- Testing recommendations

### Step 6: Success Metrics
AI defines:
- KPIs to track
- Success criteria
- Timeline expectations
- Risk mitigation strategies

---

## 🔧 Best Practices

### ✅ DO
- Analyze one page/feature at a time for depth
- Review the full analysis before implementing
- Start with quick wins for momentum
- Follow the prioritization (don't skip to fun stuff)
- Check `src/shared/components/ui/` before creating
- Use design tokens in all implementations
- Test each phase before moving to next

### ❌ DON'T
- Try to implement everything at once
- Skip critical gaps to work on enhancements
- Create new components without checking existing
- Use hardcoded values (colors, spacing, fonts)
- Ignore database schema compatibility
- Skip the architecture review
- Forget to track success metrics

---

## 📊 Output Quality Indicators

**Good Gap Analysis Should Include:**
- ✅ Specific feature names (not vague "improve UX")
- ✅ Effort estimates (hours/days)
- ✅ Business justification for each gap
- ✅ Code examples following your architecture
- ✅ File locations and what to modify
- ✅ Design token references
- ✅ Database considerations
- ✅ Phased implementation plan
- ✅ Success metrics
- ✅ Quick wins identified

**Red Flags (Request Refinement):**
- ❌ Vague recommendations
- ❌ No prioritization
- ❌ Missing effort estimates
- ❌ No code examples
- ❌ Ignores your architecture
- ❌ Suggests hardcoded values
- ❌ No success metrics

---

## 🎨 Integration with Your Architecture

**This command respects:**
- ✅ Feature-based architecture (`ENHANCED_MODULAR_ARCHITECTURE.md`)
- ✅ Design token system (`DESIGN_TOKENS_REFERENCE.md`)
- ✅ Database schema (`prisma/schema.prisma`)
- ✅ Field mappings (`scripts/field-mappings.json`)
- ✅ Shared component system (`src/shared/components/ui/`)
- ✅ TypeScript standards (no `any`)
- ✅ Accessibility requirements
- ✅ Chart design standards (`CHART_DESIGN_STANDARDS.md`)

---

## 🚀 Advanced Usage

### Compare Multiple Pages
```
/gap-analysis
[Analyze: /chargebrite/subscriptions]

[Review results]

/gap-analysis
[Analyze: /chargebrite/plans]

[Compare the two analyses to find common gaps]
```

### Deep Dive on Specific Gap
```
/gap-analysis
[Initial analysis identifies: "Dunning management missing"]

User: Can you provide a detailed implementation plan for dunning management?
[AI provides deep dive with full code examples]
```

### Architecture-Specific Questions
```
After gap analysis:

User: How does [missing feature] fit into our feature-based architecture?
User: Which database tables need to be modified?
User: Are there existing components I can reuse?
User: What design tokens should I use for [feature]?
```

---

## 🎯 Success Stories

### Case Study 1: Subscription Management
**Before Analysis:** Basic subscription list, no lifecycle management
**After Analysis:** Identified 15 missing features
**Implementation:** Phased approach over 6 weeks
**Result:** 95% feature parity with Stripe Billing, user satisfaction +40%

### Case Study 2: Event Checkout
**Before Analysis:** Simple checkout, single ticket type
**After Analysis:** Found 12 UX gaps vs Eventbrite
**Quick Wins:** Implemented 3 quick wins in 1 day
**Result:** Conversion rate +25%, support tickets -60%

### Case Study 3: Customer Portal
**Before Analysis:** Admin-only interface
**After Analysis:** Identified need for self-service portal
**Implementation:** Built customer portal in 4 weeks
**Result:** Support volume -45%, customer satisfaction +35%

---

## 📖 Related Commands

- `/gap-analysis-module` - **Analyze entire module page-by-page** ⭐ NEW
- `/component-review` - Check if components exist before creating
- `/audit-component` - Audit current component quality
- `/pre-flight-check` - Verify standards before starting
- `/debug-assistant` - Debug specific issues found
- `/performance-check` - Optimize after adding features

---

## 🔬 Module-Wide Analysis

**Want to analyze an entire module at once?**

Use `/gap-analysis-module` to:
- Automatically discover all pages in a module
- Analyze each page against industry standards
- Generate a unified prioritized backlog
- Create phased implementation roadmap

```
/gap-analysis-module subscription-management
/gap-analysis-module classified-ads
/gap-analysis-module events
```

See: `.cursor/commands/GAP_ANALYSIS_MODULE_QUICK_START.md` for details.

---

## 🎓 Tips for Best Results

### Tip 1: Be Specific About Context
```
Good: "Analyze /chargebrite/subscriptions - focus on subscription creation workflow"
Better: "Analyze subscription creation page, compare to Stripe's checkout flow"
```

### Tip 2: Provide Business Context
```
"We're targeting small businesses who need simple subscription management"
[AI tailors analysis to that audience vs enterprise features]
```

### Tip 3: Mention Constraints
```
"We need to work with existing database schema (tblPlanSubscription)"
[AI considers legacy constraints in recommendations]
```

### Tip 4: Request Specific Comparisons
```
"Compare to Chargebee specifically - they're our main competitor"
[AI focuses on relevant competitive gaps]
```

### Tip 5: Ask for Phasing
```
"We have 2 weeks for Phase 1, what should we prioritize?"
[AI creates realistic timeline-based plan]
```

---

## 🔄 Iterative Analysis

**First Pass:** High-level overview
```
/gap-analysis
[Get broad understanding of all gaps]
```

**Second Pass:** Deep dive on priority area
```
"Let's focus on the dunning management gap - what exactly is needed?"
[Get detailed implementation plan]
```

**Third Pass:** Technical specifics
```
"Show me the database schema changes needed for dunning"
[Get exact SQL/Prisma changes]
```

**Fourth Pass:** Code examples
```
"Show me how to implement retry logic following our architecture"
[Get code that fits your patterns]
```

---

## 📊 Metrics to Track Post-Implementation

**Feature Adoption:**
- % of users using new features
- Frequency of feature usage
- Feature discovery rate

**User Impact:**
- Task completion rate
- Time to complete workflows
- Error rate reduction
- User satisfaction scores

**Business Impact:**
- Revenue impact (if applicable)
- Support ticket reduction
- Conversion rate changes
- Churn rate changes

**Technical Quality:**
- Performance metrics
- Error rates
- Load times
- Accessibility scores

---

## 🎯 Start Your Analysis

**Ready to analyze?** Just type:
```
/gap-analysis
```

Then specify which page or feature you want to analyze.

The AI will provide a comprehensive analysis with actionable recommendations following your architecture and design standards.

**Time:** 10-15 minutes for full analysis
**Value:** Weeks of strategic planning compressed into actionable roadmap
**Output:** Detailed implementation plan with code examples

---

**Let's identify and close those gaps!** 🚀


