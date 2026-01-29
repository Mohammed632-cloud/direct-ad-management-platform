# Managing Dropdown Options

This directory contains simple arrays for managing dropdown options throughout the application. No admin interface needed - just edit the files directly.

## Time Tracking Options

**File:** `timeTrackingOptions.ts`

### Adding New Projects
```typescript
// Just add to the PROJECT_OPTIONS array:
export const PROJECT_OPTIONS = [
  // ... existing options
  { value: 'new-project', label: 'New Project Name' }
]
```

### Adding New Project Types
```typescript
// Just add to the PROJECT_TYPE_OPTIONS array:
export const PROJECT_TYPE_OPTIONS = [
  // ... existing options
  { value: 'new-type', label: 'New Type Name' }
]
```

## How It Works

1. **Edit the file** - Add/remove/modify options in the arrays
2. **Save** - Changes appear immediately in all dropdowns
3. **No restart needed** - Hot reload picks up changes automatically

## Benefits

- ✅ **No admin interface needed** - Direct code editing
- ✅ **Immediate updates** - Changes appear instantly
- ✅ **Version controlled** - All changes tracked in git
- ✅ **Type safe** - TypeScript ensures consistency
- ✅ **Centralized** - One place to manage all options

## Future Enhancement

If you later need user-managed options, these arrays can easily be replaced with database calls without changing the component code.