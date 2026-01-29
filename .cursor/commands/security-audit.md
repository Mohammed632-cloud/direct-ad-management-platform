---
name: security-audit
description: Security vulnerability assessment and fixes
---

# 🔒 Security Audit

Comprehensive security vulnerability assessment with actionable fixes.

---

## Security Check Categories

### 1. 🔐 Authentication & Authorization

**Check for:**
- Unauthenticated API calls
- Missing authorization checks
- Insecure token storage
- Password handling issues
- Session management problems

**Analysis:**

#### Token Storage
```typescript
// ❌ CRITICAL: Token in localStorage vulnerable to XSS
localStorage.setItem('authToken', token);

// ✅ BETTER: HttpOnly cookie (set by server)
// Server sets: Set-Cookie: authToken=xxx; HttpOnly; Secure; SameSite=Strict

// If must use localStorage (less secure):
// 1. Add Content Security Policy
// 2. Sanitize all user input
// 3. Use short-lived tokens with refresh tokens
```

#### Authorization Checks
```typescript
// ❌ CRITICAL: Client-side only authorization
function AdminPanel() {
  const { user } = useAuth();
  
  if (user.role !== 'admin') {
    return <div>Not authorized</div>;
  }
  
  // Anyone can bypass this by editing localStorage!
  return <AdminControls />;
}

// ✅ REQUIRED: Server-side validation
// Frontend check for UX:
function AdminPanel() {
  const { user } = useAuth();
  const { data, error } = useSWR('/api/admin/data', fetchWithAuth);
  
  if (error?.status === 403) {
    return <div>Not authorized</div>;
  }
  
  return <AdminControls data={data} />;
}

// Backend MUST validate:
// app.get('/api/admin/data', requireAuth, requireAdmin, (req, res) => {
//   if (req.user.role !== 'admin') {
//     return res.status(403).json({ error: 'Forbidden' });
//   }
//   // ...
// });
```

---

### 2. 🛡️ Cross-Site Scripting (XSS)

**Check for:**
- Rendering user input without sanitization
- Using dangerouslySetInnerHTML
- Inline event handlers with user data
- Unvalidated URLs in links/redirects

**Analysis:**

#### Prevent XSS
```typescript
// ❌ CRITICAL: XSS vulnerability
function UserComment({ comment }) {
  return <div dangerouslySetInnerHTML={{ __html: comment.text }} />;
  // If comment.text = "<script>alert('XSS')</script>", it executes!
}

// ✅ FIX: Use text content (React escapes automatically)
function UserComment({ comment }) {
  return <div>{comment.text}</div>;
  // React automatically escapes HTML
}

// ✅ If HTML needed: Use DOMPurify
import DOMPurify from 'dompurify';

function UserComment({ comment }) {
  const sanitized = DOMPurify.sanitize(comment.text);
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />;
}
```

#### URL Validation
```typescript
// ❌ CRITICAL: Open redirect vulnerability
function RedirectLink({ url }) {
  return <a href={url}>Click here</a>;
  // url could be: javascript:alert('XSS')
  // or: https://malicious-site.com
}

// ✅ FIX: Validate URLs
function RedirectLink({ url }) {
  const isValidUrl = (url) => {
    try {
      const parsed = new URL(url, window.location.origin);
      // Only allow http/https
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  };
  
  if (!isValidUrl(url)) {
    return <span>Invalid link</span>;
  }
  
  return <a href={url} rel="noopener noreferrer">Click here</a>;
}
```

---

### 3. 🔒 Data Exposure

**Check for:**
- Sensitive data in client-side code
- API keys in frontend
- PII in logs or error messages
- Verbose error messages
- Unencrypted sensitive data

**Analysis:**

#### Sensitive Data
```typescript
// ❌ CRITICAL: API key exposed in frontend
const STRIPE_SECRET_KEY = 'sk_live_xxx'; // NEVER DO THIS!

fetch('/api/payment', {
  headers: { 'X-API-Key': STRIPE_SECRET_KEY }
});

// ✅ FIX: Use environment variables for public keys only
const STRIPE_PUBLIC_KEY = import.meta.env.VITE_STRIPE_PUBLIC_KEY; // pk_xxx only!

// Secret keys MUST stay on server
// Server handles sensitive operations
```

