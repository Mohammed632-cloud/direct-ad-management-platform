import { FilterDefinition } from '../hooks/useStandardFilterBar'

export const COMMON_FILTERS = {
  status: {
    id: 'status',
    label: 'Status',
    placeholder: 'All Status',
    options: [
      { value: 'all', label: 'All Status' },
      { value: 'active', label: 'Active' },
      { value: 'inactive', label: 'Inactive' },
      { value: 'draft', label: 'Draft' },
      { value: 'completed', label: 'Completed' },
      { value: 'archived', label: 'Archived' }
    ]
  },
  
  productType: {
    id: 'productType',
    label: 'Product Type',
    placeholder: 'All Product Types',
    options: [
      { value: 'all', label: 'All Product Types' },
      { value: 'magazine', label: 'Magazine' },
      { value: 'newsletter', label: 'Newsletter' },
      { value: 'catalog', label: 'Catalog' },
      { value: 'brochure', label: 'Brochure' },
      { value: 'flyer', label: 'Flyer' }
    ]
  }
} as const

export const FILTER_CONFIGS = {
  schedules: {
    searchFields: ['product', 'description', 'schedule'] as string[],
    filters: [
      {
        id: 'frequency',
        label: 'Frequency',
        placeholder: 'All Frequencies',
        options: [
          { value: 'all', label: 'All Frequencies' },
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
          { value: 'yearly', label: 'Yearly' }
        ]
      },
      COMMON_FILTERS.productType,
      // Product Schedules status filter: only Active, Inactive, All
      {
        id: 'status',
        label: 'Status',
        placeholder: 'All Status',
        options: [
          { value: 'all', label: 'All Status' },
          { value: 'active', label: 'Active' },
          { value: 'inactive', label: 'Inactive' }
        ]
      }
    ] as FilterDefinition[]
  },
  
  products: {
    searchFields: ['name', 'description', 'category'] as string[],
    filters: [
      {
        id: 'type',
        label: 'Type',
        placeholder: 'All Types',
        options: [
          { value: 'all', label: 'All Types' },
          { value: 'print', label: 'Print' },
          { value: 'digital', label: 'Digital' },
          { value: 'event', label: 'Event' }
        ]
      },
      {
        id: 'category',
        label: 'Category',
        placeholder: 'All Categories',
        options: [
          { value: 'all', label: 'All Categories' },
          { value: 'magazine', label: 'Magazine' },
          { value: 'newsletter', label: 'Newsletter' },
          { value: 'catalog', label: 'Catalog' },
          { value: 'brochure', label: 'Brochure' },
          { value: 'flyer', label: 'Flyer' }
        ]
      },
      COMMON_FILTERS.Status
    ] as FilterDefinition[]
  }
}