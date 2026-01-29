# 📊 Slash Command Usage Tracking

## Overview

This document describes how to implement usage tracking for slash commands to identify popular commands, usage patterns, and opportunities for improvement.

---

## 🎯 Goals

1. **Track Command Usage:** Know which commands are used most frequently
2. **Identify Popular Commands:** Understand what developers find most useful
3. **Find Unused Commands:** Identify commands that could be removed or improved
4. **Usage Patterns:** Understand when and how commands are used
5. **Improvement Opportunities:** Data-driven decisions on command enhancements

---

## 📋 Implementation Options

### Option 1: Simple Log File (Recommended for Start)

**Pros:**
- Easy to implement
- No dependencies
- Works immediately

**Cons:**
- Manual analysis required
- No real-time insights

**Implementation:**

1. Create a usage log file: `.cursor/commands/usage-log.json`

```json
{
  "commands": {
    "fix-filter-bar": {
      "count": 45,
      "lastUsed": "2024-01-15T10:30:00Z",
      "files": [
        "src/features/email-marketing/pages/FormsPage.tsx",
        "src/features/subscription-management/pages/PlansPage.tsx"
      ]
    },
    "cleanup-unused-code": {
      "count": 32,
      "lastUsed": "2024-01-15T09:15:00Z",
      "files": []
    }
  },
  "lastUpdated": "2024-01-15T10:30:00Z"
}
```

2. Update each command to log usage:

```markdown
---
name: fix-filter-bar
description: Standardize filter bar layout
---

# Fix Filter Bar

<!-- Usage tracking - automatically logged -->
<!-- COMMAND_USED: fix-filter-bar -->
<!-- TIMESTAMP: 2024-01-15T10:30:00Z -->
<!-- FILE: src/features/email-marketing/pages/FormsPage.tsx -->

[Command content...]
```

3. Create a script to parse logs: `scripts/parse-command-usage.js`

---

### Option 2: Git-Based Tracking (Advanced)

**Pros:**
- Automatic tracking via git hooks
- Historical data
- No manual logging

**Cons:**
- Requires git hook setup
- More complex

**Implementation:**

1. Create git hook: `.git/hooks/post-commit`

```bash
#!/bin/bash
# Track command usage from commit messages
if [[ "$1" == *"/fix-filter-bar"* ]]; then
  echo "$(date -Iseconds),fix-filter-bar" >> .cursor/commands/usage-log.csv
fi
```

2. Parse commit messages for command usage patterns

---

### Option 3: Cursor Extension/Plugin (Future)

**Pros:**
- Real-time tracking
- Rich analytics
- Automatic

**Cons:**
- Requires extension development
- Not currently available

**Future Implementation:**
- Cursor API integration
- Real-time dashboard
- Usage analytics UI

---

## 🚀 Recommended Implementation (Option 1)

### Step 1: Create Usage Log Structure

Create `.cursor/commands/usage-log.json`:

```json
{
  "version": "1.0",
  "commands": {},
  "metadata": {
    "lastUpdated": null,
    "totalCommands": 0,
    "totalUsage": 0
  }
}
```

### Step 2: Create Logging Script

Create `scripts/log-command-usage.js`:

```javascript
const fs = require('fs');
const path = require('path');

const USAGE_LOG_PATH = path.join(__dirname, '../.cursor/commands/usage-log.json');

function logCommandUsage(commandName, filePath = null) {
  let log = {};
  
  if (fs.existsSync(USAGE_LOG_PATH)) {
    log = JSON.parse(fs.readFileSync(USAGE_LOG_PATH, 'utf8'));
  } else {
    log = {
      version: "1.0",
      commands: {},
      metadata: {
        lastUpdated: null,
        totalCommands: 0,
        totalUsage: 0
      }
    };
  }

  // Initialize command if not exists
  if (!log.commands[commandName]) {
    log.commands[commandName] = {
      count: 0,
      firstUsed: null,
      lastUsed: null,
      files: [],
      averageTimeBetweenUses: null
    };
  }

  // Update command stats
  const command = log.commands[commandName];
  command.count += 1;
  command.lastUsed = new Date().toISOString();
  
  if (!command.firstUsed) {
    command.firstUsed = command.lastUsed;
  }

  // Track file usage
  if (filePath && !command.files.includes(filePath)) {
    command.files.push(filePath);
    // Keep only last 10 files
    if (command.files.length > 10) {
      command.files = command.files.slice(-10);
    }
  }

  // Update metadata
  log.metadata.lastUpdated = new Date().toISOString();
  log.metadata.totalCommands = Object.keys(log.commands).length;
  log.metadata.totalUsage = Object.values(log.commands).reduce((sum, cmd) => sum + cmd.count, 0);

  // Write log
  fs.writeFileSync(USAGE_LOG_PATH, JSON.stringify(log, null, 2));
  
  return log;
}

// Export for use in commands
module.exports = { logCommandUsage };

// CLI usage
if (require.main === module) {
  const commandName = process.argv[2];
  const filePath = process.argv[3] || null;
  
  if (!commandName) {
    console.error('Usage: node log-command-usage.js <command-name> [file-path]');
    process.exit(1);
  }
  
  logCommandUsage(commandName, filePath);
  console.log(`Logged usage: ${commandName}`);
}
```

