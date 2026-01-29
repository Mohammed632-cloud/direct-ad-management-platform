# ⚡ Command Aliases - Quick Reference

## Overview

Command aliases provide short, easy-to-remember names for frequently used commands.

---

## 🚀 Quick Aliases

### Code Quality
| Alias | Full Command | Purpose |
|-------|--------------|---------|
| `/clean` | `/cleanup-unused-code` | Remove unused code |
| `/imports` | `/fix-import-paths` | Fix imports |
| `/spacing` | `/fix-spacing-layout` | Fix spacing |
| `/refactor` | `/refactor-cleanup` | Comprehensive cleanup |

### UI Components
| Alias | Full Command | Purpose |
|-------|--------------|---------|
| `/filter` | `/fix-filter-bar` | Fix filter bar |
| `/table` | `/fix-data-table` | Fix data table |
| `/form` | `/fix-form-fields` | Fix form fields |
| `/badges` | `/standardize-status-badges` | Fix badges |
| `/views` | `/implement-view-modes` | Add views |

### Testing
| Alias | Full Command | Purpose |
|-------|--------------|---------|
| `/test` | `/test-page-quick` | Quick test |
| `/test-all` | `/test-pages` | Full test |
| `/test-feature` | `/test-feature-pages` | Feature test |
| `/debug` | `/debug-failing-page` | Debug page |

### Workflow
| Alias | Full Command | Purpose |
|-------|--------------|---------|
| `/pr` | `/pr-ready` | PR check |
| `/preflight` | `/pre-flight-check` | Pre-flight check |
| `/report` | `/command-usage-report` | Usage report |

---

## 📋 Usage Examples

### Daily Cleanup
```bash
# Instead of:
/cleanup-unused-code src/features/email-marketing/
/fix-import-paths src/features/email-marketing/
/fix-spacing-layout src/features/email-marketing/

# Use aliases:
/clean src/features/email-marketing/
/imports src/features/email-marketing/
/spacing src/features/email-marketing/
```

### Before PR
```bash
# Instead of:
/cleanup-unused-code .
/test-page-quick
/pr-ready

# Use aliases:
/clean .
/test
/pr
```

### Page Standardization
```bash
# Instead of:
/fix-filter-bar src/features/email-marketing/pages/FormsPage.tsx
/implement-view-modes src/features/email-marketing/pages/FormsPage.tsx
/fix-data-table src/features/email-marketing/pages/FormsPage.tsx

# Use aliases:
/filter src/features/email-marketing/pages/FormsPage.tsx
/views src/features/email-marketing/pages/FormsPage.tsx
/table src/features/email-marketing/pages/FormsPage.tsx
```

---

## 🎯 Benefits

1. **Faster Typing** - Shorter commands save time
2. **Easier to Remember** - Simple, intuitive names
3. **Better UX** - Less cognitive load
4. **Consistency** - Standard aliases across team

---

## 📝 Implementation

### How to Use Aliases

Aliases work the same way as full commands. Just use the alias instead:

```bash
# Full command
/cleanup-unused-code src/features/email-marketing/

# Alias (same result)
/clean src/features/email-marketing/
```

### Adding New Aliases

To add a new alias, update this file and the command library.

**Guidelines:**
- Keep aliases short (1-2 words)
- Make them intuitive
- Avoid conflicts with existing commands
- Document in this file

---

## 🔗 Related

- **Full Command List:** `.cursor/commands/COMMAND_LIBRARY.md`
- **Cheatsheet:** `.cursor/commands/ALL_COMMANDS_CHEATSHEET.md`
- **Improvements:** `.cursor/commands/COMMAND_LIBRARY_IMPROVEMENTS.md`

---

**Note:** Aliases are documentation-only for now. Cursor will use the full command name from the `.md` file. Consider implementing alias resolution in command prompts if needed.

