---
name: api-integration
description: Help integrate with backend APIs
---

# 📡 API Integration Assistant

Comprehensive help for integrating with backend APIs.

---

## API Integration Checklist

### 1. 📋 Planning

**Before coding, determine:**
- [ ] API endpoint URL
- [ ] HTTP method (GET, POST, PUT, DELETE, PATCH)
- [ ] Request format (JSON, FormData, URL params)
- [ ] Authentication required (Bearer token, API key, etc.)
- [ ] Request headers needed
- [ ] Response format
- [ ] Error response format
- [ ] Rate limiting considerations

---

### 2. 🔧 Implementation Patterns

#### Pattern 1: Simple GET Request

```typescript
// ✅ Basic fetch with error handling
async function fetchProducts() {
  try {
    const response = await fetch('/api/products', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

// Usage in component
function ProductList() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return <div>{products.map(p => <ProductCard key={p.id} {...p} />)}</div>;
}
```

#### Pattern 2: POST with JSON Body

```typescript
// ✅ POST request with authentication
async function createProduct(productData) {
  const token = localStorage.getItem('authToken');
  
  try {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(productData),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create product');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

// Usage in component
function CreateProductForm() {
  const [formData, setFormData] = useState({ name: '', price: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      const created = await createProduct(formData);
      console.log('Created product:', created);
      // Handle success (redirect, show message, etc.)
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {error && <ErrorMessage message={error} />}
      {/* form fields */}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating...' : 'Create Product'}
      </button>
    </form>
  );
}
```

#### Pattern 3: File Upload with FormData

```typescript
// ✅ File upload with progress
async function uploadProductImage(productId, file) {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('productId', productId);
  
  const token = localStorage.getItem('authToken');
  
  try {
    const response = await fetch('/api/products/images', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        // Don't set Content-Type - browser sets it with boundary
      },
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
}

// Usage with progress
function ImageUploader({ productId }) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploading(true);
    
    try {
      // For progress tracking, use XMLHttpRequest or axios
      const result = await uploadProductImage(productId, file);
      console.log('Upload complete:', result);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };
  
  return (
    <div>
      <input 
        type="file" 
        onChange={handleFileChange} 
        accept="image/*"
        disabled={uploading}
      />
      {uploading && <progress value={progress} max={100} />}
    </div>
  );
}
```

#### Pattern 4: PUT/PATCH for Updates

```typescript
// ✅ Update resource
async function updateProduct(productId, updates) {
  const token = localStorage.getItem('authToken');
  
  try {
    const response = await fetch(`/api/products/${productId}`, {
      method: 'PATCH', // or 'PUT' for full replacement
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update product');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}
```

#### Pattern 5: DELETE Request

```typescript
// ✅ Delete resource with confirmation
async function deleteProduct(productId) {
  const token = localStorage.getItem('authToken');
  
  try {
    const response = await fetch(`/api/products/${productId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete product');
    }
    
    // Some APIs return 204 No Content
    if (response.status === 204) {
      return { success: true };
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}

// Usage with confirmation
function DeleteButton({ productId, onDeleted }) {
  const [isDeleting, setIsDeleting] = useState(false);
  
  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }
    
    setIsDeleting(true);
    
    try {
      await deleteProduct(productId);
      onDeleted?.(productId);
    } catch (error) {
      alert('Failed to delete product');
    } finally {
      setIsDeleting(false);
    }
  };
  
  return (
    <button onClick={handleDelete} disabled={isDeleting}>
      {isDeleting ? 'Deleting...' : 'Delete'}
    </button>
  );
}
```

---

### 3. 🔐 Authentication Patterns

#### Bearer Token Authentication

```typescript
// ✅ Create API client with auth
class APIClient {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }
  
  getHeaders() {
    const token = localStorage.getItem('authToken');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    };
  }
  
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    });
    
    if (response.status === 401) {
      // Token expired, redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
      throw new Error('Authentication required');
    }
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Request failed');
    }
    
    return await response.json();
  }
  
  get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }
  
  post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
  
  patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }
  
  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// Usage
const api = new APIClient('/api');

// In components
const products = await api.get('/products');
const created = await api.post('/products', productData);
const updated = await api.patch(`/products/${id}`, updates);
await api.delete(`/products/${id}`);
```

---

### 4. 📊 Data Fetching with SWR/React Query

#### Using SWR (Recommended)

```typescript
import useSWR from 'swr';

// Fetcher function
const fetcher = async (url) => {
  const token = localStorage.getItem('authToken');
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch');
  }
  
  return response.json();
};

// Usage in component
function ProductList() {
  const { data: products, error, isLoading, mutate } = useSWR(
    '/api/products',
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
    }
  );
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return (
    <div>
      <button onClick={() => mutate()}>Refresh</button>
      {products.map(p => <ProductCard key={p.id} {...p} />)}
    </div>
  );
}

