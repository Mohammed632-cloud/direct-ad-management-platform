# Test Feature Pages

Test all pages within a specific feature module.

## Instructions

Run focused testing on a **single feature** to validate all its pages work correctly (approximately 2-3 minutes).

### Prerequisites
- Dev server must be running at http://localhost:5173

### Step 1: Ask User Which Feature

Present this menu:
```
Which feature would you like to test?

1. Products        - Product management, creation, wizards
2. Chargebrite     - Customers, subscriptions, plans, products
3. Classified Ads  - Ads, publications, checkout, orders
4. Events          - Event listing, creation, management
5. Sponsorships    - Sponsorship management
6. Portal          - Customer portal, branding
7. Analytics       - Reports and dashboards
```

### Step 2: Test Feature Pages

Based on selection, test these routes:

**Products**
- `/products` - Product list
- `/products/new` - Create product
- `/products/:id` - Product detail
- `/products/:id/edit` - Edit product

**Chargebrite**
- `/chargebrite/customers` - Customer list
- `/chargebrite/customers/new` - New customer
- `/chargebrite/subscriptions` - Subscriptions
- `/chargebrite/plans` - Plans
- `/chargebrite/products` - Chargebrite products
- `/chargebrite/invoices` - Invoices

**Classified Ads**
- `/classified-ads/ads` - Ad listings
- `/classified-ads/publications` - Publications
- `/classified-ads/orders` - Orders
- `/classified-ads/checkout-pages` - Checkout pages

**Events**
- `/events` - Event list
- `/events/new` - Create event
- `/events/:id` - Event detail

**Sponsorships**
- `/sponsorships` - Sponsorship list
- `/sponsorships/new` - Create sponsorship

**Portal**
- `/portal/branding` - Portal branding
- `/portal/settings` - Portal settings

**Analytics**
- `/analytics/dashboard` - Analytics dashboard
- `/analytics/reports` - Reports

### Step 3: For Each Page

1. Navigate to the URL
2. Take a snapshot
3. Check for:
   - ✅ Page loads without errors
   - ✅ No console errors
   - ✅ Expected components visible
   - ❌ White screen / blank page
   - ❌ Error messages displayed

### Step 4: Report Results

```
╔═══════════════════════════════════════════════════╗
║     FEATURE TEST: [Feature Name]                  ║
╚═══════════════════════════════════════════════════╝

Pages Tested: [count]
✅ Passed: [count]
❌ Failed: [count]
⚠️  Warnings: [count]

Detailed Results:
✅ /feature/page1 - OK
❌ /feature/page2 - Error: [description]
⚠️  /feature/page3 - Warning: [description]

Recommendation: [proceed / fix issues first]
```

### When to Use

- After working on a specific feature
- Before creating a PR for feature changes
- Focused testing without full app scan
- Validating feature after merge

### Speed Target

This test should complete in **2-3 minutes** for most features.



