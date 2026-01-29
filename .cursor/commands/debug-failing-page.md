# Debug Failing Page

Deep investigation of a single failing page to identify and fix issues.

## Instructions

Perform detailed debugging on a **specific page** that is failing or broken (approximately 5 minutes).

### Step 1: Get Page URL

Ask the user:
```
Which page is failing? Please provide:
1. The full URL (e.g., http://localhost:5173/chargebrite/customers)
   OR
2. The route path (e.g., /chargebrite/customers)
```

### Step 2: Navigate and Capture

1. Navigate to the specified page
2. Take a browser snapshot
3. Capture console messages (`mcp_cursor-ide-browser_browser_console_messages`)
4. Capture network requests (`mcp_cursor-ide-browser_browser_network_requests`)

### Step 3: Analyze Issues

Check for these common problems:

**Rendering Issues**
- [ ] White/blank screen
- [ ] Loading spinner stuck
- [ ] Missing components
- [ ] Layout broken

**Console Errors**
- [ ] JavaScript errors
- [ ] React errors (hook violations, state issues)
- [ ] TypeScript errors
- [ ] Undefined/null reference errors

**Network Issues**
- [ ] Failed API calls (4xx, 5xx)
- [ ] CORS errors
- [ ] Missing endpoints
- [ ] Slow responses

**Route Issues**
- [ ] 404 Not Found
- [ ] Redirect loops
- [ ] Missing route definition
- [ ] Parameter issues

### Step 4: Trace the Problem

1. **Identify the component** causing the issue
   - Check the file path from error stack trace
   - Read the component file

2. **Check dependencies**
   - Are imports correct?
   - Are hooks used properly?
   - Are props passed correctly?

3. **Check data flow**
   - Is data being fetched?
   - Is state being set correctly?
   - Are there null/undefined issues?

### Step 5: Report Findings

```
╔═══════════════════════════════════════════════════╗
║           PAGE DEBUG REPORT                       ║
╚═══════════════════════════════════════════════════╝

Page: [URL]
Status: ❌ FAILING

═══════════════════════════════════════════════════

🔍 PROBLEM IDENTIFIED
────────────────────────────────────────────────────
Type: [Rendering / Console Error / Network / Route]
Error: [Error message]
Location: [File path and line number]

📋 ROOT CAUSE
────────────────────────────────────────────────────
[Explanation of what's causing the issue]

🛠️  SUGGESTED FIX
────────────────────────────────────────────────────
File: [path/to/file.tsx]
Line: [line number]

Current code:
```tsx
// problematic code
```

Suggested fix:
```tsx
// fixed code
```

📊 ADDITIONAL FINDINGS
────────────────────────────────────────────────────
- Console errors: [count]
- Failed network requests: [count]
- Warnings: [list]

Would you like me to apply the fix?
```

### Step 6: Offer to Fix

If a fix is identified:
1. Show the proposed changes
2. Ask for confirmation
3. Apply the fix if approved
4. Re-test the page
5. Confirm the fix worked

### When to Use

- A specific page is broken
- Test reports show failures
- User reports a bug
- Need detailed investigation

### Debugging Checklist

1. ✅ Page URL confirmed
2. ✅ Console errors captured
3. ✅ Network requests checked
4. ✅ Component file identified
5. ✅ Root cause determined
6. ✅ Fix proposed
7. ✅ Fix applied (if approved)
8. ✅ Re-tested and verified



