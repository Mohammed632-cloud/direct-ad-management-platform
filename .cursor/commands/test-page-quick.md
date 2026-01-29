# Test Page Quick

Quick test of critical pages to ensure the application is working.

## Instructions

Run a **fast** automated test of the most critical pages in the application (approximately 2 minutes).

### Prerequisites
- Dev server must be running at http://localhost:5173

### Steps

1. **Check if dev server is running**
   - If not, inform the user to run `npm run dev` first

2. **Test these critical pages** using browser tools:

   **Core Pages (Must Work)**
   - `/` - Dashboard/Home
   - `/chargebrite/customers` - Customer List
   - `/chargebrite/subscriptions` - Subscriptions
   - `/products` - Products List
   - `/classified-ads/publications` - Publications

   **Key Forms (Must Load)**
   - `/chargebrite/customers/new` - New Customer Form
   - `/products/new` - New Product Form

3. **For each page:**
   - Navigate to the URL
   - Take a snapshot
   - Check for:
     - ✅ Page loads without errors
     - ✅ No console errors
     - ✅ Main content is visible
     - ❌ White screen / blank page
     - ❌ Error messages displayed
     - ❌ 404 or routing errors

4. **Report Results:**

   ```
   ╔═══════════════════════════════════════════════════╗
   ║           QUICK PAGE TEST RESULTS                 ║
   ╚═══════════════════════════════════════════════════╝
   
   ✅ Passed: [count] pages
   ❌ Failed: [count] pages
   
   Failed Pages (if any):
   - /page/path - Error description
   
   Total Time: ~X seconds
   ```

5. **If failures found:**
   - List specific error messages
   - Suggest using `/debug-failing-page` for detailed investigation

### Output Format

Provide a concise summary:
- Total pages tested
- Pass/fail counts
- List of any failures with brief error description
- Recommendation (proceed or fix first)

### When to Use

- ⚡ Morning check before starting work
- ⚡ Before committing code
- ⚡ Quick sanity test after changes
- ⚡ Fast verification after deployment

### Speed Target

This test should complete in **under 2 minutes**.



