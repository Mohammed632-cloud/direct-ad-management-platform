---
name: pr-ready
description: Pre-PR checklist and generate PR description
---

# 🚀 PR Ready Check & Description Generator

Comprehensive pre-pull-request checklist and automatic PR description generation.

---

## Pre-PR Checklist

### 1. Code Quality ✅

**Run checks:**
- [ ] No TypeScript errors (`tsc --noEmit`)
- [ ] No ESLint errors/warnings
- [ ] All tests pass
- [ ] No console.logs in production code
- [ ] No commented-out code blocks
- [ ] No `any` types added

**Files to review:**
- List all modified files
- Highlight any large files (>300 lines changed)
- Flag files that might need careful review

### 2. Design System Compliance ✅

**Reference Documents:**
- `DESIGN_TOKENS_REFERENCE.md` (PRIMARY)
- `.cursorrules` (Token requirements)

**Verify:**
- [ ] All new components use design tokens
- [ ] No hardcoded colors, spacing, or fonts
- [ ] Labels use `var(--label-color)`
- [ ] No new CSS files in feature folders
- [ ] Consistent with existing design patterns

**Quick scan:**
- Run design token check on changed files
- Report any violations

### 3. Architecture Compliance ✅

**Reference Documents:**
- `ENHANCED_MODULAR_ARCHITECTURE.md` (PRIMARY - Complete architecture)
- `PROJECT_ARCHITECTURE.md` (Quick overview)
- `ARCHITECTURE_INDEX.md` (Details)

**Check:**
- [ ] No cross-feature dependencies
- [ ] New features follow structure: components/, hooks/, types/, services/, utils/
- [ ] Shared code in `src/shared/` if used across features
- [ ] Proper TypeScript interfaces exported
- [ ] Index.ts exports for public API

### 4. Accessibility ✅

**Verify:**
- [ ] New interactive elements have keyboard support
- [ ] ARIA labels added where needed
- [ ] Focus indicators visible
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader tested (if major UI changes)

### 5. Testing ✅

**Confirm:**
- [ ] Unit tests for new utilities/hooks
- [ ] Integration tests for new features
- [ ] Edge cases covered
- [ ] Error states tested
- [ ] Test coverage maintained or improved

### 6. Performance ✅

**Check:**
- [ ] No obvious performance issues
- [ ] Large lists virtualized if needed
- [ ] Expensive operations memoized
- [ ] Images optimized
- [ ] No unnecessary re-renders

### 7. Documentation ✅

**Ensure:**
- [ ] Complex logic has comments
- [ ] New features documented (if needed)
- [ ] README updated (if API changed)
- [ ] CHANGELOG updated (if public facing)
- [ ] JSDoc for exported functions/types

### 8. Security ✅

**Review:**
- [ ] No sensitive data in code
- [ ] User input validated
- [ ] XSS vulnerabilities checked
- [ ] No unsafe dependencies added
- [ ] Authentication/authorization working

### 9. Breaking Changes ✅

**Identify:**
- [ ] Any API changes that break existing code?
- [ ] Changed component props?
- [ ] Removed exports?
- [ ] Database migrations needed?
- [ ] Configuration changes required?

**If breaking changes:**
- Document them clearly
- Add migration guide
- Consider deprecation path

### 10. Build & Deploy ✅

**Verify:**
- [ ] Production build succeeds
- [ ] No build warnings
- [ ] Bundle size acceptable (check size diff)
- [ ] Environment variables documented
- [ ] Deployment steps clear (if needed)

---

## Generate PR Description

After checklist, generate comprehensive PR description:

### **Template Format:**

```markdown
## 🎯 What

Brief description of what this PR does (1-2 sentences)

## 🔧 Changes

**Features:**
- ✨ Added [feature description]
- ✨ Implemented [feature description]

**Bug Fixes:**
- 🐛 Fixed [bug description]
- 🐛 Resolved [issue description]

**Refactoring:**
- ♻️  Refactored [description]
- ♻️  Improved [description]

**Documentation:**
- 📝 Updated [what was documented]

**Testing:**
- ✅ Added tests for [what]

## 📁 Files Changed

**New Files:** (list)
**Modified Files:** (list with brief description)
**Deleted Files:** (list)

## 🧪 Testing

**How to test:**
1. Step-by-step instructions
2. Expected behavior
3. Edge cases to verify

**Test Coverage:**
- Unit tests: [description]
- Integration tests: [description]
- Manual testing done: [description]

## 🎨 Design System

- ✅ All design tokens used
- ✅ No hardcoded values
- ✅ Follows architecture guidelines
- ✅ Accessibility verified

## ⚠️  Breaking Changes

- [ ] None
- [ ] Yes (describe below)

[If yes, provide migration guide]

## 📸 Screenshots / Videos

[If UI changes, suggest including screenshots]
- Before:
- After:

## 🔗 Related Issues

Closes #[issue number]
Related to #[issue number]

## 📋 Checklist for Reviewers

- [ ] Code follows project conventions
- [ ] Design tokens used correctly
- [ ] Architecture guidelines followed
- [ ] Tests are adequate
- [ ] Documentation is clear
- [ ] No obvious bugs or issues

## 💡 Additional Context

[Any additional information reviewers should know]

## 🚀 Deployment Notes

[Any special deployment considerations]
- Database migrations: Yes/No
- Environment variables: List if any
- Feature flags: List if any
```

---

## Report Format

**First: Show checklist results**
```
✅ Code Quality: PASS
✅ Design System: PASS
⚠️  Accessibility: 2 issues found (see details)
✅ Testing: PASS
✅ Documentation: PASS
🚨 Breaking Changes: 1 found (see details)
```

**Second: List any issues that need fixing**
```
⚠️  Accessibility Issues:
1. Line 45 in ProductCard: Button missing aria-label
2. Line 89 in ProductModal: Color contrast 3.1:1 (needs 4.5:1)

🚨 Breaking Changes Detected:
1. ProductFormModal props changed:
   - Removed: `onCancel` prop
   - Added: `onClose` prop
   - Migration: Rename all onCancel → onClose in consuming components
```

**Third: Generate ready-to-use PR description**
```
📝 Generated PR Description (copy-paste ready):

[Full PR description formatted and ready to paste into GitHub]
```

---

## Usage Tips

**Run before creating PR:**
```
/pr-ready
```

**After fixing issues:**
```
Fixed the accessibility issues, ready now?
/pr-ready
```

**For specific files:**
```
Check if these files are PR ready: ProductForm.tsx, ProductCard.tsx
/pr-ready
```

---

**Provides complete readiness assessment with ready-to-use PR description!**

