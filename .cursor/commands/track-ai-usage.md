# Track AI-Assisted Commits

This command helps you analyze whether code changes were made manually or with Cursor AI assistance.

## ⚡ Performance

The hooks are **highly optimized** and have **minimal impact**:
- **Execution time**: < 10ms (typically 2-5ms)
- **No process scanning**: Skips slow operations
- **Fast checks only**: Environment variables + directory checks

Test performance: `npm run test:hook-performance`

## Quick Commands

```bash
# View AI commit statistics (last 30 days)
npm run track:ai-commits

# View last week
npm run track:ai-commits:week

# Export as JSON
npm run track:ai-commits:json

# Export as Markdown
npm run track:ai-commits:md
```

## How It Works

The system automatically tracks commits by:

1. **Detecting Cursor AI** when you commit (via git hook)
2. **Adding metadata** to commit messages:
   ```
   AI-Assisted: true
   AI-Tool: Cursor
   AI-Detected-At: 2024-01-15T10:30:00Z
   ```
3. **Analyzing history** to generate statistics

## Custom Analysis

```bash
# Analyze specific time period
node scripts/track-ai-commits.js --days 14

# Filter by author
node scripts/track-ai-commits.js --author "John Doe"

# Save to file
node scripts/track-ai-commits.js --format markdown --output report.md
```

## Viewing in Git

```bash
# Find all AI-assisted commits
git log --grep="AI-Assisted: true"

# Count AI vs manual
git log --grep="AI-Assisted: true" --oneline | wc -l
```

## Documentation

Full documentation: `docs/AI_COMMIT_TRACKING.md`

