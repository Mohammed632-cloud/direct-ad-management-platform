---
name: performance-check
description: Analyze and identify performance bottlenecks
---

# ⚡ Performance Check

Comprehensive performance analysis and optimization recommendations.

---

## Performance Analysis Categories

### 1. 🎨 Render Performance

**Check for:**
- Unnecessary re-renders
- Missing React.memo on expensive components
- Inline function definitions causing re-renders
- Large objects in dependency arrays
- Components re-rendering on every parent update

**Analysis:**

#### Detect Unnecessary Re-renders
```typescript
// ❌ ISSUE: Component re-renders when parent updates
function ProductCard({ product, onSelect }) {
  console.log('ProductCard rendered'); // Add temporarily to count renders
  return <div onClick={onSelect}>{product.name}</div>;
}

// Problem 1: onSelect is new function reference every time
// Problem 2: ProductCard not memoized

// ✅ FIX: Memoize component and callbacks
const ProductCard = React.memo(({ product, onSelect }) => {
  return <div onClick={onSelect}>{product.name}</div>;
});

// In parent:
const handleSelect = useCallback((id) => {
  // handle selection
}, []); // Dependencies
```

#### Detect Expensive Calculations in Render
```typescript
// ❌ ISSUE: Expensive calculation on every render
function ProductList({ products }) {
  const sorted = products.sort((a, b) => a.price - b.price); // Runs every render!
  const filtered = sorted.filter(p => p.inStock); // Also every render!
  
  return <div>{filtered.map(p => <ProductCard {...p} />)}</div>;
}

// ✅ FIX: useMemo for expensive operations
function ProductList({ products }) {
  const filteredAndSorted = useMemo(() => {
    return products
      .filter(p => p.inStock)
      .sort((a, b) => a.price - b.price);
  }, [products]);
  
  return <div>{filteredAndSorted.map(p => <ProductCard key={p.id} {...p} />)}</div>;
}
```

**Provide:**
- Components that re-render unnecessarily
- Where to add React.memo
- Where to add useMemo/useCallback
- Estimated performance impact

---

### 2. 📦 Bundle Size

**Check for:**
- Large dependencies imported
- Unused code
- Missing code splitting
- Large assets not optimized
- Duplicate dependencies

**Analysis:**

#### Check Import Sizes
```typescript
// ❌ ISSUE: Importing entire library
import _ from 'lodash'; // Imports all of lodash!
import moment from 'moment'; // Large library

// ✅ FIX: Import only what you need
import debounce from 'lodash/debounce';
import { format } from 'date-fns'; // Smaller alternative
```

#### Check for Code Splitting
```typescript
// ❌ ISSUE: All routes loaded upfront
import ProductsPage from './pages/ProductsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ReportsPage from './pages/ReportsPage';

// ✅ FIX: Lazy load routes
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));

// Wrap in Suspense
<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/products" element={<ProductsPage />} />
  </Routes>
</Suspense>
```

**Provide:**
- Bundle size analysis
- Largest dependencies
- Code splitting opportunities
- Estimated size reduction

---

### 3. 🔄 State Management

**Check for:**
- Too many state updates
- State updates causing cascading re-renders
- Redux/Context causing unnecessary updates
- State not properly scoped
- Too much global state

**Analysis:**

#### State Update Patterns
```typescript
// ❌ ISSUE: Multiple state updates causing re-renders
function ProductForm() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState('');
  // Each update causes re-render
}

// ✅ FIX: Single state object
function ProductForm() {
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    description: ''
  });
  
  // Single update function
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
}

// ✅ BETTER: useReducer for complex state
function ProductForm() {
  const [formData, dispatch] = useReducer(formReducer, initialState);
}
```

#### Context Optimization
```typescript
// ❌ ISSUE: Context update re-renders all consumers
const AppContext = createContext();

function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState({});
  const [theme, setTheme] = useState('light');
  
  return (
    <AppContext.Provider value={{ user, settings, theme, setUser, setSettings, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}
// Every update to any value re-renders ALL consumers!

// ✅ FIX: Split contexts
const UserContext = createContext();
const SettingsContext = createContext();
const ThemeContext = createContext();

// Consumers only re-render when their specific context updates
```

