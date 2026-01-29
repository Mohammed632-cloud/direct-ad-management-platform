---
name: Summarize: Day
description: Generate a copyable summary of your work from the last 24 hours
---

# 📊 Daily Work Summary (Last 24 Hours)

Generate a concise, copy-friendly summary of your code changes from the **last 24 hours** for sharing with your team.

---

## Instructions for AI

When the user runs `/Summarize: Day`, perform the following steps:

### Step 1: Get Git Statistics for Last 24 Hours

Run these git commands to gather data from the last 24 hours only:

```bash
# Get commits from the last 24 hours
git log --since="24 hours ago" --oneline

# Get diff stats for commits in the last 24 hours
git log --since="24 hours ago" --stat --pretty=format:""

# Get number of lines added/deleted in the last 24 hours
git log --since="24 hours ago" --shortstat --pretty=format:"" | grep -v "^$"

# Get list of changed files with their stats (last 24 hours)
git log --since="24 hours ago" --numstat --pretty=format:""

# Get the first and last commit hashes from the last 24 hours for accurate diff
FIRST_COMMIT=$(git log --since="24 hours ago" --reverse --format="%H" | head -1)
LAST_COMMIT=$(git log --since="24 hours ago" --format="%H" | head -1)

# If commits exist, get the combined diff
if [ -n "$FIRST_COMMIT" ]; then
  git diff ${FIRST_COMMIT}^..${LAST_COMMIT} --shortstat
fi
```

**If no commits exist in the last 24 hours:**
- Report that no commits were made in the last 24 hours
- Show the most recent commit date/time for reference

### Step 2: Extract Chat History (Last 24 Hours)

Skip chat history extraction. The daily summary should be based on git activity only.

### Step 3: Categorize by Module

Group changed files by their feature/module directory:
- `src/features/[module-name]/` → Module name
- `backend/` → Backend
- `prisma/` → Database/Schema
- `scripts/` → Scripts/Tooling
- `docs/` or root `.md` files → Documentation
- `src/shared/` → Shared Components
- `test-results/` or `*.spec.ts` → Testing

### Step 4: Generate Plain Text Summary

**Output this exact format (easy to copy):**

```
═══════════════════════════════════════════════════════════════
                 📊 DAILY WORK SUMMARY (24 HOURS)
═══════════════════════════════════════════════════════════════

📅 Period: [Start DateTime] → [End DateTime]
🔀 Branch: [Branch Name]
📝 Commits: [Number of commits in last 24 hours]

───────────────────────────────────────────────────────────────
                    📈 CODE STATISTICS
───────────────────────────────────────────────────────────────

  ✅ Lines Added:     +[number]
  ❌ Lines Deleted:   -[number]
  📁 Files Changed:   [number]
  📊 Net Change:      [+/- number]

───────────────────────────────────────────────────────────────
                    📦 CHANGES BY MODULE
───────────────────────────────────────────────────────────────

🔹 [Module Name 1]
   • [Brief description of what was changed/added]
   • [Another change if applicable]
   Files: [count] | +[added] / -[deleted] lines

🔹 [Module Name 2]
   • [Brief description]
   Files: [count] | +[added] / -[deleted] lines

[Continue for each module...]

───────────────────────────────────────────────────────────────
                    📋 COMMITS (Last 24 Hours)
───────────────────────────────────────────────────────────────

• [HH:MM] [commit hash] - [commit message]
• [HH:MM] [commit hash] - [commit message]
• [HH:MM] [commit hash] - [commit message]
[List all commits from the last 24 hours]

───────────────────────────────────────────────────────────────
                    ✨ HIGHLIGHTS
───────────────────────────────────────────────────────────────

• [Key feature or significant change 1]
• [Key feature or significant change 2]
• [Key feature or significant change 3]

═══════════════════════════════════════════════════════════════
```

### Step 5: Provide Copy Button

After generating the summary, display:

```
📋 **COPY THE SUMMARY ABOVE** 

Click the copy icon (📋) in the top-right corner of the code block above,
or triple-click to select all text and copy.

Ready to paste into Slack, Teams, or email!
```

---

## Example Output

Here's what the output should look like:

```
═══════════════════════════════════════════════════════════════
                 📊 DAILY WORK SUMMARY (24 HOURS)
═══════════════════════════════════════════════════════════════

📅 Period: Dec 24, 2025 4:30 PM → Dec 25, 2025 4:30 PM
🔀 Branch: feature/mirabel-ui-graphql-mark
📝 Commits: 8 commits

───────────────────────────────────────────────────────────────
                    📈 CODE STATISTICS
───────────────────────────────────────────────────────────────

  ✅ Lines Added:     +1,247
  ❌ Lines Deleted:   -389
  📁 Files Changed:   34
  📊 Net Change:      +858

───────────────────────────────────────────────────────────────
                    📦 CHANGES BY MODULE
───────────────────────────────────────────────────────────────

🔹 Subscription Management
   • Enhanced lifecycle operations and batch processing
   • Added currency settings validation
   Files: 12 | +450 / -120 lines

🔹 Events & Booth Management
   • Fixed booth reservation validation
   • Updated ticket purchase flow
   Files: 8 | +320 / -89 lines

🔹 Shared Components
   • Added new form field component
   • Updated design tokens
   Files: 6 | +280 / -95 lines

🔹 Documentation
   • Updated API documentation
   • Added testing guides
   Files: 4 | +120 / -45 lines

🔹 Backend/GraphQL
   • Fixed resolver edge cases
   • Added new query endpoints
   Files: 4 | +77 / -40 lines

───────────────────────────────────────────────────────────────
                    📋 COMMITS (Last 24 Hours)
───────────────────────────────────────────────────────────────

• 16:15 f28eba5 - feat: add booth reservation validation
• 14:30 a91bc23 - fix: subscription lifecycle edge cases
• 12:45 c83de47 - feat: new form field component
• 11:20 b72cf91 - docs: update API documentation
• 10:05 e94af28 - refactor: optimize query performance
• 09:30 d61bc83 - fix: ticket purchase flow bug
• 08:15 f39ae52 - feat: currency settings validation
• 07:00 a28cd71 - chore: update design tokens

───────────────────────────────────────────────────────────────
                    ✨ HIGHLIGHTS
───────────────────────────────────────────────────────────────

• Added booth reservation validation system
• Fixed critical subscription lifecycle bugs
• New reusable form field component

═══════════════════════════════════════════════════════════════
```

---

## No Commits Scenario

If no commits were made in the last 24 hours, output:

```
═══════════════════════════════════════════════════════════════
                 📊 DAILY WORK SUMMARY (24 HOURS)
═══════════════════════════════════════════════════════════════

📅 Period: [Start DateTime] → [End DateTime]
🔀 Branch: [Branch Name]

───────────────────────────────────────────────────────────────
                    ℹ️ NO RECENT ACTIVITY
───────────────────────────────────────────────────────────────

No commits were made in the last 24 hours.

📌 Most Recent Commit:
   [Date/Time] - [Commit Hash] - [Message]

═══════════════════════════════════════════════════════════════
```

---

## Tips

1. **For Slack/Teams:** The plain text format works great - just copy and paste
2. **For Daily Standups:** Perfect for sharing what you accomplished yesterday
3. **For Status Updates:** Quick overview of your recent contributions
4. **For Email:** The box characters render in most email clients
5. **Privacy Note:** Summary is derived from git history only

---

**Quick, copyable daily summaries for team communication! 📊**