#### Error Messages
```typescript
// ❌ SECURITY ISSUE: Exposing internal details
function LoginForm() {
  const handleSubmit = async (credentials) => {
    try {
      await login(credentials);
    } catch (error) {
      setError(error.message); // "Invalid password for user@example.com from IP 192.168.1.1"
      // Reveals too much information!
    }
  };
}

// ✅ FIX: Generic error messages
function LoginForm() {
  const handleSubmit = async (credentials) => {
    try {
      await login(credentials);
    } catch (error) {
      // Log full error server-side for debugging
      console.error('Login error:', error);
      
      // Show generic message to user
      setError('Invalid email or password');
    }
  };
}
```

---

### 4. 📡 API Security

**Check for:**
- Missing CSRF protection
- No rate limiting
- Unvalidated input
- SQL injection potential
- Missing CORS configuration

**Analysis:**

#### Input Validation
```typescript
// ❌ CRITICAL: No input validation
function SearchProducts({ query }) {
  useEffect(() => {
    fetch(`/api/products?search=${query}`)
      .then(r => r.json())
      .then(setResults);
  }, [query]);
  // query could be: '; DROP TABLE products; --
}

// ✅ FIX: Validate and sanitize input
function SearchProducts({ query }) {
  useEffect(() => {
    // Validate
    if (!query || query.length > 100) return;
    
    // Encode for URL
    const encoded = encodeURIComponent(query);
    
    fetch(`/api/products?search=${encoded}`)
      .then(r => r.json())
      .then(setResults);
  }, [query]);
}

// ✅ CRITICAL: Server MUST use parameterized queries
// Backend:
// const results = await db.query(
//   'SELECT * FROM products WHERE name LIKE ?',
//   [`%${sanitizedQuery}%`]
// ); // Prevents SQL injection
```

#### CSRF Protection
```typescript
// ❌ ISSUE: No CSRF token
function DeleteButton({ productId }) {
  const handleDelete = () => {
    fetch(`/api/products/${productId}`, { method: 'DELETE' });
  };
  
  return <button onClick={handleDelete}>Delete</button>;
}

// ✅ FIX: Include CSRF token
function DeleteButton({ productId }) {
  const csrfToken = useCSRFToken(); // Get from meta tag or API
  
  const handleDelete = () => {
    fetch(`/api/products/${productId}`, {
      method: 'DELETE',
      headers: {
        'X-CSRF-Token': csrfToken
      }
    });
  };
  
  return <button onClick={handleDelete}>Delete</button>;
}
```

---

### 5. 🔑 Dependency Vulnerabilities

**Check for:**
- Outdated packages with known vulnerabilities
- Unused dependencies
- Packages from untrusted sources
- Missing package lock file

**Commands to run:**
```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Check specific package
npm audit --package=package-name

# Generate detailed report
npm audit --json > audit-report.json
```

**Analysis:**
- List vulnerable packages
- Severity levels (critical, high, moderate, low)
- Available fixes
- Breaking change warnings

---

### 6. 🌐 Content Security Policy

**Check for:**
- Missing CSP headers
- Unsafe CSP directives
- Inline scripts without nonce
- eval() usage

**Recommended CSP:**
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'nonce-{random}';
  style-src 'self' 'nonce-{random}';
  img-src 'self' data: https:;
  font-src 'self' data:;
  connect-src 'self' https://api.yourapp.com;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
">
```

---

### 7. 🍪 Cookie Security

**Check for:**
- Cookies without Secure flag
- Missing HttpOnly flag
- No SameSite attribute
- Sensitive data in cookies

**Secure Cookie Configuration:**
```typescript
// ❌ INSECURE
document.cookie = 'session=abc123';

// ✅ SECURE (set by server)
// Set-Cookie: session=abc123; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=3600
```

---

### 8. 🔓 Information Disclosure

**Check for:**
- Source maps in production
- Debug mode enabled
- Console.log with sensitive data
- Comments with credentials/secrets
- Stack traces exposed to users

**Analysis:**

```typescript
// ❌ ISSUE: Exposing sensitive info
console.log('User data:', user);
// Logs: { id: 1, email: 'user@example.com', ssn: '123-45-6789' }

// ✅ FIX: Log only necessary info in production
if (import.meta.env.DEV) {
  console.log('User data:', user);
}

