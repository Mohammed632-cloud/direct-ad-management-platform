# Standard Forms Design Patterns

Modern, accessible form patterns using standard components for clean, user-friendly interfaces. **Use for most forms with ample space and clear user experience priorities.**

## When to Use Standard Forms

### ✅ **MUST Use Standard Forms For:**
- **Simple to medium forms** - Up to 9 fields with ample space
- **User-facing forms** - Customer-facing interfaces prioritizing clarity
- **Single-purpose forms** - Login, search, contact, feedback forms
- **Wide layouts** - Full-page forms with generous spacing
- **Accessibility-critical forms** - When persistent labels are essential
- **Modal forms** - Clean, straightforward modal interfaces

### ❌ **MUST NOT Use Standard Forms For:**
- **Advanced filtering pages** - Use Complex Forms for space efficiency
- **Multi-step wizards with 10+ fields per step** - Use Complex Forms
- **Compact dashboards** - Use Complex Forms for space constraints
- **Field-heavy data entry (10+ fields)** - Use Complex Forms for information density

## Required Components for Standard Forms

### **MUST Use Standard Components**
```tsx
import { Input } from '@/shared/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/shared/components/ui/select'
import { SimpleMultiSelect } from '@/shared/components/ui/SimpleMultiSelect'
import { Label } from '@/shared/components/ui/label'
import { Textarea } from '@/shared/components/ui/textarea'
```

### **Standard Form Pattern**
```tsx
const ContactForm = () => {
  return (
    <form className="space-y-6 max-w-2xl">
      {/* Text Input */}
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
        />
      </div>

      {/* Email Input */}
      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
      </div>

      {/* Dropdown */}
      <div className="space-y-2">
        <Label>Department</Label>
        <Select value={department} onValueChange={setDepartment}>
          <SelectTrigger>
            <SelectValue placeholder="Select department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sales">Sales</SelectItem>
            <SelectItem value="support">Support</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Multi-Select */}
      <div className="space-y-2">
        <Label>Interests</Label>
        <SimpleMultiSelect
          placeholder="Select your interests"
          value={interests}
          onChange={setInterests}
          options={interestOptions}
        />
      </div>

      {/* Textarea */}
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter your message"
          rows={4}
        />
      </div>
    </form>
  )
}
```

## Design Principles

### Clarity First
- **Persistent labels** - Always visible for better usability
- **Generous spacing** - `space-y-6` (24px) between fields for readability
- **Clear hierarchy** - Logical field ordering and grouping
- **Accessible design** - Proper label association and focus management

### Modern Aesthetics
- **Clean styling** - Consistent with SimpleMultiSelect design language
- **Ocean blue accents** - Focus states and interactive elements
- **Consistent heights** - 40px for regular forms, 36px for modal forms
- **Smooth interactions** - Subtle animations and transitions

## Spacing Standards

### **Standard Form Spacing (Default)**
- **Field spacing**: `space-y-6` (24px) - generous spacing for readability
- **Section spacing**: `space-y-8` (32px) - clear section separation
- **Label spacing**: `space-y-2` (8px) - optimal label-to-field distance
- **Form padding**: `p-6` (24px) - comfortable form container padding

### **Modal Form Spacing**
- **Field spacing**: `space-y-4` (16px) - compact but readable
- **Section spacing**: `space-y-6` (24px) - clear but space-efficient
- **Label spacing**: `space-y-1` (4px) - tighter for modal constraints
- **Form padding**: `p-4` (16px) - efficient modal space usage

## Component Specifications

### **Text Inputs**
```tsx
// Regular forms (40px height)
<Input
  value={value}
  onChange={onChange}
  placeholder="Enter text..."
  className="w-full"
/>

// Modal forms (36px height)
<Input
  modal
  value={value}
  onChange={onChange}
  placeholder="Enter text..."
  className="w-full"
/>
```

### **Dropdowns**
```tsx
// Standard dropdown pattern
<Select value={value} onValueChange={onChange}>
  <SelectTrigger className="w-full">
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>

// Modal dropdown (36px height)
<Select value={value} onValueChange={onChange}>
  <SelectTrigger modal className="w-full">
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

### **Multi-Select**
```tsx
// Standard multi-select (matches SimpleMultiSelect pattern)
<SimpleMultiSelect
  placeholder="Select multiple options"
  value={selectedValues}
  onChange={setSelectedValues}
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' }
  ]}
  className="w-full"
/>
```

### **Labels**
```tsx
// Standard label (ocean blue 600)
<Label htmlFor="field-id">Field Name</Label>

// Required field label
<Label htmlFor="field-id" required>Required Field</Label>
```

### **Textareas**
```tsx
// Standard textarea
<Textarea
  value={value}
  onChange={onChange}
  placeholder="Enter description..."
  rows={4}
  className="w-full"
