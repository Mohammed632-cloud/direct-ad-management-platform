# 🚀 Page Testing Slash Commands - Quick Reference Card

## Commands at a Glance

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      CURSOR PAGE TESTING COMMANDS                       │
└─────────────────────────────────────────────────────────────────────────┘

🚀 /test-page-quick          ⚡ FASTEST - Critical pages only (2 min)
   → Daily morning check
   → Before committing
   → Quick sanity test

🎯 /test-feature-pages       ⚡ FAST - One feature at a time (2-3 min)
   → After working on feature
   → Focused testing
   → Before feature PR

🌍 /test-pages              🐢 SLOW - Everything (5-10 min)
   → Before deployment
   → Weekly health check
   → Comprehensive audit

🔬 /debug-failing-page      🐢 SLOW - One page deep dive (5 min)
   → Page is broken
   → Need help debugging
   → Want detailed analysis

🔄 /test-workflow           ⚡ FAST - User journeys (3-5 min)
   → Test checkout flow
   → Validate UX
   → Integration testing

```

---

## Usage Examples

### Daily Routine
```
/test-page-quick
```
→ Morning check before starting work

### After Feature Development
```
/test-feature-pages
```
→ Choose: Products / Chargebrite / Classified Ads / Events

### Before Deploying
```
/test-pages
```
→ Full comprehensive test

### Debugging
```
/debug-failing-page
```
→ Specify broken page URL

### Testing UX Flow
```
/test-workflow
```
→ Choose: Product Creation / Checkout / Subscription / etc.

---

## Output Legend

```
✅ PASSED       → Page works correctly
❌ FAILED       → Page has errors (needs fixing!)
⭕ NOT IMPLEMENTED → Page doesn't exist yet
⚠️  WARNING     → Page works but has issues
```

---

## Quick Decision Tree

```
┌─ Need to test? ────────────────────────────────────────┐
│                                                         │
│  Quick check?           → /test-page-quick             │
│  One feature?           → /test-feature-pages          │
│  Everything?            → /test-pages                  │
│  One page broken?       → /debug-failing-page          │
│  Test user flow?        → /test-workflow               │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Testing Schedule

| When | Command | Why |
|------|---------|-----|
| **Daily** | `/test-page-quick` | Fast morning check |
| **After Feature** | `/test-feature-pages` | Focused validation |
| **Before PR** | `/test-pages` | Comprehensive check |
| **Weekly** | `/test-pages` | Health audit |
| **Before Deploy** | `/test-pages` | Production readiness |
| **When Stuck** | `/debug-failing-page` | Get help debugging |

---

## Features Available to Test

```
Products              → Product management, creation, wizards
Chargebrite          → Customers, subscriptions, plans, products
Classified Ads       → Ads, publications, checkout, orders
Events               → Event listing, creation, management
Sponsorships         → Sponsorship management
Portal               → Customer portal, branding
Analytics            → Reports and dashboards
```

---

## Pro Tips 💡

### Tip 1: Chain Commands
```
1. /test-page-quick      (find issues)
2. /debug-failing-page   (fix issues)
3. /test-page-quick      (verify fixed)
```

### Tip 2: Before Commits
```
/test-feature-pages → Only test what you changed
```

### Tip 3: Morning Routine
```
/test-page-quick → Fast check (2 min)
```

### Tip 4: Weekly Audit
```
/test-pages → Full check (10 min)
```

### Tip 5: Deep Investigation
```
/debug-failing-page → Get detailed help
```

---

## Requirements

✅ Dev server must be running (`npm run dev`)
✅ Application at http://localhost:5173
✅ Cursor IDE with commands configured

---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Cannot connect" | Run `npm run dev` first |
| "Command not found" | Restart Cursor IDE |
| "All pages failing" | Check dev server is running |

---

## Alternative: NPM Scripts

If you prefer terminal commands:

```bash
npm run test:pages           # Full test
npm run test:pages:verbose   # With details
npm run test:pages:quick     # Quick test
npm run test:pages:html      # HTML report
```

---

## Getting Help

```
📖 Full Guide:        .cursor/commands/SLASH_COMMANDS_GUIDE.md
📖 Testing Guide:     .cursor/commands/test-all-pages.md
📖 Interactive Mode:  .cursor/commands/INTERACTIVE_PAGE_TESTING.md
📖 Quick Start:       .cursor/commands/PAGE_TESTING_QUICK_START.md
📖 All Commands:      .cursor/commands/README.md
```

---

## Success Metrics

```
✅ 0 Failed Pages         → Ready to deploy!
✅ Few Warnings          → Good shape
⚠️  Some Not Implemented → Plan sprints
❌ Multiple Failures     → Fix before proceeding
```

---

## Command Speeds Comparison

```
🚀 /test-page-quick       ████                2 min
⚡ /test-feature-pages    ██████              2-3 min  
⚡ /test-workflow         ████████            3-5 min
🔬 /debug-failing-page    ██████████          5 min
🐢 /test-pages           ████████████████    5-10 min
```

---

## Remember

1. **Start Fast** → Use `/test-page-quick` first
2. **Go Deeper** → Use specific commands as needed
3. **Fix Issues** → Don't ignore warnings
4. **Test Often** → Make it part of your routine
5. **Use Help** → `/debug-failing-page` when stuck

---

## Start Testing Now! 🎉

```
Type / in Cursor chat → Select command → Get results!
```

---

**Print this card and keep it handy!** 📄

