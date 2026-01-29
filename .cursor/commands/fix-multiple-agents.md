---
name: fix-multiple-agents
description: Fix Cursor crashes when running multiple AI agents - sets up environment and provides recommendations
---

# Fix Multiple Agents Memory Issue

Fixes Cursor OOM crashes when running multiple AI agents simultaneously.

## What This Does

1. Checks if Node.js memory is increased (needed for multiple agents)
2. Clears Cursor cache (can cause memory issues)
3. Provides step-by-step instructions
4. Shows memory recommendations

## Usage

```powershell
npm run fix:cursor-agents
```

## The Problem

**Running 4 Cursor AI agents at once causes OOM crashes:**
- Each agent uses 200-500MB memory
- 4 agents = 800MB-2GB+ just for agents
- Combined with TypeScript server = exceeds memory limit

## The Solution

### Step 1: Increase Node.js Memory (REQUIRED)

1. Press `Win + R`
2. Type: `sysdm.cpl` and press Enter
3. Click "Advanced" tab
4. Click "Environment Variables"
5. Under "System variables", click "New"
6. Add:
   - **Name:** `NODE_OPTIONS`
   - **Value:** `--max-old-space-size=8192`
7. Click OK on all dialogs
8. **RESTART COMPUTER** (required!)

### Step 2: Run the Fix Script

```powershell
npm run fix:cursor-agents
```

This will:
- Check if NODE_OPTIONS is set correctly
- Clear Cursor cache
- Show memory recommendations

### Step 3: Limit Agents (Workaround)

Until Cursor fixes this:
- **Don't run 4 agents simultaneously**
- Use **1-2 agents maximum** at a time
- Wait for one to finish before starting another

## Expected Results

After setting NODE_OPTIONS and restarting:
- ✅ Can run 2-4 agents simultaneously (with 8GB Node.js limit)
- ✅ No more OOM crashes
- ✅ Stable operation

## Notes

- This is a **Cursor IDE limitation**, not your codebase
- Cursor doesn't officially support 4+ concurrent agents
- Workaround: Limit to 1-2 agents or increase memory
- Must restart computer for environment variable to take effect



