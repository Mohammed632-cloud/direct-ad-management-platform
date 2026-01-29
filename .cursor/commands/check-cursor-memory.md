---
name: check-cursor-memory
description: Check Cursor IDE logs for memory issues and crashes - simple analysis
---

# Check Cursor Memory

Run the Cursor memory log analyzer to check for memory issues and crashes.

## What This Does

Automatically analyzes Cursor logs and reports:
- Memory-related errors
- Crashes
- TypeScript server issues
- Clear recommendations

## Usage

Run this command and it will:
1. Check all Cursor log files
2. Search for memory issues (OOM, heap, allocation errors)
3. Search for crashes (FATAL errors, exceptions)
4. Check TypeScript server issues
5. Provide a simple summary with recommendations

## Command

```powershell
npm run check:cursor-memory
```

Or directly:
```powershell
.\check-cursor-memory.ps1
```

## What You'll See

### If Problems Found:
- 🚨 Memory issues detected
- 🚨 Crashes found
- Clear recommendations on what to do

### If No Problems:
- ✅ No issues found in logs
- Explanation of what this means

## When to Use

- After Cursor crashes
- When Cursor feels slow
- To check if memory fixes are working
- Before reporting issues

## Notes

- No log reading skills needed - the script explains everything
- Results are in plain English
- Provides actionable recommendations