### Step 3: Create Usage Report Command

Create `.cursor/commands/command-usage-report.md`:

```markdown
---
name: command-usage-report
description: Generate usage report for all slash commands
---

# Command Usage Report

Generate a comprehensive usage report showing:
- Most used commands
- Least used commands
- Usage trends
- File associations
- Recommendations

## Usage

```
/command-usage-report
```

## Output

The command will:
1. Read `.cursor/commands/usage-log.json`
2. Generate a markdown report
3. Show top 10 most used commands
4. Show commands with no usage
5. Provide recommendations

## Report Sections

1. **Top Commands** - Most frequently used
2. **Unused Commands** - Commands never used
3. **Usage Trends** - Growth/decline patterns
4. **File Associations** - Which files trigger which commands
5. **Recommendations** - Based on usage data
```

### Step 4: Update Command Templates

Add logging instruction to each command:

```markdown
---
name: fix-filter-bar
description: Standardize filter bar layout
---

# Fix Filter Bar

**Note:** Usage of this command is automatically tracked. See `.cursor/commands/USAGE_TRACKING.md` for details.

[Command content...]
```

### Step 5: Manual Logging (Until Automated)

For now, manually log usage by running:

```bash
node scripts/log-command-usage.js fix-filter-bar src/features/email-marketing/pages/FormsPage.tsx
```

Or add to command prompts to track automatically.

---

## 📊 Usage Report Format

### Top Commands Report

```markdown
# Command Usage Report
Generated: 2024-01-15

## Top 10 Most Used Commands

1. `/fix-filter-bar` - 45 uses
   - Last used: 2024-01-15
   - Files: 12 different files
   
2. `/cleanup-unused-code` - 32 uses
   - Last used: 2024-01-15
   - Files: 8 different files

3. `/test-page-quick` - 28 uses
   - Last used: 2024-01-14
   - Files: N/A (global command)

...

## Unused Commands (Consider Removing)

- `/dead-code-removal` - 0 uses (duplicate of `/cleanup-unused-code`)
- `/remove-dead-code` - 0 uses (duplicate of `/cleanup-unused-code`)

## Recommendations

1. **Consolidate Duplicates:** Remove `/dead-code-removal` and `/remove-dead-code`
2. **Enhance Popular:** `/fix-filter-bar` is most used - consider adding more auto-fixes
3. **Document Unused:** Commands with 0 uses may need better documentation
```

---

## 🔄 Automated Tracking (Future)

### Integration with Cursor

If Cursor provides an API or hook system:

1. **Command Execution Hook:** Track when commands are executed
2. **Success/Failure Tracking:** Track command outcomes
3. **Performance Metrics:** Track command execution time
4. **User Feedback:** Collect user ratings

### Example Integration

```typescript
// Hypothetical Cursor API
Cursor.onCommandExecute((commandName, context) => {
  logCommandUsage(commandName, context.filePath);
  
  // Track performance
  const startTime = Date.now();
  
  return {
    onComplete: (success) => {
      const duration = Date.now() - startTime;
      logCommandPerformance(commandName, duration, success);
    }
  };
});
```

---

## 📈 Analytics Dashboard (Future)

### Features

1. **Real-time Dashboard:**
   - Command usage over time
   - Most popular commands
   - Usage by file/feature

2. **Trends:**
   - Growth/decline in command usage
   - Seasonal patterns
   - Feature-specific usage

3. **Recommendations:**
   - Commands to enhance
   - Commands to remove
   - New command opportunities

---

## 🎯 Next Steps

1. ✅ Create usage log structure
2. ✅ Create logging script
3. ⏳ Add logging to commands (manual for now)
4. ⏳ Create usage report command
5. ⏳ Generate first usage report
6. ⏳ Set up automated tracking (when available)

---

## 📝 Notes

- **Privacy:** Usage logs only track command names and file paths, not code content
- **Storage:** Logs are stored locally in `.cursor/commands/usage-log.json`
- **Analysis:** Reports can be generated on-demand
- **Future:** Consider cloud-based analytics if team grows

---

**Status:** Implementation guide ready, awaiting manual integration or Cursor API availability.

