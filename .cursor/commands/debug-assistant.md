---
name: debug-assistant
description: Help debug errors, issues, and unexpected behavior
---

# 🐛 Debug Assistant

Intelligent debugging help for errors, bugs, and unexpected behavior.

---

## What This Command Does

Analyzes error messages, stack traces, code behavior, and provides:
1. Root cause analysis
2. Step-by-step debugging approach
3. Likely solutions ranked by probability
4. Prevention tips for future

---

## Information to Provide

### **For Errors/Exceptions:**

**Analyze:**
- Error message and full stack trace
- Where error occurs (file, line number, function)
- Error type (TypeError, ReferenceError, Network error, etc.)
- When it occurs (on load, on click, on submit, etc.)

**Ask clarifying questions:**
- What were you doing when error occurred?
- Does it happen consistently or intermittently?
- Any recent code changes?
- What environment (dev, staging, production)?

### **For Unexpected Behavior:**

**Analyze:**
- Expected behavior vs. actual behavior
- Steps to reproduce
- Related code sections
- State/data at time of issue
- Console logs or errors
- Network requests (if relevant)

### **For Performance Issues:**

**Check:**
- Slow renders or freezing
- Memory leaks
- Infinite loops
- Unnecessary re-renders
- Large data processing

---

## Debugging Analysis Structure

### 1. 🔍 Error Analysis

**Understand the error:**
```
Error Type: [TypeError, ReferenceError, etc.]
Error Message: [exact message]
Location: [file:line:column]
Stack Trace Analysis: [key frames from stack]
```

**Immediate context:**
- What code is executing when error occurs?
- What are the variable values at that point?
- What assumptions might be wrong?

### 2. 🎯 Root Cause Identification

**Most likely causes (ranked):**

**1. [Most Probable Cause] - 70% confidence**
- Why: [explanation]
- Evidence: [what suggests this]
- Check: [how to verify]

**2. [Second Most Probable] - 20% confidence**
- Why: [explanation]
- Evidence: [what suggests this]
- Check: [how to verify]

**3. [Less Likely] - 10% confidence**
- Why: [explanation]
- Evidence: [what suggests this]
- Check: [how to verify]

### 3. 🔧 Debugging Steps

**Step-by-step approach:**

**Step 1: Verify the error**
```typescript
// Add console logs to verify values
console.log('Debug - variable name:', variableName);
console.log('Debug - props:', props);
```

**Step 2: Check assumptions**
- [ ] Is data in expected format?
- [ ] Are props being passed correctly?
- [ ] Is component mounted when this runs?
- [ ] Are dependencies loaded?

**Step 3: Isolate the problem**
```typescript
// Comment out sections to isolate
// Try minimal reproduction
```

**Step 4: Add error handling**
```typescript
// Wrap in try-catch to see more details
try {
  // problematic code
} catch (error) {
  console.error('Detailed error:', error);
  console.error('Error stack:', error.stack);
}
```

### 4. 💡 Solutions (Ranked by Likelihood)

**Solution 1: [Most Likely Fix]**
```typescript
// Before (problematic code)
const value = data.items.map(item => item.id);

// After (fixed code)
const value = data?.items?.map(item => item?.id) ?? [];

// Explanation:
// Added optional chaining and nullish coalescing
// to handle undefined/null data
```
**Why this works:** [explanation]
**Risk level:** 🟢 LOW

**Solution 2: [Alternative Fix]**
```typescript
// Alternative approach
if (!data || !Array.isArray(data.items)) {
  console.error('Invalid data format:', data);
  return [];
}
const value = data.items.map(item => item.id);
```
**Why this works:** [explanation]
**Risk level:** 🟢 LOW

**Solution 3: [Structural Fix]**
```typescript
// More robust solution - validate data shape
import { z } from 'zod';

const dataSchema = z.object({
  items: z.array(z.object({
    id: z.string()
  }))
});

const validated = dataSchema.parse(data);
const value = validated.items.map(item => item.id);
```
**Why this works:** [explanation]
**Risk level:** 🟡 MEDIUM (requires adding Zod)

### 5. 🚨 Common Pitfalls for This Error

**Watch out for:**
- [ ] Similar code elsewhere that might have same issue
- [ ] Related errors that might appear
- [ ] Edge cases not yet encountered

### 6. 🛡️ Prevention