**Provide:**
- State management issues
- Unnecessary re-renders from state
- Context optimization opportunities
- State colocation suggestions

---

### 4. 📡 Network Performance

**Check for:**
- Missing request caching
- Too many API calls
- Large payload sizes
- Missing request batching
- Slow API responses

**Analysis:**

#### Request Optimization
```typescript
// ❌ ISSUE: Fetching same data multiple times
function ProductCard({ productId }) {
  const [product, setProduct] = useState(null);
  
  useEffect(() => {
    fetch(`/api/products/${productId}`)
      .then(r => r.json())
      .then(setProduct);
  }, [productId]);
}
// Each ProductCard makes its own request!

// ✅ FIX: Fetch all at once in parent
function ProductGrid({ productIds }) {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    fetch(`/api/products?ids=${productIds.join(',')}`)
      .then(r => r.json())
      .then(setProducts);
  }, [productIds]);
  
  return products.map(p => <ProductCard product={p} />);
}

// ✅ BETTER: Use SWR or React Query for caching
function ProductCard({ productId }) {
  const { data: product } = useSWR(`/api/products/${productId}`);
  // Automatically cached and deduplicated!
}
```

#### Payload Optimization
```typescript
// ❌ ISSUE: Fetching unnecessary data
fetch('/api/products') // Returns ALL product fields

// ✅ FIX: Request only needed fields
fetch('/api/products?fields=id,name,price') // Smaller payload
```

**Provide:**
- API call analysis
- Caching opportunities
- Payload size issues
- Request batching suggestions

---

### 5. 🖼️ Assets & Images

**Check for:**
- Unoptimized images
- Missing lazy loading
- Large assets loaded upfront
- No responsive images
- Missing caching headers

**Analysis:**

#### Image Optimization
```typescript
// ❌ ISSUE: Loading full-size images
<img src="/images/product-4k.jpg" width="200" />
// Downloading 4K image for 200px display!

// ✅ FIX: Responsive images
<img 
  src="/images/product-small.jpg"
  srcSet="/images/product-small.jpg 400w,
          /images/product-medium.jpg 800w,
          /images/product-large.jpg 1200w"
  sizes="(max-width: 400px) 100vw, 200px"
  loading="lazy"
  alt="Product"
/>

// ✅ BETTER: Use Next.js Image or similar
<Image 
  src="/images/product.jpg"
  width={200}
  height={200}
  loading="lazy"
  alt="Product"
/>
```

**Provide:**
- Image optimization opportunities
- Lazy loading suggestions
- Format recommendations (WebP, AVIF)
- Estimated savings

---

### 6. 🎯 List Rendering

**Check for:**
- Large lists without virtualization
- Missing key props
- Expensive list item renders
- Full list re-renders on item change

**Analysis:**

#### Virtualize Large Lists
```typescript
// ❌ ISSUE: Rendering 1000 items at once
function ProductList({ products }) {
  return (
    <div>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
// All 1000 components rendered even if only 10 visible!

// ✅ FIX: Virtualize with react-virtual or react-window
import { useVirtual } from 'react-virtual';

function ProductList({ products }) {
  const parentRef = useRef();
  
  const rowVirtualizer = useVirtual({
    size: products.length,
    parentRef,
    estimateSize: useCallback(() => 100, []),
  });
  
  return (
    <div ref={parentRef} style={{ height: '600px', overflow: 'auto' }}>
      <div style={{ height: `${rowVirtualizer.totalSize}px`, position: 'relative' }}>
        {rowVirtualizer.virtualItems.map(virtualRow => (
          <div
            key={virtualRow.index}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              transform: `translateY(${virtualRow.start}px)`,
            }}
          >
            <ProductCard product={products[virtualRow.index]} />
          </div>
        ))}
      </div>
    </div>
  );
}
// Only renders visible items!
```

**Provide:**
- Lists that need virtualization (>100 items)
- Missing keys
- Item render optimization
- Estimated performance gain

---

### 7. ⏱️ Slow Operations

