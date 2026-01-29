---
name: fix-ts-errors-all
description: Find and fix ALL TypeScript errors across entire application
---

# 🔧 Fix All TypeScript Errors (Full Application)

Comprehensive TypeScript error check and fix across the entire codebase.

---

## ⚠️ IMPORTANT NOTE

**This command scans the ENTIRE application and may take 15-30 minutes.**

For faster, focused checks, use **`/fix-ts-errors`** instead (2-5 minutes per module).

**Use `/fix-ts-errors-all` only for:**
- 📅 Weekly comprehensive audits
- 🚀 Pre-deployment checks
- 🔄 After major refactoring
- 📦 After upgrading major dependencies
- 🏗️ Architecture changes
- 📊 Monthly health checks

**For daily development, use `/fix-ts-errors` for specific modules.**

---

## What This Command Does

Scans ALL modules and provides:
1. Complete TypeScript error report across entire app
2. Errors grouped by module/feature
3. Priority ranking (critical → minor)
4. Module-by-module fix recommendations
5. Dependency and cross-module error detection
6. Comprehensive verification

---

## Scan Coverage

### All Features Scanned
- ✅ `src/features/products/`
- ✅ `src/features/chargebrite/`
- ✅ `src/features/classified-ads/`
- ✅ `src/features/events/`
- ✅ `src/features/sponsorships/`
- ✅ `src/features/portal/`

### Shared Code Scanned
- ✅ `src/shared/components/`
- ✅ `src/shared/hooks/`
- ✅ `src/shared/utils/`
- ✅ `src/shared/types/`
- ✅ `src/shared/services/`

### Core Application Scanned
- ✅ `src/api/`
- ✅ `src/layout/`
- ✅ `src/auth/`
- ✅ Root-level files

---

## Execution Flow

### Phase 1: Initial Scan (2-3 minutes)

**Command executed:**
```bash
npx tsc --noEmit --pretty --listFiles
```

**AI analyzes:**
- Total error count
- Errors by module
- Error severity distribution
- Cross-module dependencies
- Most problematic files

**Output:**
```
🔍 SCANNING ENTIRE APPLICATION...

Found 47 TypeScript errors across 8 modules:

By Module:
- chargebrite: 15 errors (🔴 8 critical, 🟡 5 medium, 🟢 2 low)
- products: 12 errors (🔴 6 critical, 🟡 4 medium, 🟢 2 low)
- shared: 8 errors (🔴 2 critical, 🟡 3 medium, 🟢 3 low)
- classified-ads: 6 errors (🔴 3 critical, 🟡 2 medium, 🟢 1 low)
- events: 4 errors (🔴 2 critical, 🟡 2 medium)
- api: 2 errors (🔴 1 critical, 🟡 1 medium)

By Severity:
- 🔴 CRITICAL: 22 errors (must fix)
- 🟡 MEDIUM: 17 errors (should fix)
- 🟢 LOW: 8 errors (nice to fix)

Scanning complete in 2.4 minutes.
```

### Phase 2: Prioritization (1-2 minutes)

**AI determines fix order:**

1. **Shared code first** (affects all features)
2. **API layer second** (core functionality)
3. **Features by error severity** (most critical first)
4. **Low priority last** (non-blocking)

**Recommended Fix Order:**
```
1. shared (8 errors) - Affects all features
2. api (2 errors) - Core functionality
3. chargebrite (15 errors) - Most errors
4. products (12 errors) - Second most
5. classified-ads (6 errors)
6. events (4 errors)
7. Other modules...
```

### Phase 3: Automated Fixes (10-20 minutes)

**AI fixes errors module by module:**

**Progress updates:**
```
✅ SHARED MODULE FIXED (8/8 errors)
   Time: 2.3 minutes
   Files modified: 4

🔄 FIXING API MODULE (2 errors)...
```

**For each module:**
1. Show errors in that module
2. Apply fixes with explanations
3. Verify fixes
4. Move to next module

### Phase 4: Verification (1-2 minutes)

**Final verification:**
```bash
npx tsc --noEmit
```

**Summary report:**
- Total errors fixed
- Files modified
- Modules updated
- Time taken
- Remaining warnings (if any)

---

## Pre-Flight Checks