**To prevent this in future:**
```typescript
// Add TypeScript types
interface Data {
  items: Array<{ id: string }>;
}

// Add runtime validation
if (!data?.items) {
  throw new Error('Invalid data: missing items array');
}

// Add error boundary
<ErrorBoundary fallback={<ErrorFallback />}>
  <YourComponent />
</ErrorBoundary>
```

### 7. 📊 Debug Checklist

**Have you checked:**
- [ ] Browser console for errors
- [ ] Network tab for failed requests
- [ ] React DevTools for component state
- [ ] Redux DevTools for global state (if using)
- [ ] Source maps are working (code matches line numbers)
- [ ] Correct environment variables loaded
- [ ] All dependencies installed
- [ ] No conflicting package versions

---

## Common Error Patterns

### **Pattern: "Cannot read property 'X' of undefined"**

**Root cause:** Accessing property on undefined/null object

**Quick fixes:**
```typescript
// ❌ Error-prone
const name = user.profile.name;

// ✅ Option 1: Optional chaining
const name = user?.profile?.name;

// ✅ Option 2: Default values
const name = user?.profile?.name ?? 'Unknown';

// ✅ Option 3: Early return
if (!user?.profile) {
  return <div>Loading...</div>;
}
const name = user.profile.name;
```

### **Pattern: "Maximum update depth exceeded"**

**Root cause:** State update in render causing infinite loop

**Quick fixes:**
```typescript
// ❌ Causes infinite loop
function Component() {
  const [count, setCount] = useState(0);
  setCount(count + 1); // Updates on every render!
  return <div>{count}</div>;
}

// ✅ Fix: Use useEffect
function Component() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(count + 1);
  }, []); // Only on mount
  return <div>{count}</div>;
}

// ✅ Better: Event handler
function Component() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      {count}
    </button>
  );
}
```

### **Pattern: "Hooks can only be called inside the body of a function component"**

**Root cause:** Hooks called conditionally or in wrong place

**Quick fixes:**
```typescript
// ❌ Wrong: Conditional hook
function Component({ show }) {
  if (show) {
    const [value, setValue] = useState(''); // Error!
  }
}

// ✅ Fix: Hook at top level
function Component({ show }) {
  const [value, setValue] = useState('');
  if (!show) return null;
  return <input value={value} onChange={e => setValue(e.target.value)} />;
}
```

### **Pattern: Stale closure / state not updating**

**Root cause:** Function closure capturing old state

**Quick fixes:**
```typescript
// ❌ Stale closure
const [count, setCount] = useState(0);
useEffect(() => {
  const interval = setInterval(() => {
    setCount(count + 1); // Always uses initial count (0)
  }, 1000);
  return () => clearInterval(interval);
}, []);

// ✅ Fix: Functional update
const [count, setCount] = useState(0);
useEffect(() => {
  const interval = setInterval(() => {
    setCount(c => c + 1); // Uses current count
  }, 1000);
  return () => clearInterval(interval);
}, []);
```

---

## Report Format

```
🐛 DEBUG ANALYSIS

## Error Summary
Type: TypeError
Message: Cannot read property 'map' of undefined
Location: ProductList.tsx:45
Severity: 🔴 Critical (app crashes)

## Root Cause (85% confidence)
The `products` array is undefined when component first renders.
API call hasn't completed yet, but code assumes data exists.

Evidence:
- Error on line 45: products.map(...)
- products comes from API call on line 20
- No loading state handling
- No data validation before use

## Step-by-Step Debug Approach

1. Verify: Add console.log before line 45
   console.log('Products:', products);
   Expected: undefined on first render

2. Check: Is API call working?
   Check Network tab for /api/products
   Check response status and data shape

3. Isolate: Add loading state
   If loading, don't render products.map

## Recommended Solution (BEST)

[Provide code fix with explanation]

## Quick Fix (IMMEDIATE)

[Provide simple workaround to unblock]

## Long-term Fix (PROPER)

[Provide robust solution with validation]

## Prevention

[How to avoid this in future]
```

---

## Usage Examples

**For an error message:**
```
Getting this error: "Cannot read property 'map' of undefined" in ProductList
/debug-assistant
```

**For unexpected behavior:**
```
My form submits but the data doesn't update on the screen
/debug-assistant
```

**For performance issue:**
```
Component re-renders constantly and causes lag
/debug-assistant
```

**With code context:**
```
This code isn't working as expected:
[paste code]
/debug-assistant
```

---

**Provides intelligent debugging help with actionable solutions!**

