**Check for:**
- Synchronous blocking operations
- Large data processing in main thread
- Complex calculations blocking UI
- Missing debouncing/throttling

**Analysis:**

#### Debounce Expensive Operations
```typescript
// ❌ ISSUE: API call on every keystroke
function SearchInput() {
  const [query, setQuery] = useState('');
  
  useEffect(() => {
    fetch(`/api/search?q=${query}`)
      .then(r => r.json())
      .then(setResults);
  }, [query]); // Runs on EVERY character typed!
  
  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}

// ✅ FIX: Debounce search
import { useDebouncedValue } from '@/hooks/useDebouncedValue';

function SearchInput() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 300);
  
  useEffect(() => {
    if (debouncedQuery) {
      fetch(`/api/search?q=${debouncedQuery}`)
        .then(r => r.json())
        .then(setResults);
    }
  }, [debouncedQuery]); // Only runs 300ms after typing stops
  
  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}
```

#### Web Workers for Heavy Computation
```typescript
// ❌ ISSUE: Heavy calculation blocking UI
function DataProcessor({ data }) {
  const processed = complexCalculation(data); // UI freezes!
  return <div>{processed}</div>;
}

// ✅ FIX: Move to Web Worker
function DataProcessor({ data }) {
  const [processed, setProcessed] = useState(null);
  
  useEffect(() => {
    const worker = new Worker('/workers/process-data.js');
    worker.postMessage(data);
    worker.onmessage = (e) => setProcessed(e.data);
    return () => worker.terminate();
  }, [data]);
  
  return <div>{processed}</div>;
}
```

**Provide:**
- Blocking operations found
- Debounce/throttle opportunities
- Web Worker candidates
- Expected improvement

---

## Performance Metrics

### Measure:
- **First Contentful Paint (FCP):** < 1.8s
- **Largest Contentful Paint (LCP):** < 2.5s
- **Time to Interactive (TTI):** < 3.8s
- **Total Blocking Time (TBT):** < 200ms
- **Cumulative Layout Shift (CLS):** < 0.1

### Tools to Use:
- React DevTools Profiler
- Chrome DevTools Performance tab
- Lighthouse
- Web Vitals
- Bundle Analyzer

---

## Report Format

```
⚡ PERFORMANCE ANALYSIS

## Overall Score: 🟡 Needs Improvement

### Critical Issues (Fix First) 🔴
1. **Unnecessary Re-renders**
   - ProductCard re-renders 50 times on list update
   - Impact: HIGH - Causes UI lag
   - Fix: Add React.memo and useCallback
   - Estimated improvement: 60% faster

2. **Large Bundle Size**
   - Current: 800KB gzipped
   - Problem: Importing full lodash library
   - Fix: Import specific functions
   - Estimated reduction: 150KB

### Important Optimizations 🟡
3. **Missing List Virtualization**
   - Rendering 500 products at once
   - Impact: MEDIUM - Slow initial render
   - Fix: Add react-virtual
   - Estimated improvement: 80% faster render

4. **No Image Optimization**
   - Loading 2MB images for 200px display
   - Impact: MEDIUM - Slow page load
   - Fix: Responsive images + lazy loading
   - Estimated savings: 5s load time

### Minor Improvements 🟢
5. **Missing Request Debouncing**
   - Search makes API call per keystroke
   - Impact: LOW - Unnecessary requests
   - Fix: Debounce search input
   - Benefit: 90% fewer API calls

## Detailed Fixes

[Provide code examples for each issue]

## Priority Order

1. ✅ Add React.memo to ProductCard (5 min, HIGH impact)
2. ✅ Fix lodash imports (10 min, MEDIUM impact)
3. ✅ Virtualize product list (30 min, HIGH impact)
4. ✅ Optimize images (20 min, MEDIUM impact)
5. ✅ Debounce search (10 min, LOW impact)

## Expected Results

After fixes:
- 🚀 60% faster renders
- 📦 20% smaller bundle
- ⚡ 50% faster page load
- 📱 Better mobile performance
```

**Provides actionable performance improvements with priorities!**

























