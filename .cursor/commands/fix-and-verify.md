# Fix and Verify Loop

**Description**: Automatically fix console errors and verify the fix by checking the browser console again.

**Use Case**: When you encounter runtime errors in the browser console, this command will:
1. Analyze the error
2. Apply a fix
3. Instruct you to refresh the page
4. Ask you to paste the new console output
5. Repeat until the page loads without errors

## Usage

1. Copy the error from your browser console
2. Run this command
3. Paste the error when prompted
4. Follow the instructions to refresh your browser
5. Copy the new console output (if any errors remain)
6. The loop continues until no errors remain

## Command Prompt

```
I have a browser console error. Please:

1. **Analyze the error** I'm about to paste
2. **Fix the issue** in the code
3. **Tell me to refresh** the browser at http://localhost:3000
4. **Wait for me to paste** the new console output (or confirm it's working)
5. **Repeat steps 1-4** until the page loads successfully

Here's the current console error:

[PASTE YOUR ERROR HERE]
```

## Alternative: Quick Fix Command

If you just want a one-shot fix without the loop:

```
Fix this browser console error:

[PASTE ERROR HERE]
```

## Tips

- Copy the FULL error stack trace including file names and line numbers
- Include any surrounding console messages that provide context
- If the error mentions a specific component, mention which feature you're working on
- After each fix, do a hard refresh (Ctrl+Shift+R or Cmd+Shift+R) to clear cache

## Example Usage

**Your message:**
```
I have a browser console error. Please fix and verify:

chunk-UOUPSHR4.js:903 Uncaught SyntaxError: Identifier 'subscriptionEventService' has already been declared
    at SubscriptionListPage.tsx:46
```

**AI will:**
1. Find and fix the duplicate import
2. Ask you to refresh
3. Wait for your confirmation or new errors
4. Continue fixing until page loads

## Auto-Loop vs Manual

- **Manual (recommended)**: Paste errors one at a time, allows you to verify each fix
- **Auto (advanced)**: Ask AI to "keep fixing until I confirm it works" - AI will proactively ask for console output after each fix