Before running full scan, AI verifies:

### ✅ 1. Environment Check
- [ ] Node.js version compatible
- [ ] TypeScript version
- [ ] All dependencies installed
- [ ] No pending git changes (recommend clean working tree)

### ✅ 2. Configuration Check
- [ ] `tsconfig.json` valid
- [ ] Path aliases configured correctly
- [ ] Strict mode settings
- [ ] Include/exclude patterns

### ✅ 3. Schema Validation
- [ ] `prisma/schema.prisma` valid
- [ ] Database field mappings up to date
- [ ] Generated Prisma client matches schema

### ✅ 4. Documentation Reference
**Will check these files during fixes:**
- `prisma/schema.prisma` - Database field names
- `scripts/field-mappings.json` - Field mappings
- `DESIGN_TOKENS_REFERENCE.md` - Design tokens
- `AVAILABLE_COMPONENTS_CATALOG.md` - Component imports
- `FIELD_MAPPING_ISSUE_FOUND.md` - Common pitfalls

---

## Output Format

```
🔧 FULL APPLICATION TYPESCRIPT ERROR REPORT
Scan Date: 2024-01-15 14:30:00
Duration: 18.5 minutes
══════════════════════════════════════════════════════

📊 EXECUTIVE SUMMARY

Total Errors Found: 47
Total Errors Fixed: 47
Success Rate: 100%

Errors by Severity:
- 🔴 CRITICAL: 22 fixed
- 🟡 MEDIUM: 17 fixed
- 🟢 LOW: 8 fixed

Modules Updated: 8
Files Modified: 23
Lines Changed: 156

══════════════════════════════════════════════════════

📁 MODULE BREAKDOWN

┌─────────────────────────────────────────────────┐
│ MODULE: shared (Priority: HIGHEST)              │
└─────────────────────────────────────────────────┘

Errors Found: 8 (🔴 2, 🟡 3, 🟢 3)
Status: ✅ ALL FIXED

Files Modified:
- src/shared/components/ui/button.tsx
- src/shared/hooks/useCustomerData.ts
- src/shared/types/customer.ts
- src/shared/utils/formatting.ts

Key Fixes:
1. Fixed incorrect import path in Button.tsx
2. Added null checks in useCustomerData hook
3. Updated Customer interface to match schema
4. Added type guards in formatting.ts

Impact: High (shared code affects all features)
Time: 2.3 minutes

┌─────────────────────────────────────────────────┐
│ MODULE: api (Priority: HIGH)                    │
└─────────────────────────────────────────────────┘

Errors Found: 2 (🔴 1, 🟡 1)
Status: ✅ ALL FIXED

Files Modified:
- src/api/customers/route.ts

Key Fixes:
1. Fixed database field name (customerId → gsCustomersID)
2. Added proper error type handling

Impact: High (core API functionality)
Time: 1.1 minutes

┌─────────────────────────────────────────────────┐
│ MODULE: chargebrite (Priority: HIGH)            │
└─────────────────────────────────────────────────┘

Errors Found: 15 (🔴 8, 🟡 5, 🟢 2)
Status: ✅ ALL FIXED

Files Modified:
- CustomerListPage.tsx (3 errors)
- SubscriptionCard.tsx (2 errors)
- PlanSelector.tsx (4 errors)
- SubscriptionForm.tsx (3 errors)
- types/subscription.ts (3 errors)

Key Fixes:
1. Database field name corrections (8 instances)
2. Added null/undefined checks (5 instances)
3. Fixed type imports (2 instances)

Impact: High (major feature)
Time: 4.2 minutes

[... more modules ...]

══════════════════════════════════════════════════════

🔍 ERROR PATTERN ANALYSIS

Top Error Patterns:
1. Database field name mismatches (18 occurrences)
   → Fixed by referencing prisma/schema.prisma
   
2. Missing null/undefined checks (12 occurrences)
   → Fixed with optional chaining and null coalescing
   
3. Incorrect import paths (8 occurrences)
   → Fixed using correct path aliases
   
4. Type interface mismatches (5 occurrences)
   → Fixed by updating interfaces
   
5. Implicit any types (4 occurrences)
   → Fixed by adding explicit types

══════════════════════════════════════════════════════

✅ FINAL VERIFICATION

Command: npx tsc --noEmit
Result: ✅ NO ERRORS

All TypeScript errors resolved!
Build will succeed.

══════════════════════════════════════════════════════

📝 POST-FIX RECOMMENDATIONS

1. 🧪 Run comprehensive tests
   Command: npm run test
   
2. 🌐 Test feature pages
   Command: /test-pages
   
3. 🔒 Run linter
   Command: npm run lint
   
4. 📊 Check for design token violations
   Command: npm run check-design-tokens
   
5. ✅ Ready for PR?
   Command: /pr-ready

══════════════════════════════════════════════════════

⏱️ TIME BREAKDOWN

Phase 1: Initial Scan         2.4 min (13%)
Phase 2: Prioritization        1.2 min (6%)
Phase 3: Fixes                14.8 min (80%)
Phase 4: Verification          0.1 min (1%)
───────────────────────────────────────────
Total Time:                   18.5 min

══════════════════════════════════════════════════════

💾 BACKUP RECOMMENDATION

✅ All fixes committed to: feature/typescript-fixes
Git status: 23 files changed, 156 insertions(+), 134 deletions(-)

Recommended next steps:
1. Review changes: git diff main
2. Test thoroughly: /test-pages
3. Create PR: /pr-ready

══════════════════════════════════════════════════════
```