// Mutations with optimistic updates
function ProductCard({ product }) {
  const { mutate } = useSWR('/api/products');
  
  const handleUpdate = async (updates) => {
    // Optimistic update
    mutate(
      (products) => products.map(p => 
        p.id === product.id ? { ...p, ...updates } : p
      ),
      false // Don't revalidate yet
    );
    
    try {
      await api.patch(`/products/${product.id}`, updates);
      mutate(); // Revalidate from server
    } catch (error) {
      mutate(); // Rollback on error
      throw error;
    }
  };
  
  return <div>{/* product UI */}</div>;
}
```

#### Using React Query

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Fetch products
function ProductList() {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get('/products'),
  });
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return <div>{products.map(p => <ProductCard key={p.id} {...p} />)}</div>;
}

// Mutations
function CreateProductForm() {
  const queryClient = useQueryClient();
  
  const createMutation = useMutation({
    mutationFn: (newProduct) => api.post('/products', newProduct),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
  
  const handleSubmit = (data) => {
    createMutation.mutate(data);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {createMutation.isLoading && <p>Creating...</p>}
      {createMutation.isError && <p>Error: {createMutation.error.message}</p>}
      {/* form fields */}
    </form>
  );
}
```

---

### 5. ⚠️ Error Handling

```typescript
// ✅ Comprehensive error handling
async function apiRequest(url, options) {
  try {
    const response = await fetch(url, options);
    
    // Handle HTTP errors
    if (!response.ok) {
      // Try to get error details from response
      let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch {
        // Response not JSON
      }
      
      throw new Error(errorMessage);
    }
    
    // Handle empty responses (204 No Content)
    if (response.status === 204) {
      return null;
    }
    
    return await response.json();
    
  } catch (error) {
    // Handle network errors
    if (error instanceof TypeError) {
      throw new Error('Network error: Please check your internet connection');
    }
    
    // Re-throw other errors
    throw error;
  }
}

// Usage with user-friendly messages
function ProductForm() {
  const [error, setError] = useState(null);
  
  const handleSubmit = async (data) => {
    setError(null);
    
    try {
      await apiRequest('/api/products', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      
      // Success!
    } catch (err) {
      // Show user-friendly error
      setError(err.message);
      
      // Log full error for debugging
      console.error('API Error:', err);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      {/* form fields */}
    </form>
  );
}
```

---

### 6. 🔄 Request/Response Transformation

```typescript
// Transform API response to app format
function transformProduct(apiProduct) {
  return {
    id: apiProduct.product_id,
    name: apiProduct.product_name,
    price: apiProduct.price_cents / 100, // Convert cents to dollars
    createdAt: new Date(apiProduct.created_at),
    // ... other transformations
  };
}

// Transform app data to API format
function toAPIFormat(product) {
  return {
    product_name: product.name,
    price_cents: Math.round(product.price * 100),
    // ... other transformations
  };
}

// Use in API client
class ProductService {
  async getProducts() {
    const response = await api.get('/products');
    return response.map(transformProduct);
  }
  
  async createProduct(product) {
    const apiData = toAPIFormat(product);
    const response = await api.post('/products', apiData);
    return transformProduct(response);
  }
}
```

---

## Common Issues & Solutions

### Issue 1: CORS Errors

```
Access to fetch at 'http://api.example.com' from origin 'http://localhost:3000'
has been blocked by CORS policy
```

**Solution:**
- Backend must send proper CORS headers
- Or use proxy in development (vite.config.ts or package.json)

```typescript
// vite.config.ts
export default {
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      }
    }
  }
}
```

### Issue 2: 401 Unauthorized

**Check:**
- Token is being sent correctly
- Token hasn't expired
- Authorization header format: `Bearer token`

### Issue 3: 413 Payload Too Large

**Solution:**
- Compress request data
- Split into multiple requests
- Increase server limit (if you control backend)

---

## Report Format

When analyzing API integration:

```
📡 API INTEGRATION ANALYSIS

## Endpoint
POST /api/products

## Current Implementation
[Show current code]

## Issues Found
1. ⚠️  No error handling for network failures
2. ⚠️  Missing loading state
3. ⚠️  Token not included in Authorization header

## Recommended Implementation

[Provide complete, working code with:
- Proper error handling
- Loading states
- Authentication
- TypeScript types
- User feedback
]

## Testing
Test cases to verify:
- [ ] Successful request
- [ ] Network error handling
- [ ] 401 authentication error
- [ ] 400 validation error
- [ ] Loading state displayed
- [ ] Success feedback shown

## TypeScript Types

[Provide type definitions for request/response]
```

**Provides complete API integration guidance with working code!**











