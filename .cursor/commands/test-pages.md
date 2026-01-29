# Test Pages

Comprehensive test of ALL pages in the application.

## Instructions

Run a **full** automated test of every page in the application (approximately 5-10 minutes).

### Prerequisites
- Dev server must be running at http://localhost:5173

### Step 1: Extract All Routes

Scan these files for route definitions:
- `src/routing/routes/mainRoutes.tsx`
- `src/routing/routes/*.tsx`
- Feature-specific route files

### Step 2: Test All Pages by Module

**Dashboard & Core**
- `/` - Main dashboard
- `/settings` - Settings

**Chargebrite Module**
- `/chargebrite/customers` - Customer list
- `/chargebrite/customers/new` - New customer
- `/chargebrite/customers/:id` - Customer detail
- `/chargebrite/customers/:id/edit` - Edit customer
- `/chargebrite/subscriptions` - Subscriptions list
- `/chargebrite/subscriptions/:id` - Subscription detail
- `/chargebrite/plans` - Plans list
- `/chargebrite/plans/new` - New plan
- `/chargebrite/products` - Products list
- `/chargebrite/invoices` - Invoices list

**Products Module**
- `/products` - Product list
- `/products/new` - New product
- `/products/:id` - Product detail
- `/products/:id/edit` - Edit product
- `/products/wizard` - Product wizard

**Classified Ads Module**
- `/classified-ads/ads` - Ad listings
- `/classified-ads/publications` - Publications
- `/classified-ads/orders` - Orders
- `/classified-ads/checkout-pages` - Checkout pages

**Events Module**
- `/events` - Event list
- `/events/new` - New event
- `/events/:id` - Event detail

**Sponsorships Module**
- `/sponsorships` - Sponsorship list

**Portal Module**
- `/portal/branding` - Branding settings

**Analytics Module**
- `/analytics/dashboard` - Analytics dashboard
- `/analytics/reports` - Reports

### Step 3: For Each Page

1. Navigate to the URL
2. Take a snapshot
3. Check console for errors
4. Categorize result:
   - ✅ **PASSED** - Page loads correctly
   - ❌ **FAILED** - Page has errors
   - ⭕ **NOT IMPLEMENTED** - Page shows "coming soon" or placeholder
   - ⚠️ **WARNING** - Page works but has issues

### Step 4: Generate Report

```
╔═══════════════════════════════════════════════════════════════════╗
║                    FULL PAGE TEST REPORT                          ║
╚═══════════════════════════════════════════════════════════════════╝

Summary:
  Total Pages:        [count]
  ✅ Passed:          [count]
  ❌ Failed:          [count]
  ⚠️  Warnings:       [count]
  ⭕ Not Implemented: [count]

═══════════════════════════════════════════════════════════════════

❌ FAILED PAGES (Fix These!)
────────────────────────────────────────────────────────────────────
1. /path/to/page - Error: [description]
2. /path/to/page - Error: [description]

⚠️  WARNINGS (Review These)
────────────────────────────────────────────────────────────────────
1. /path/to/page - Warning: [description]

⭕ NOT IMPLEMENTED (Plan These)
────────────────────────────────────────────────────────────────────
1. /path/to/page - Shows placeholder

✅ PASSED PAGES
────────────────────────────────────────────────────────────────────
1. /path/to/page - OK
2. /path/to/page - OK
...

═══════════════════════════════════════════════════════════════════

Test completed in [X] seconds

Recommendation: [READY FOR DEPLOYMENT / FIX ISSUES FIRST]
```

### When to Use

- Before deploying to production
- Weekly health check audit
- After major changes or merges
- Comprehensive quality validation

### Speed Target

This test takes **5-10 minutes** depending on number of pages.

### Alternative: NPM Scripts

```bash
npm run test:pages           # Basic test
npm run test:pages:verbose   # With details
npm run test:pages:html      # HTML report
```