---

## Detailed Module Reports

For each module, AI provides:

### Module Report Template

```
MODULE: [feature-name]
──────────────────────────────────────────────────────

📊 Statistics
- Errors: [count] (🔴 [critical], 🟡 [medium], 🟢 [low])
- Files affected: [count]
- Lines changed: [count]
- Time to fix: [minutes]

🔴 CRITICAL ERRORS

1. [File path]:[line]
   Error: [TypeScript error message]
   
   Root Cause:
   [Explanation of why error occurred]
   
   Fix Applied:
   ```typescript
   // Before
   [problematic code]
   
   // After
   [fixed code]
   ```
   
   Reference: [documentation file]
   Impact: [High/Medium/Low]
   ✅ FIXED

[... more errors ...]

🟡 MEDIUM ERRORS
[Same format as above]

🟢 LOW PRIORITY
[Same format as above]

──────────────────────────────────────────────────────

✅ VERIFICATION
Re-running: npx tsc --noEmit --project src/features/[feature-name]
Result: ✅ NO ERRORS in this module

──────────────────────────────────────────────────────
```

---

## Special Cases

### Cross-Module Dependencies

**AI tracks dependencies:**

```
⚠️ CROSS-MODULE DEPENDENCY DETECTED

Change in: src/shared/types/customer.ts
Affects modules:
- chargebrite (3 files)
- products (2 files)
- classified-ads (1 file)

Action: Will fix all affected modules
```

### Database Schema Issues

**AI validates against schema:**

```
🗄️ DATABASE SCHEMA VALIDATION

Checking all database queries against:
- prisma/schema.prisma
- scripts/field-mappings.json

Found 12 field name mismatches:
- customerId → gsCustomersID (8 occurrences)
- invoiceNumber → InvoiceNumber (4 occurrences)

Fixing all occurrences...
```

### Design Token Violations

**AI checks for hardcoded values:**

```
🎨 DESIGN TOKEN CHECK

Found TypeScript errors related to hardcoded styles:
- Color values in 5 files
- Spacing values in 3 files

Note: These may also violate design token rules.
Run /design-token-check after TS fix for full audit.
```

---

## Usage Examples

### Example 1: Weekly Audit
```
It's Monday morning. Time for weekly TypeScript audit.
/fix-ts-errors-all
```

### Example 2: Pre-Deployment
```
About to deploy to production. Need to ensure no TS errors.
/fix-ts-errors-all
```

### Example 3: After Major Refactor
```
Just finished major refactoring of customer types.
/fix-ts-errors-all
```

### Example 4: After Dependency Update
```
Updated React to v18 and TypeScript to 5.0.
/fix-ts-errors-all
```

### Example 5: Monthly Health Check
```
End of month - running comprehensive health check.
/fix-ts-errors-all
```

---

## Performance Tips

### Optimize for Speed

