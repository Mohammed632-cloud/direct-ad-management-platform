import { FieldDefinition } from '../types'

/**
 * Field definitions specific to Print Schedules
 * Focused on only the date fields that can be operated on
 */
export const PRINT_SCHEDULE_FIELDS: FieldDefinition[] = [
  { 
    key: 'date', 
    label: 'Product Fulfillment Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Shift forward by' },
      { value: 'subtract', label: 'Shift backward by' },
      { value: 'copy-from', label: 'Copy from field' },
      { value: 'clear', label: 'Clear date' }
    ],
    units: ['days', 'weeks', 'months'],
    relatedFields: ['billingDate', 'materialDue', 'filesShipped', 'proofArrival', 'periodicalsShipped', 'accountingComplete', 'onSaleDate']
  },
  { 
    key: 'billingDate', 
    label: 'Billing Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Shift forward by' },
      { value: 'subtract', label: 'Shift backward by' },
      { value: 'copy-from', label: 'Copy from field' },
      { value: 'clear', label: 'Clear date' }
    ],
    units: ['days', 'weeks', 'months'],
    relatedFields: ['date', 'materialDue', 'accountingComplete']
  }
]

