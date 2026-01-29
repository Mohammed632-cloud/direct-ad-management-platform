# Test Workflow

Test complete user workflows and journeys through the application.

## Instructions

Test an **end-to-end user workflow** to validate the complete user experience (approximately 3-5 minutes).

### Prerequisites
- Dev server must be running at http://localhost:5173

### Step 1: Select Workflow

Present this menu:
```
Which workflow would you like to test?

1. Product Creation    - Create a new product from start to finish
2. Customer Onboarding - Add a new customer with subscription
3. Checkout Flow       - Complete a classified ad purchase
4. Subscription Setup  - Create plan and subscribe customer
5. Event Creation      - Set up a new event
6. Invoice Generation  - Create and send an invoice
7. Custom Workflow     - Describe your own workflow
```

### Step 2: Execute Workflow

**1. Product Creation Workflow**
```
1. Navigate to /products
2. Click "New Product" button
3. Fill in product name
4. Select category
5. Set pricing
6. Add description
7. Upload image (if applicable)
8. Save product
9. Verify product appears in list
10. Open product detail to confirm
```

**2. Customer Onboarding Workflow**
```
1. Navigate to /chargebrite/customers
2. Click "Add Customer" button
3. Fill in customer name
4. Enter email address
5. Add phone number
6. Fill address fields
7. Save customer
8. Verify customer appears in list
9. Open customer detail
10. Add a subscription (if applicable)
```

**3. Checkout Flow Workflow**
```
1. Navigate to /classified-ads/checkout-pages
2. Select a checkout page
3. Preview the checkout
4. Add item to cart
5. Enter customer details
6. Enter payment information
7. Complete purchase
8. Verify order confirmation
9. Check order appears in orders list
```

**4. Subscription Setup Workflow**
```
1. Navigate to /chargebrite/plans
2. Create a new plan
3. Set plan name and price
4. Configure billing cycle
5. Save plan
6. Navigate to /chargebrite/customers
7. Select a customer
8. Add subscription with new plan
9. Verify subscription active
```

**5. Event Creation Workflow**
```
1. Navigate to /events
2. Click "New Event"
3. Enter event name
4. Set date and time
5. Add location
6. Set capacity
7. Configure pricing
8. Save event
9. Verify event in list
10. Preview event page
```

**6. Invoice Generation Workflow**
```
1. Navigate to /chargebrite/invoices
2. Click "New Invoice"
3. Select customer
4. Add line items
5. Set due date
6. Preview invoice
7. Send invoice
8. Verify status updates
```

### Step 3: For Each Step

1. Navigate/click as described
2. Take snapshot after each action
3. Verify expected result
4. Check for errors
5. Note any friction points

### Step 4: Report Results

```
╔═══════════════════════════════════════════════════╗
║     WORKFLOW TEST: [Workflow Name]                ║
╚═══════════════════════════════════════════════════╝

Steps Completed: [X] / [Total]
Status: ✅ PASSED / ❌ FAILED / ⚠️ PARTIAL

═══════════════════════════════════════════════════

Step-by-Step Results:
────────────────────────────────────────────────────
✅ Step 1: Navigate to /products - OK
✅ Step 2: Click "New Product" - OK
✅ Step 3: Fill product name - OK
❌ Step 4: Select category - ERROR: Dropdown not working
⏸️ Step 5-10: Skipped (blocked by Step 4)

═══════════════════════════════════════════════════

🔴 BLOCKERS FOUND
────────────────────────────────────────────────────
1. Step 4: Category dropdown doesn't open
   - Component: CategorySelect
   - File: src/features/products/components/CategorySelect.tsx

🟡 UX ISSUES NOTED
────────────────────────────────────────────────────
1. Step 3: No validation feedback for empty name
2. Loading states could be clearer

🟢 WHAT WORKED WELL
────────────────────────────────────────────────────
1. Navigation was smooth
2. Form layout was clear
3. Labels were helpful

═══════════════════════════════════════════════════

Recommendation: [Fix blockers before release]
```

### When to Use

- Testing user experience
- Validating feature integration
- Before major releases
- User acceptance testing
- Onboarding new team members

### Custom Workflow

If user selects "Custom Workflow", ask them to describe:
1. Starting point (URL)
2. Steps to perform
3. Expected outcome
4. Any specific things to check

Then execute and report on that custom workflow.



