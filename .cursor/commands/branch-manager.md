---
name: branch-manager
description: Track current branch and switch to Chargebrite branch
---

# 🌿 Branch Manager - Simple Branch Tracking

## Purpose

Track your current branch and ensure commits go to the correct branch. Switch easily between your current branch and the Chargebrite branch.

- **Current branch:** :feature/mirabel-ui-graphql-mark`
- **Chargebrite branch:** `DEV-35906-new-chargebrite-mirabel-ui-graphql`

---


## 📖 Examples

### Check Current Branch
```

### Switch to Chargebrite
```
User: /branch-manager chargebrite

Assistant:
  📍 Current branch: feature/mirabel-ui-graphql-mark
  🔄 Switching to DEV-35906-new-chargebrite-mirabel-ui-graphql...
  ✅ Now on Chargebrite branch
  📍 Current branch: DEV-35906-new-chargebrite-mirabel-ui-graphql
```

### Commit After Switching
```
User: /branch-manager commit "Add Chargebrite feature"

Assistant:
  📍 Current branch: DEV-35906-new-chargebrite-mirabel-ui-graphql
  ✅ Committing to Chargebrite branch
  📦 Staging changes...
  💾 Committing: "Add Chargebrite feature"
  ✅ Commit successful
```

### Switch Back to Main
```
User: /branch-manager main

Assistant:
  📍 Current branch: DEV-35906-new-chargebrite-mirabel-ui-graphql
  🔄 Switching to feature/mirabel-ui-graphql-mark...
  ✅ Now on main feature branch
  📍 Current branch: feature/mirabel-ui-graphql-mark
```

---

## 🔧 Branch Mappings

- `chargebrite` → `DEV-35906-new-chargebrite-mirabel-ui-graphql`
- `main` → `feature/mirabel-ui-graphql-mark`
-  