/>
```

## Layout Patterns

### **Single Column Layout (Recommended)**
```tsx
const SimpleForm = () => {
  return (
    <form className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-2">
        <Label htmlFor="field1">Field 1</Label>
        <Input id="field1" />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="field2">Field 2</Label>
        <Input id="field2" />
      </div>
    </form>
  )
}
```

### **Two Column Layout (When Appropriate)**
```tsx
const TwoColumnForm = () => {
  return (
    <form className="space-y-6 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input id="email" type="email" />
      </div>
    </form>
  )
}
```

### **Modal Form Layout**
```tsx
const ModalForm = () => {
  return (
    <form className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="name">Name</Label>
        <Input modal id="name" />
      </div>
      
      <div className="space-y-1">
        <Label>Category</Label>
        <Select>
          <SelectTrigger modal>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="option1">Option 1</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </form>
  )
}
```

## Form Validation

### **Error States**
```tsx
const ValidatedField = ({ error, ...props }) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="field" className={error ? 'text-red-600' : ''}>
        Field Name
      </Label>
      <Input
        id="field"
        className={error ? 'border-red-500 focus:border-red-500' : ''}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'field-error' : undefined}
        {...props}
      />
      {error && (
        <p id="field-error" className="text-sm text-red-600">
          {error.message}
        </p>
      )}
    </div>
  )
}
```

### **Success States**
```tsx
const SuccessField = ({ success, ...props }) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="field">Field Name</Label>
      <Input
        id="field"
        className={success ? 'border-green-500 focus:border-green-500' : ''}
        {...props}
      />
      {success && (
        <p className="text-sm text-green-600">
          ✓ {success.message}
        </p>
      )}
    </div>
  )
}
```

## Accessibility Standards

### **Required Implementations**
- **Label association**: Every input must have a properly associated label
- **Focus management**: Logical tab order and visible focus indicators
- **Error announcements**: Screen reader accessible error messages
- **Required field indicators**: Clear visual and programmatic indication
- **Keyboard navigation**: All interactions accessible via keyboard

### **ARIA Attributes**
```tsx
<div className="space-y-2">
  <Label htmlFor="email" required>Email Address</Label>
  <Input
    id="email"
    type="email"
    required
    aria-describedby="email-help email-error"
    aria-invalid={hasError ? 'true' : 'false'}
  />
  <p id="email-help" className="text-sm text-gray-600">
    We'll never share your email address
  </p>
  {hasError && (
    <p id="email-error" className="text-sm text-red-600" role="alert">
      Please enter a valid email address
    </p>
  )}
</div>
```

## Best Practices

### **Do's ✅**
- Use persistent labels for better usability
- Provide generous spacing (`space-y-6`) for readability
- Use single-column layouts when possible
- Associate labels properly with form controls
- Provide clear error messages and validation feedback
- Use consistent component heights (40px regular, 36px modal)
- Test with keyboard navigation and screen readers
- Use SimpleMultiSelect for all multi-selection needs
- Keep forms focused and purpose-driven

### **Don'ts ❌**
- Use floating labels in standard forms (save for complex forms)
- Cram too many fields into limited space
- Use custom form components that break consistency
- Ignore accessibility requirements
- Mix different form component styles
- Use FloatingLabelSelect or other floating components
- Create overly complex multi-column layouts
- Skip proper label association
- Use inconsistent spacing patterns

## Component Comparison

### **Standard Forms vs Complex Forms**

| Aspect | Standard Forms | Complex Forms |
|--------|----------------|---------------|
| **Use Case** | Simple, user-facing forms | Field-heavy, space-constrained |
| **Labels** | Persistent, always visible | Floating, space-efficient |
| **Spacing** | Generous (24px between fields) | Compact (12px between fields) |
| **Layout** | Single/two column | Adaptive flex-wrap |
| **Components** | Input, Select, SimpleMultiSelect | FloatingLabelInput, FloatingLabelSelect |
| **Priority** | Clarity and usability | Space efficiency |
| **Accessibility** | Excellent (persistent labels) | Good (floating labels) |

## Migration Guide

### **From Complex to Standard Forms**
```tsx
// Before (Complex Form)
<FloatingLabelInput
  label="Name"
  value={name}
  onChange={setName}
/>

// After (Standard Form)
<div className="space-y-2">
  <Label htmlFor="name">Name</Label>
  <Input
    id="name"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />
</div>
```

### **From Legacy to Standard Forms**
```tsx
// Before (Legacy)
<div className="form-group">
  <label className="form-label">Name</label>
  <input className="form-control" />
</div>

// After (Standard Form)
<div className="space-y-2">
  <Label htmlFor="name">Name</Label>
  <Input id="name" />
</div>
```

---

**REMEMBER**: Standard forms prioritize clarity, accessibility, and user experience. Use persistent labels, generous spacing, and consistent components for the best user experience.