**1. Run on clean working tree**
```bash
git stash  # Save current changes
/fix-ts-errors-all
git stash pop  # Restore changes
```

**2. Close other applications**
- TypeScript checking is CPU intensive
- Close browser tabs, other IDEs

**3. Run during breaks**
- Takes 15-30 minutes
- Perfect for lunch break or meeting

**4. Use incremental mode**
```bash
# Enable incremental compilation in tsconfig.json
"incremental": true,
"tsBuildInfoFile": ".tsbuildinfo"
```

### When to Use Full Scan vs Module Scan

| Scenario | Command | Time |
|----------|---------|------|
| Daily development | `/fix-ts-errors` | 2-5 min |
| After feature work | `/fix-ts-errors` | 2-5 min |
| Before commit | `/fix-ts-errors` | 2-5 min |
| Weekly audit | `/fix-ts-errors-all` | 15-30 min |
| Pre-deployment | `/fix-ts-errors-all` | 15-30 min |
| After major refactor | `/fix-ts-errors-all` | 15-30 min |
| After TS/React update | `/fix-ts-errors-all` | 15-30 min |

---

## Integration with CI/CD

### GitHub Actions Example

```yaml
name: TypeScript Check

on: [pull_request]

jobs:
  typescript:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx tsc --noEmit
      
      # If fails, AI will fix
      - name: Fix TypeScript errors
        if: failure()
        run: cursor-ai "/fix-ts-errors-all"
```

---

## Best Practices

### ✅ DO
- Run weekly as preventive maintenance
- Run before major deployments
- Run after dependency updates
- Review all changes before committing
- Commit fixes separately from feature work
- Document architectural changes
- Run tests after fixes
- Use module-specific command for daily work

### ❌ DON'T
- Run during active development (use module command)
- Skip verification step
- Apply fixes without understanding them
- Use `any` type to bypass errors
- Ignore warnings (they accumulate)
- Skip testing after fixes
- Mix TypeScript fixes with feature commits

---

## Troubleshooting

### Issue: "Scan taking too long"

**Cause:** Large codebase or slow machine

**Solutions:**
1. Use `/fix-ts-errors` for specific modules instead
2. Fix highest priority modules first
3. Run overnight or during breaks
4. Enable incremental compilation

### Issue: "Too many errors to fix"

**Cause:** Long-standing technical debt

**Solutions:**
1. Fix by module over several days
2. Prioritize critical errors only
3. Create tickets for non-critical errors
4. Use `@ts-expect-error` with TODO comments temporarily

### Issue: "Fixes broke something"

**Cause:** Incorrect fix or misunderstood types

**Solutions:**
1. Review the specific fix that caused issue
2. Use `git diff` to see exactly what changed
3. Revert and ask AI for alternative fix
4. Run tests to identify specific failure

### Issue: "New errors after fixing"

**Cause:** Strict null checks revealed latent bugs

**Solutions:**
1. This is actually good! Caught bugs before runtime
2. Fix the newly revealed errors
3. Add tests for null cases
4. Consider these higher priority

---

## Cost Considerations

**Token Usage:**
- Full scan: ~50,000-100,000 tokens
- Module scan: ~5,000-15,000 tokens

**Recommendations:**
- Use full scan sparingly (weekly, not daily)
- Use module scan for daily development
- Batch fix errors in one session
- Prevents compounding costs

---

## Success Metrics

**Track these over time:**

| Metric | Target | Current |
|--------|--------|---------|
| Total TS Errors | 0 | [count] |
| Critical Errors | 0 | [count] |
| Time to Fix | < 20 min | [time] |
| Modules Error-Free | 100% | [percent] |
| New Errors/Week | < 5 | [count] |

---

## Related Commands

**Workflow Integration:**

```bash
# 1. Fix all TypeScript errors
/fix-ts-errors-all

# 2. Check design tokens
/design-token-check

# 3. Run linter
npm run lint

# 4. Test all pages
/test-pages

# 5. Security audit
/security-audit

# 6. Performance check
/performance-check

# 7. Ready for PR
/pr-ready
```

---

**Comprehensive TypeScript health check for production-ready code!** 🚀

**⏱️ Remember: This takes 15-30 minutes. For daily dev, use `/fix-ts-errors` instead.**