// Or use proper logger with levels
logger.debug('User data:', { id: user.id }); // Only ID, not PII
```

---

### 9. 🔐 Password Security

**Check for:**
- Passwords in GET requests
- Passwords in logs
- No password strength requirements
- Passwords stored in localStorage
- Auto-complete on password fields (sometimes)

**Best Practices:**
```typescript
// ✅ Password field configuration
<input
  type="password"
  name="password"
  autoComplete="current-password"
  minLength={8}
  required
  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
  title="Must contain at least one number, one uppercase and lowercase letter, and at least 8 characters"
/>

// ✅ Never log passwords
const login = async (email, password) => {
  console.log('Login attempt:', email); // OK
  // console.log('Password:', password); // NEVER!
  
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
};
```

---

### 10. 🔍 Security Headers

**Required headers:**
```
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

---

## Severity Levels

### 🔴 CRITICAL - Fix Immediately
- XSS vulnerabilities
- SQL injection possible
- Authentication bypass
- Exposed API keys/secrets
- Known CVEs in dependencies

### 🟡 HIGH - Fix Soon
- Missing CSRF protection
- Insecure token storage
- Information disclosure
- Missing authorization checks
- Weak password requirements

### 🟠 MEDIUM - Plan to Fix
- Missing security headers
- Verbose error messages
- No rate limiting
- Outdated dependencies (non-critical)
- Missing input validation

### 🟢 LOW - Nice to Have
- Missing CSP
- Console logs in production
- Improper cookie flags
- Missing HTTPS redirect
- Debug mode detectable

---

## Report Format

```
🔒 SECURITY AUDIT

## Overall Risk: 🔴 HIGH RISK

### Critical Vulnerabilities 🔴 (Fix Now!)

1. **XSS Vulnerability in UserComment Component**
   - Severity: CRITICAL
   - Location: src/components/UserComment.tsx:45
   - Issue: Using dangerouslySetInnerHTML without sanitization
   - Attack: Malicious user could inject <script> tags
   - Impact: Account takeover, data theft, malware
   
   **Fix:**
   ```typescript
   import DOMPurify from 'dompurify';
   const sanitized = DOMPurify.sanitize(comment.text);
   ```
   
   **Effort:** 10 minutes
   **Priority:** 🚨 IMMEDIATE

2. **Exposed API Key**
   - Severity: CRITICAL
   - Location: src/config/api.ts:12
   - Issue: Stripe secret key in frontend code
   - Impact: Unauthorized charges, data breach
   
   **Fix:**
   - Remove key from frontend
   - Move to server environment variable
   - Rotate compromised key immediately
   
   **Effort:** 30 minutes
   **Priority:** 🚨 IMMEDIATE

### High Priority Issues 🟡

3. **Missing CSRF Protection**
   - Severity: HIGH
   - Location: All POST/DELETE requests
   - Issue: No CSRF tokens on state-changing operations
   
   **Fix:** Implement CSRF token middleware
   **Effort:** 2 hours
   **Priority:** This week

### Dependency Vulnerabilities

Ran: npm audit
Found: 5 vulnerabilities (2 critical, 3 high)

**Critical:**
- axios@0.19.0 → Upgrade to 1.6.0 (SSRF vulnerability)
- lodash@4.17.15 → Upgrade to 4.17.21 (Prototype pollution)

**Fix:** npm audit fix
**Effort:** 15 minutes + testing
**Priority:** Today

### Security Headers Missing

Missing recommended headers:
- Content-Security-Policy
- Strict-Transport-Security
- X-Frame-Options

**Impact:** Clickjacking, XSS attacks more likely
**Fix:** Add to server configuration
**Effort:** 30 minutes

## Action Plan

**Today (CRITICAL):**
1. ✅ Fix XSS in UserComment (10 min)
2. ✅ Remove/rotate exposed API key (30 min)
3. ✅ Update vulnerable dependencies (15 min + test)

**This Week (HIGH):**
4. ⚠️  Implement CSRF protection (2 hours)
5. ⚠️  Add security headers (30 min)
6. ⚠️  Audit authentication flow (1 hour)

**Next Sprint (MEDIUM):**
7. Add input validation throughout
8. Implement rate limiting
9. Security training for team

## Security Checklist

- [ ] All user input sanitized
- [ ] HTTPS enforced
- [ ] Security headers configured
- [ ] CSRF protection enabled
- [ ] Authentication secure
- [ ] Authorization checked server-side
- [ ] No secrets in code
- [ ] Dependencies up to date
- [ ] Error messages generic
- [ ] Logging excludes sensitive data
```

**Provides comprehensive security assessment with prioritized fixes!**











