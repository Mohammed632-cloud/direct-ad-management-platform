import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Calendar, Plus, Minus, Copy, Trash2, Settings, Clock, Link2, Info } from 'lucide-react'
import { Button } from './button'
import { FloatingLabelInput } from './FloatingLabelInput'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog'
import { AdvancedBulkUpdateDialog } from './AdvancedBulkUpdateDialog'
import { Tooltip } from './tooltip'

interface ColumnHeaderDropdownProps {
  columnKey: string
  columnLabel: string
  onBulkUpdate: (operation: BulkOperation) => void
  availableColumns?: Array<{ key: string; label: string }>
  referenceColumns?: Array<{ key: string; label: string }>
  className?: string
  rows?: Array<Record<string, unknown>>
  onDropdownStateChange?: (isOpen: boolean) => void
}

export interface BulkOperation {
  type: 'set-date' | 'add-days' | 'subtract-days' | 'copy-from' | 'clear' | 'smart-date' | 'advanced' | 'link-to' | 'unlink'
  value?: string | number
  sourceColumn?: string
  targetColumn?: string
  dayType?: 'calendar' | 'business'
  smartDateType?: 'first-of-month' | 'last-of-month'
  offset?: number
  // Range application controls (optional)
  applyTo?: 'all' | 'range'
  rangeBy?: string // which column's date to filter by (default productDate)
  rangeStart?: string // ISO YYYY-MM-DD
  rangeEnd?: string // ISO YYYY-MM-DD
  blanksOnly?: boolean
  filledOnly?: boolean
  fixedOnly?: boolean
  linkedOnly?: boolean
  // Advanced date math
  unit?: 'days' | 'weeks'
  useMonthAnchor?: boolean
  monthAnchor?: 'first-of-month' | 'last-of-month'
  monthOffset?: number
  rollRule?: 'none' | 'next' | 'prev' | 'nearest'
  holidaysCsv?: string // optional comma-separated YYYY-MM-DD
}

const ColumnHeaderDropdown: React.FC<ColumnHeaderDropdownProps> = ({
  columnKey,
  columnLabel,
  onBulkUpdate,
  availableColumns = [],
  referenceColumns = availableColumns,
  className = '',
  rows,
  onDropdownStateChange
}) => {
  const [isOpen, setIsOpen] = useState(false)
  
  // Notify parent when dropdown state changes
  useEffect(() => {
    onDropdownStateChange?.(isOpen)
  }, [isOpen, onDropdownStateChange])
  const [showSubMenu, setShowSubMenu] = useState<string | null>(null)
  const [showDateDialog, setShowDateDialog] = useState(false)
  const [showDaysDialog, setShowDaysDialog] = useState<'add' | 'subtract' | null>(null)
  const [showCopyDialog, setShowCopyDialog] = useState(false)
  const [showAdvancedDialog, setShowAdvancedDialog] = useState(false)
  const [showSmartDialog, setShowSmartDialog] = useState(false)
  const [smartDateType, setSmartDateType] = useState<'first-of-month' | 'last-of-month'>('first-of-month')
  const [smartBlanksOnly, setSmartBlanksOnly] = useState<boolean>(false)
  const [smartFilledOnly, setSmartFilledOnly] = useState<boolean>(false)
  const [smartFixedOnly, setSmartFixedOnly] = useState<boolean>(false)
  const [smartLinkedOnly, setSmartLinkedOnly] = useState<boolean>(false)
  const [showClearDialog, setShowClearDialog] = useState(false)
  const [clearFilledOnly, setClearFilledOnly] = useState<boolean>(true)
  const [clearFixedOnly, setClearFixedOnly] = useState<boolean>(false)
  const [clearLinkedOnly, setClearLinkedOnly] = useState<boolean>(false)
  const [customDate, setCustomDate] = useState('')
  const [customDays, setCustomDays] = useState('')
  const [selectedColumn, setSelectedColumn] = useState('')
  const [columnOffset, setColumnOffset] = useState('')
  const [dayType, setDayType] = useState<'calendar' | 'business'>('business')
  const [selectedTargetColumn, setSelectedTargetColumn] = useState<string>('')
  const [selectedBaseColumn, setSelectedBaseColumn] = useState<string>('')
  // Link-to dialog state
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [linkBaseColumn, setLinkBaseColumn] = useState<string>('productDate')
  const [linkOffset, setLinkOffset] = useState<string>('0')
  const [linkDayType, setLinkDayType] = useState<'calendar' | 'business'>('business')
  const [linkUnit, setLinkUnit] = useState<'days' | 'weeks'>('days')
  const [useMonthAnchor, setUseMonthAnchor] = useState<boolean>(false)
  const [monthAnchor, setMonthAnchor] = useState<'first-of-month' | 'last-of-month'>('first-of-month')
  const [monthOffset, setMonthOffset] = useState<string>('0')
  const [rollRule, setRollRule] = useState<'none' | 'next' | 'prev' | 'nearest'>('none')
  const [holidaysCsv, setHolidaysCsv] = useState<string>('')
  const [applyScope, setApplyScope] = useState<'all' | 'range'>('all')
  const [rangeBy, setRangeBy] = useState<string>('productDate')
  const [rangeStart, setRangeStart] = useState<string>('')
  const [rangeEnd, setRangeEnd] = useState<string>('')
  const [linkBlanksOnly, setLinkBlanksOnly] = useState<boolean>(true)
  // Unlink dialog state
  const [showUnlinkDialog, setShowUnlinkDialog] = useState(false)
  const [unlinkScope, setUnlinkScope] = useState<'all' | 'range'>('all')
  const [unlinkRangeBy, setUnlinkRangeBy] = useState<string>('productDate')
  const [unlinkStart, setUnlinkStart] = useState<string>('')
  const [unlinkEnd, setUnlinkEnd] = useState<string>('')
  // Blanks-only for other operations
  const [setDateBlanksOnly, setSetDateBlanksOnly] = useState<boolean>(false)
  const [daysBlanksOnly, setDaysBlanksOnly] = useState<boolean>(false)
  const [daysUnit, setDaysUnit] = useState<'days' | 'weeks'>('days')
  const [daysRollRule, setDaysRollRule] = useState<'none' | 'next' | 'prev' | 'nearest'>('none')
  const [daysHolidaysCsv, setDaysHolidaysCsv] = useState<string>('')
  const [daysFilledOnly, setDaysFilledOnly] = useState<boolean>(false)
  const [daysFixedOnly, setDaysFixedOnly] = useState<boolean>(false)
  const [daysLinkedOnly, setDaysLinkedOnly] = useState<boolean>(false)
  const [copyBlanksOnly, setCopyBlanksOnly] = useState<boolean>(false)
  
  const dropdownRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 })
  const MENU_WIDTH = 256
  // Helpers for preview counts
  const parseCellMDY = (val: string | undefined): Date | null => {
    if (!val) return null
    const parts = val.split('/')
    if (parts.length !== 3) return null
    const [m, d, y] = parts
    const dt = new Date(Number(y), Number(m) - 1, Number(d))
    return isNaN(dt.getTime()) ? null : dt
  }
  const parseISO = (iso: string | undefined): Date | null => {
    if (!iso) return null
    const [y, m, d] = iso.split('-')
    if (!y || !m || !d) return null
    const dt = new Date(Number(y), Number(m) - 1, Number(d))
    return isNaN(dt.getTime()) ? null : dt
  }
  const computeSetDateAffectedCount = (): number | null => {
    if (!rows || rows.length === 0) return null
    const filterByRange = (row: Record<string, unknown>) => {
      if (applyScope !== 'range') return true
      const by = rangeBy || 'productDate'
      const cell = String(row[by] || '')
      const cellDate = parseCellMDY(cell)
      const s = parseISO(rangeStart)
      const _e = parseISO(rangeEnd)
      if (!cellDate || !s || !e) return false
      return cellDate >= s && cellDate <= e
    }
    const filterByBlanks = (row: Record<string, unknown>) => {
      return setDateBlanksOnly ? !String(row[columnKey] || '').trim() : true
    }
    return rows.filter(r => filterByRange(r) && filterByBlanks(r)).length
  }

  const computeGenericAffectedCount = (opts: { blanksOnly?: boolean; filledOnly?: boolean; fixedOnly?: boolean; linkedOnly?: boolean }): number | null => {
    if (!rows || rows.length === 0) return null
    const satisfies = (row: Record<string, unknown>) => {
      const val = String(row[columnKey] || '')
      const typeVal = String(row[`${columnKey}Type`] || '')
      if (opts.blanksOnly && val.trim()) return false
      if (opts.filledOnly && !val.trim()) return false
      if (opts.fixedOnly && typeVal !== 'fixed') return false
      if (opts.linkedOnly && typeVal !== 'relative') return false
      return true
    }
    return rows.filter(satisfies).length
  }

  // Calculate dropdown position and handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setShowSubMenu(null)
      }
    }

    const updatePosition = () => {
      if (buttonRef.current && isOpen) {
        const rect = buttonRef.current.getBoundingClientRect()
        // Use viewport coordinates for fixed positioning (no scroll offsets)
        // Clamp to viewport so the dropdown doesn't overflow horizontally
        const clampedLeft = Math.max(8, Math.min(rect.left, (window.innerWidth - MENU_WIDTH - 8)))
        setDropdownPosition({
          top: rect.bottom + 4,
          left: clampedLeft
        })
      }
    }

    if (isOpen) {
      updatePosition()
      document.addEventListener('mousedown', handleClickOutside)
      window.addEventListener('scroll', updatePosition)
      window.addEventListener('resize', updatePosition)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('scroll', updatePosition)
      window.removeEventListener('resize', updatePosition)
    }
  }, [isOpen])

  const handleOperation = (operation: BulkOperation) => {
    console.log('🔄 ColumnHeaderDropdown: handleOperation called with:', operation)
    onBulkUpdate(operation)
    setIsOpen(false)
    setShowSubMenu(null)
  }

  const handleSetDate = () => {
    if (customDate) {
      console.log('🔄 handleSetDate: customDate =', customDate)
      handleOperation({
        type: 'set-date',
        value: customDate,
        applyTo: applyScope,
        rangeBy,
        rangeStart: applyScope === 'range' ? (rangeStart || undefined) : undefined,
        rangeEnd: applyScope === 'range' ? (rangeEnd || undefined) : undefined,
        blanksOnly: setDateBlanksOnly
      })
      setCustomDate('')
      setShowDateDialog(false)
    }
  }

  const handleAddSubtractDays = (type: 'add-days' | 'subtract-days') => {
    if (customDays) {
      handleOperation({
        type,
        value: parseInt(customDays, 10),
        dayType,
        blanksOnly: daysBlanksOnly
      })
      setCustomDays('')
      setShowDaysDialog(null)
    }
  }

  const handleCopyFrom = () => {
    if (selectedColumn) {
      handleOperation({
        type: 'copy-from',
        sourceColumn: selectedColumn,
        offset: columnOffset ? parseInt(columnOffset, 10) : 0,
        dayType
      })
      setSelectedColumn('')
      setColumnOffset('')
      setShowCopyDialog(false)
    }
  }

  const quickDayOptions = Array.from({ length: 30 }, (_, i) => i + 1)

  // Gather linking/calculation formulas for this column
  const getGroupedFormulas = (type: 'relative' | 'calculated') => {
    if (!rows || rows.length === 0) return [] as Array<{ logic: string; count: number }>
    const keyType = `${columnKey}Type`
    const keyLogic = `${columnKey}Logic`
    const bucket: Record<string, number> = {}
    rows.forEach(r => {
      const t = String(r[keyType] || '')
      if (t === type) {
        const raw = String(r[keyLogic] || '').trim()
        const logic = raw || (type === 'relative' ? 'Relative to reference (offset days)' : 'Calculated by business rule')
        bucket[logic] = (bucket[logic] || 0) + 1
      }
    })
    return Object.entries(bucket)
      .map(([logic, count]) => ({ logic, count }))
      .sort((a, b) => b.count - a.count)
  }

  const linkedFormulas = getGroupedFormulas('relative')
  const calculatedFormulas = getGroupedFormulas('calculated')

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <Button
        ref={buttonRef}
        variant="ghost"
        size="sm"
        className="h-7 w-7 p-1 text-ocean-700 hover:text-ocean-800 hover:bg-ocean-100 border border-transparent hover:border-ocean-300 rounded"
        onClick={() => setIsOpen(!isOpen)}
        title="Column bulk operations"
      >
        <ChevronDown className="h-4 w-4" />
      </Button>

      {isOpen && createPortal(
        <div 
          ref={dropdownRef}
          className="fixed z-[9999] w-64 max-h-[80vh] overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg"
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left
          }}
        >
          <div className="py-1">
            {/* Column status summary */}
            <div className="px-3 py-2 text-[11px] text-gray-700 border-b">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-1 py-[1px] rounded bg-gray-50 border text-gray-700">
                  <span className="text-[10px]">{columnLabel}</span>
                </span>
                {rows && <span className="ml-auto text-gray-500">{rows.length} rows</span>}
              </div>
              <div className="mt-1 flex flex-wrap gap-2">
                {rows && (
                  <>
                    <span className="text-[10px] text-gray-600">Fixed: {rows.filter(r => String(r[`${columnKey}Type`] || '') === 'fixed').length}</span>
                    <span className="text-[10px] text-blue-700">Linked: {rows.filter(r => String(r[`${columnKey}Type`] || '') === 'relative').length}</span>
                    <span className="text-[10px] text-indigo-700">Calculated: {rows.filter(r => String(r[`${columnKey}Type`] || '') === 'calculated').length}</span>
                  </>
                )}
              </div>
              {(linkedFormulas.length > 0 || calculatedFormulas.length > 0) && (
                <div className="mt-2 space-y-1">
                  {linkedFormulas.length > 0 && (
                    <div>
                      <div className="text-[10px] font-medium text-blue-700">Linked formulas</div>
                      <ul className="mt-1 space-y-1">
                        {linkedFormulas.slice(0, 3).map((f, i) => (
                          <li key={`lf-${i}`} className="flex items-start gap-2 text-[10px] text-gray-700">
                            <span className="mt-[2px] text-blue-600">🔗</span>
                            <span className="flex-1">{f.logic}</span>
                            <span className="text-gray-500">{f.count}</span>
                          </li>
                        ))}
                        {linkedFormulas.length > 3 && (
                          <li className="text-[10px] text-gray-500">+{linkedFormulas.length - 3} more…</li>
                        )}
                      </ul>
                    </div>
                  )}
                  {calculatedFormulas.length > 0 && (
                    <div>
                      <div className="text-[10px] font-medium text-indigo-700">Calculated rules</div>
                      <ul className="mt-1 space-y-1">
                        {calculatedFormulas.slice(0, 3).map((f, i) => (
                          <li key={`cf-${i}`} className="flex items-start gap-2 text-[10px] text-gray-700">
                            <span className="mt-[2px] text-indigo-600">⚙️</span>
                            <span className="flex-1">{f.logic}</span>
                            <span className="text-gray-500">{f.count}</span>
                          </li>
                        ))}
                        {calculatedFormulas.length > 3 && (
                          <li className="text-[10px] text-gray-500">+{calculatedFormulas.length - 3} more…</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
            {/* Unlink to Fixed */}
            <button
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              onClick={() => {
                setShowUnlinkDialog(true)
                setIsOpen(false)
                setShowSubMenu(null)
              }}
            >
              <Settings className="h-4 w-4 text-gray-600" />
              Unlink to Fixed...
              <span className="ml-auto text-[10px] text-gray-400">Stop auto-updates</span>
            </button>

            {/* Link to Reference */}
            <button
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              onClick={() => {
                setShowLinkDialog(true)
                setIsOpen(false)
                setShowSubMenu(null)
              }}
            >
              <Link2 className="h-4 w-4 text-blue-600" />
              Link to Reference...
              <span className="ml-auto text-[10px] text-gray-400">Auto-update from base</span>
            </button>

            {/* Set Specific Date */}
            <button
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              onClick={() => {
                setShowDateDialog(true)
                setIsOpen(false)
                setShowSubMenu(null)
              }}
            >
              <Calendar className="h-4 w-4 text-blue-600" />
              Set Specific Date
              <span className="ml-auto text-[10px] text-gray-400">Make Fixed</span>
            </button>

            {/* Add Days */}
            <div
              className="relative"
              onMouseEnter={() => setShowSubMenu('add')}
              onMouseLeave={() => setShowSubMenu(null)}
            >
              <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2" title="Add days to the current column. If empty, uses Product Date by default.">
                <Plus className="h-4 w-4 text-green-600" />
                Add Days
                <ChevronDown className="h-3 w-3 ml-auto rotate-[-90deg]" />
              </button>
              
              {showSubMenu === 'add' && createPortal(
                (() => {
                  const proposedLeft = dropdownPosition.left + MENU_WIDTH
                  const overflowRight = proposedLeft + MENU_WIDTH + 8 > window.innerWidth
                  const left = overflowRight ? Math.max(8, dropdownPosition.left - MENU_WIDTH) : proposedLeft
                  const top = dropdownPosition.top
                  return (
                    <div 
                      className="fixed w-64 max-h-[80vh] overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg z-[10000]"
                      style={{ top, left }}
                    >
                  <div className="py-1">
                    <div className="px-3 py-2 border-b space-y-2">
                      <div className="text-[11px] text-gray-600">Apply to column</div>
                      <select
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                        value={selectedTargetColumn || columnKey}
                        onChange={(e) => setSelectedTargetColumn(e.target.value)}
                      >
                        {[{ key: columnKey, label: columnLabel }, ...availableColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                          if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                          return acc
                        }, []).map(col => (
                          <option key={col.key} value={col.key}>{col.label}</option>
                        ))}
                      </select>
                      <div className="text-[11px] text-gray-600">Base date (when cell is empty)</div>
                      <select
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                        value={selectedBaseColumn || 'productDate'}
                        onChange={(e) => setSelectedBaseColumn(e.target.value)}
                      >
                        {[{ key: 'productDate', label: 'Product Date' }, ...referenceColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                          if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                          return acc
                        }, []).map(col => (
                          <option key={col.key} value={col.key}>{col.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="px-3 py-2 border-b space-y-2">
                      <div className="text-[11px] text-gray-600">Units and rules</div>
                      <div className="grid grid-cols-2 gap-2">
                        <select className="w-full px-2 py-1 text-sm border border-gray-300 rounded" value={daysUnit} onChange={e => setDaysUnit(e.target.value as 'days'|'weeks')}>
                          <option value="days">Days</option>
                          <option value="weeks">Weeks</option>
                        </select>
                        <select className="w-full px-2 py-1 text-sm border border-gray-300 rounded" value={daysRollRule} onChange={e => setDaysRollRule(e.target.value as any)}>
                          <option value="none">No roll</option>
                          <option value="next">Roll to next business</option>
                          <option value="prev">Roll to previous business</option>
                          <option value="nearest">Roll to nearest business</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1 text-sm text-gray-700">
                        <label className="flex items-center gap-2"><input type="checkbox" checked={daysFilledOnly} onChange={e=>setDaysFilledOnly(e.target.checked)} /> Filled only</label>
                        <label className="flex items-center gap-2"><input type="checkbox" checked={daysFixedOnly} onChange={e=>setDaysFixedOnly(e.target.checked)} /> Fixed only</label>
                        <label className="flex items-center gap-2"><input type="checkbox" checked={daysLinkedOnly} onChange={e=>setDaysLinkedOnly(e.target.checked)} /> Linked only</label>
                      </div>
                      {rows && (
                        <div className="text-[11px] text-gray-600">Will update <span className="font-medium">{computeGenericAffectedCount({ blanksOnly: daysBlanksOnly, filledOnly: daysFilledOnly, fixedOnly: daysFixedOnly, linkedOnly: daysLinkedOnly }) ?? 0}</span> row(s)</div>
                      )}
                      <div className="pt-1">
                        <button className="text-[11px] text-ocean-700 hover:underline" onClick={() => { setShowDaysDialog('add'); setIsOpen(false); }}>More options…</button>
                      </div>
                    </div>
                    <div className="px-3 py-1 text-xs font-medium text-gray-500 border-b">Calendar Days</div>
                    {quickDayOptions.map(days => (
                      <button
                        key={`cal-${days}`}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50"
                        onClick={() => handleOperation({ type: 'add-days', value: daysUnit === 'weeks' ? days*7 : days, dayType: 'calendar', sourceColumn: (selectedBaseColumn || 'productDate'), targetColumn: (selectedTargetColumn || columnKey), rollRule: daysRollRule, holidaysCsv: daysHolidaysCsv, blanksOnly: daysBlanksOnly, filledOnly: daysFilledOnly, fixedOnly: daysFixedOnly, linkedOnly: daysLinkedOnly })}
                      >
                        +{days} calendar days
                      </button>
                    ))}
                    <div className="px-3 py-1 text-xs font-medium text-gray-500 border-b border-t">Business Days</div>
                    {quickDayOptions.map(days => (
                      <button
                        key={`bus-${days}`}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50"
                        onClick={() => handleOperation({ type: 'add-days', value: daysUnit === 'weeks' ? days*7 : days, dayType: 'business', sourceColumn: (selectedBaseColumn || 'productDate'), targetColumn: (selectedTargetColumn || columnKey), rollRule: daysRollRule, holidaysCsv: daysHolidaysCsv, blanksOnly: daysBlanksOnly, filledOnly: daysFilledOnly, fixedOnly: daysFixedOnly, linkedOnly: daysLinkedOnly })}
                      >
                        +{days} business days
                      </button>
                    ))}
                  </div>
                    </div>
                  )
                })(),
                document.body
              )}
            </div>

            {/* Subtract Days */}
            <div
              className="relative"
              onMouseEnter={() => setShowSubMenu('subtract')}
              onMouseLeave={() => setShowSubMenu(null)}
            >
              <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2" title="Subtract days from the current column. If empty, uses Product Date by default.">
                <Minus className="h-4 w-4 text-red-600" />
                Subtract Days
                <ChevronDown className="h-3 w-3 ml-auto rotate-[-90deg]" />
              </button>
              
              {showSubMenu === 'subtract' && createPortal(
                (() => {
                  const proposedLeft = dropdownPosition.left + MENU_WIDTH
                  const overflowRight = proposedLeft + MENU_WIDTH + 8 > window.innerWidth
                  const left = overflowRight ? Math.max(8, dropdownPosition.left - MENU_WIDTH) : proposedLeft
                  const top = dropdownPosition.top + 32
                  return (
                    <div 
                      className="fixed w-64 max-h-[80vh] overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg z-[10000]"
                      style={{ top, left }}
                    >
                  <div className="py-1">
                    <div className="px-3 py-2 border-b space-y-2">
                      <div className="text-[11px] text-gray-600">Apply to column</div>
                      <select
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                        value={selectedTargetColumn || columnKey}
                        onChange={(e) => setSelectedTargetColumn(e.target.value)}
                      >
                        {[{ key: columnKey, label: columnLabel }, ...availableColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                          if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                          return acc
                        }, []).map(col => (
                          <option key={col.key} value={col.key}>{col.label}</option>
                        ))}
                      </select>
                      <div className="text-[11px] text-gray-600">Base date (when cell is empty)</div>
                      <select
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                        value={selectedBaseColumn || 'productDate'}
                        onChange={(e) => setSelectedBaseColumn(e.target.value)}
                      >
                        {[{ key: 'productDate', label: 'Product Date' }, ...referenceColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                          if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                          return acc
                        }, []).map(col => (
                          <option key={col.key} value={col.key}>{col.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="px-3 py-1 text-xs font-medium text-gray-500 border-b">Calendar Days</div>
                    {quickDayOptions.map(days => (
                      <button
                        key={`cal-${days}`}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50"
                        onClick={() => handleOperation({ type: 'subtract-days', value: days, dayType: 'calendar', sourceColumn: (selectedBaseColumn || 'productDate'), targetColumn: (selectedTargetColumn || columnKey) })}
                      >
                        -{days} calendar days
                      </button>
                    ))}
                    <div className="px-3 py-1 text-xs font-medium text-gray-500 border-b border-t">Business Days</div>
                    {quickDayOptions.map(days => (
                      <button
                        key={`bus-${days}`}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50"
                        onClick={() => handleOperation({ type: 'subtract-days', value: days, dayType: 'business', sourceColumn: (selectedBaseColumn || 'productDate'), targetColumn: (selectedTargetColumn || columnKey) })}
                      >
                        -{days} business days
                      </button>
                    ))}
                  </div>
                    </div>
                  )
                })(),
                document.body
              )}
            </div>

            {/* Copy from Column */}
            <button
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              onClick={() => {
                setShowCopyDialog(true)
                setIsOpen(false)
                setShowSubMenu(null)
              }}
            >
              <Copy className="h-4 w-4 text-purple-600" />
              Copy from Column
            </button>

            {/* Smart Dates */}
            <button
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              onClick={() => {
                setShowSmartDialog(true)
                setIsOpen(false)
                setShowSubMenu(null)
              }}
            >
              <Clock className="h-4 w-4 text-indigo-600" />
              Smart Dates...
            </button>

            <div className="border-t my-1"></div>

            {/* Clear */}
            <button
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600"
              onClick={() => {
                setShowClearDialog(true)
                setIsOpen(false)
                setShowSubMenu(null)
              }}
            >
              <Trash2 className="h-4 w-4" />
              Clear...
            </button>

            {/* Advanced Options */}
            <button
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-gray-700"
              onClick={() => {
                setShowAdvancedDialog(true)
                setIsOpen(false)
                setShowSubMenu(null)
              }}
            >
              <Settings className="h-4 w-4" />
              Advanced Options...
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* Set Date Dialog */}
      <Dialog open={showDateDialog} onOpenChange={setShowDateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Set {columnLabel}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-xs text-gray-600">
              Set a specific date for this column. Use this when you want a fixed, manual date that does not auto-update.
            </div>
            <FloatingLabelInput
              label="Select Date"
              type="date"
              value={customDate}
              onChange={setCustomDate}
              modal
              onFocus={() => {
                if (!customDate) {
                  const now = new Date()
                  const yyyy = now.getFullYear()
                  const mm = String(now.getMonth() + 1).padStart(2, '0')
                  const dd = String(now.getDate()).padStart(2, '0')
                  setCustomDate(`${yyyy}-${mm}-${dd}`)
                }
              }}
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Apply To</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input type="radio" value="all" checked={applyScope==='all'} onChange={() => setApplyScope('all')} />
                  <span className="text-sm">All rows</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" value="range" checked={applyScope==='range'} onChange={() => setApplyScope('range')} />
                  <span className="text-sm">Date range</span>
                </label>
              </div>
            </div>
            {applyScope === 'range' && (
              <div className="space-y-3 border p-3 rounded-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Range By</label>
                  <select
                    value={rangeBy}
                    onChange={(e) => setRangeBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                  >
                    {[{ key: 'productDate', label: 'Product Date' }, ...availableColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                      if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                      return acc
                    }, []).map(col => (
                      <option key={col.key} value={col.key}>{col.label}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <FloatingLabelInput label="Start Date" type="date" value={rangeStart} onChange={setRangeStart} modal />
                  <FloatingLabelInput label="End Date" type="date" value={rangeEnd} onChange={setRangeEnd} modal />
                </div>
              </div>
            )}
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={setDateBlanksOnly} onChange={(e) => setSetDateBlanksOnly(e.target.checked)} />
              Only fill blanks
            </label>
            {rows && (
              <div className="text-xs text-gray-600">
                Will update <span className="font-medium">{computeSetDateAffectedCount() ?? 0}</span> row(s)
              </div>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowDateDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSetDate} disabled={!customDate}>
                Apply
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Smart Dates Dialog */}
      <Dialog open={showSmartDialog} onOpenChange={setShowSmartDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Smart Dates - {columnLabel}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-xs text-gray-600">
              Set this column to the first or last day of the month based on its current date or the base when empty.
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Smart Rule</label>
              <div className="flex gap-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" checked={smartDateType==='first-of-month'} onChange={()=>setSmartDateType('first-of-month')} />
                  First day of month
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" checked={smartDateType==='last-of-month'} onChange={()=>setSmartDateType('last-of-month')} />
                  Last day of month
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Apply To</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input type="radio" value="all" checked={applyScope==='all'} onChange={() => setApplyScope('all')} />
                  <span className="text-sm">All rows</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" value="range" checked={applyScope==='range'} onChange={() => setApplyScope('range')} />
                  <span className="text-sm">Date range</span>
                </label>
              </div>
            </div>
            {applyScope === 'range' && (
              <div className="space-y-3 border p-3 rounded-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Range By</label>
                  <select
                    value={rangeBy}
                    onChange={(e) => setRangeBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                  >
                    {[{ key: 'productDate', label: 'Product Date' }, ...availableColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                      if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                      return acc
                    }, []).map(col => (
                      <option key={col.key} value={col.key}>{col.label}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <FloatingLabelInput label="Start Date" type="date" value={rangeStart} onChange={setRangeStart} modal />
                  <FloatingLabelInput label="End Date" type="date" value={rangeEnd} onChange={setRangeEnd} modal />
                </div>
              </div>
            )}
            <div className="space-y-1">
              <div className="text-sm font-medium text-gray-700">Filters</div>
              <div className="flex flex-col gap-1 text-sm text-gray-700">
                <label className="flex items-center gap-2"><input type="checkbox" checked={smartBlanksOnly} onChange={e=>setSmartBlanksOnly(e.target.checked)} /> Only fill blanks</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={smartFilledOnly} onChange={e=>setSmartFilledOnly(e.target.checked)} /> Filled only</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={smartFixedOnly} onChange={e=>setSmartFixedOnly(e.target.checked)} /> Fixed only</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={smartLinkedOnly} onChange={e=>setSmartLinkedOnly(e.target.checked)} /> Linked only</label>
              </div>
              {rows && (
                <div className="text-[11px] text-gray-600">Will update <span className="font-medium">{computeGenericAffectedCount({ blanksOnly: smartBlanksOnly, filledOnly: smartFilledOnly, fixedOnly: smartFixedOnly, linkedOnly: smartLinkedOnly }) ?? 0}</span> row(s)</div>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowSmartDialog(false)}>Cancel</Button>
              <Button onClick={() => {
                handleOperation({ type: 'smart-date', smartDateType, blanksOnly: smartBlanksOnly, filledOnly: smartFilledOnly, fixedOnly: smartFixedOnly, linkedOnly: smartLinkedOnly, applyTo: applyScope, rangeBy, rangeStart, rangeEnd })
                setShowSmartDialog(false)
              }}>Apply</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Clear Dialog */}
      <Dialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Clear - {columnLabel}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-xs text-gray-600">Remove dates from this column with optional filters and range.</div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Apply To</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input type="radio" value="all" checked={applyScope==='all'} onChange={() => setApplyScope('all')} />
                  <span className="text-sm">All rows</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" value="range" checked={applyScope==='range'} onChange={() => setApplyScope('range')} />
                  <span className="text-sm">Date range</span>
                </label>
              </div>
            </div>
            {applyScope === 'range' && (
              <div className="space-y-3 border p-3 rounded-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Range By</label>
                  <select
                    value={rangeBy}
                    onChange={(e) => setRangeBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                  >
                    {[{ key: 'productDate', label: 'Product Date' }, ...availableColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                      if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                      return acc
                    }, []).map(col => (
                      <option key={col.key} value={col.key}>{col.label}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <FloatingLabelInput label="Start Date" type="date" value={rangeStart} onChange={setRangeStart} modal />
                  <FloatingLabelInput label="End Date" type="date" value={rangeEnd} onChange={setRangeEnd} modal />
                </div>
              </div>
            )}
            <div className="flex flex-col gap-1 text-sm text-gray-700">
              <label className="flex items-center gap-2"><input type="checkbox" checked={clearFilledOnly} onChange={e=>setClearFilledOnly(e.target.checked)} /> Filled only</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={clearFixedOnly} onChange={e=>setClearFixedOnly(e.target.checked)} /> Fixed only</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={clearLinkedOnly} onChange={e=>setClearLinkedOnly(e.target.checked)} /> Linked only</label>
            </div>
            {rows && (
              <div className="text-[11px] text-gray-600">Will clear <span className="font-medium">{computeGenericAffectedCount({ blanksOnly: false, filledOnly: clearFilledOnly, fixedOnly: clearFixedOnly, linkedOnly: clearLinkedOnly }) ?? 0}</span> row(s)</div>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowClearDialog(false)}>Cancel</Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={() => {
                handleOperation({ type: 'clear', applyTo: applyScope, rangeBy, rangeStart, rangeEnd, filledOnly: clearFilledOnly, fixedOnly: clearFixedOnly, linkedOnly: clearLinkedOnly })
                setShowClearDialog(false)
              }}>Clear</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      {/* Add/Subtract Days Dialog */}
      <Dialog open={!!showDaysDialog} onOpenChange={() => setShowDaysDialog(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {showDaysDialog === 'add' ? 'Add' : 'Subtract'} Days - {columnLabel}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-xs text-gray-600">
              Shift dates in this column forward or backward. If a cell is blank, the shift uses the Product Date as the base.
              Use this when you need to bulk move timelines without creating a link.
            </div>
            <FloatingLabelInput
              label="Number of Days"
              type="number"
              value={customDays}
              onChange={setCustomDays}
              modal
            />
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-sm font-medium text-gray-700">Units</label>
                  <select className="w-full px-2 py-1 text-sm border border-gray-300 rounded" value={daysUnit} onChange={e=>setDaysUnit(e.target.value as any)}>
                    <option value="days">Days</option>
                    <option value="weeks">Weeks</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Roll Rule</label>
                  <select className="w-full px-2 py-1 text-sm border border-gray-300 rounded" value={daysRollRule} onChange={e=>setDaysRollRule(e.target.value as any)}>
                    <option value="none">No roll</option>
                    <option value="next">Next business</option>
                    <option value="prev">Previous business</option>
                    <option value="nearest">Nearest business</option>
                  </select>
                </div>
              </div>
              <FloatingLabelInput label="Holidays (YYYY-MM-DD, comma-separated)" type="text" value={daysHolidaysCsv} onChange={setDaysHolidaysCsv} modal />
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Day Type:</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="business"
                    checked={dayType === 'business'}
                    onChange={(e) => setDayType(e.target.value as 'business')}
                  />
                  <span className="text-sm">Business Days (excludes weekends)</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="calendar"
                    checked={dayType === 'calendar'}
                    onChange={(e) => setDayType(e.target.value as 'calendar')}
                  />
                  <span className="text-sm">Calendar Days</span>
                </label>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={daysBlanksOnly} onChange={(e) => setDaysBlanksOnly(e.target.checked)} />
              Only fill blanks
            </label>
              <div className="flex flex-col gap-1 text-sm text-gray-700">
                <label className="flex items-center gap-2"><input type="checkbox" checked={daysFilledOnly} onChange={e=>setDaysFilledOnly(e.target.checked)} /> Filled only</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={daysFixedOnly} onChange={e=>setDaysFixedOnly(e.target.checked)} /> Fixed only</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={daysLinkedOnly} onChange={e=>setDaysLinkedOnly(e.target.checked)} /> Linked only</label>
              </div>
              {rows && (
                <div className="text-xs text-gray-600">Will update <span className="font-medium">{computeGenericAffectedCount({ blanksOnly: daysBlanksOnly, filledOnly: daysFilledOnly, fixedOnly: daysFixedOnly, linkedOnly: daysLinkedOnly }) ?? 0}</span> row(s)</div>
              )}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowDaysDialog(null)}>
                Cancel
              </Button>
              <Button 
                onClick={() => handleAddSubtractDays(showDaysDialog === 'add' ? 'add-days' : 'subtract-days')} 
                disabled={!customDays}
              >
                Apply
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Copy from Column Dialog */}
      <Dialog open={showCopyDialog} onOpenChange={setShowCopyDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Copy to {columnLabel}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-xs text-gray-600">
              Copy dates from another column into this one. Optionally add an offset and choose day type for the offset.
              Use this for one-time syncs; copied cells will be Fixed unless later linked.
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Source Column:</label>
              <select
                value={selectedColumn}
                onChange={(e) => setSelectedColumn(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
              >
                <option value="">Select column...</option>
                {availableColumns.map(col => (
                  <option key={col.key} value={col.key}>
                    {col.label}
                  </option>
                ))}
              </select>
            </div>
            <FloatingLabelInput
              label="Offset Days (optional)"
              type="number"
              value={columnOffset}
              onChange={setColumnOffset}
              placeholder="0"
              modal
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Day Type for Offset:</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="business"
                    checked={dayType === 'business'}
                    onChange={(e) => setDayType(e.target.value as 'business')}
                  />
                  <span className="text-sm">Business Days</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="calendar"
                    checked={dayType === 'calendar'}
                    onChange={(e) => setDayType(e.target.value as 'calendar')}
                  />
                  <span className="text-sm">Calendar Days</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowCopyDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleCopyFrom} disabled={!selectedColumn}>
                Apply
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Link to Reference Dialog */}
      <Dialog open={showLinkDialog} onOpenChange={setShowLinkDialog}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Link {columnLabel} to Reference</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-xs text-gray-600">
              Link this column to a base date with an optional offset and rules. Linked cells update automatically when the base changes.
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                Reference Column
                <Tooltip content="The base column this date will follow, e.g., Product Date."><Info className="h-3 w-3 text-gray-400" /></Tooltip>
              </label>
              <select
                value={linkBaseColumn}
                onChange={(e) => setLinkBaseColumn(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
              >
                {[{ key: 'productDate', label: 'Product Date' }, ...referenceColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                  if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                  return acc
                }, []).map(col => (
                  <option key={col.key} value={col.key}>{col.label}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FloatingLabelInput
                label="Offset Days (can be negative)"
                type="number"
                value={linkOffset}
                onChange={setLinkOffset}
                modal
              />
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                      Units
                      <Tooltip content="Choose days or weeks. Weeks are converted to days automatically."><Info className="h-3 w-3 text-gray-400" /></Tooltip>
                    </label>
                    <select className="w-full px-2 py-1 text-sm border border-gray-300 rounded" value={linkUnit} onChange={e=>setLinkUnit(e.target.value as any)}>
                      <option value="days">Days</option>
                      <option value="weeks">Weeks</option>
                    </select>
                  </div>
            </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                      Day Type
                      <Tooltip content="Business days skip weekends; Calendar days include all days."><Info className="h-3 w-3 text-gray-400" /></Tooltip>
                    </label>
                    <div className="flex gap-4 mt-1">
                      <label className="flex items-center gap-2">
                        <input type="radio" value="business" checked={linkDayType==='business'} onChange={() => setLinkDayType('business')} />
                        <span className="text-sm">Business</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="radio" value="calendar" checked={linkDayType==='calendar'} onChange={() => setLinkDayType('calendar')} />
                        <span className="text-sm">Calendar</span>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                      Roll Rule
                      <Tooltip content="If the result lands on a weekend/holiday, choose how to adjust to a business day."><Info className="h-3 w-3 text-gray-400" /></Tooltip>
                    </label>
                    <select className="w-full px-2 py-1 text-sm border border-gray-300 rounded" value={rollRule} onChange={e=>setRollRule(e.target.value as any)}>
                      <option value="none">No roll</option>
                      <option value="next">Next business</option>
                      <option value="prev">Previous business</option>
                      <option value="nearest">Nearest business</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input type="checkbox" checked={useMonthAnchor} onChange={e=>setUseMonthAnchor(e.target.checked)} />
                    <span className="flex items-center gap-1">Month anchor <Tooltip content="Anchor to first/last day of a month, optionally with a month offset."><Info className="h-3 w-3 text-gray-400" /></Tooltip></span>
                  </label>
                  {useMonthAnchor && (
                    <div className="grid grid-cols-2 gap-2">
                      <select className="w-full px-2 py-1 text-sm border border-gray-300 rounded" value={monthAnchor} onChange={e=>setMonthAnchor(e.target.value as any)}>
                        <option value="first-of-month">First of month</option>
                        <option value="last-of-month">Last of month</option>
                      </select>
                      <FloatingLabelInput label="Month Offset" type="number" value={monthOffset} onChange={setMonthOffset} modal />
                    </div>
                  )}
                </div>
                <FloatingLabelInput label="Holidays (YYYY-MM-DD, comma-separated)" type="text" value={holidaysCsv} onChange={setHolidaysCsv} modal />
                <div className="text-[11px] text-gray-600">Optional: used with roll rules to avoid specific dates.</div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                Apply To
                <Tooltip content="Choose all rows or only those within a date range."><Info className="h-3 w-3 text-gray-400" /></Tooltip>
              </label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input type="radio" value="all" checked={applyScope==='all'} onChange={() => setApplyScope('all')} />
                  <span className="text-sm">All rows</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" value="range" checked={applyScope==='range'} onChange={() => setApplyScope('range')} />
                  <span className="text-sm">Date range</span>
                </label>
              </div>
            </div>

            {applyScope === 'range' && (
              <div className="space-y-3 border p-3 rounded-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                    Range By
                    <Tooltip content="Which column’s date defines the range filter (default Product Date)."><Info className="h-3 w-3 text-gray-400" /></Tooltip>
                  </label>
                  <select
                    value={rangeBy}
                    onChange={(e) => setRangeBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                  >
                    {[{ key: 'productDate', label: 'Product Date' }, ...availableColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                      if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                      return acc
                    }, []).map(col => (
                      <option key={col.key} value={col.key}>{col.label}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <FloatingLabelInput label="Start Date" type="date" value={rangeStart} onChange={setRangeStart} modal />
                  <FloatingLabelInput label="End Date" type="date" value={rangeEnd} onChange={setRangeEnd} modal />
                </div>
              </div>
            )}

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={linkBlanksOnly} onChange={(e) => setLinkBlanksOnly(e.target.checked)} />
              <span className="flex items-center gap-1">Only fill blanks <Tooltip content="When checked, existing values won’t be overwritten."><Info className="h-3 w-3 text-gray-400" /></Tooltip></span>
            </label>

            {/* Live formula preview */}
            <div className="text-[11px] text-gray-700 bg-gray-50 border border-gray-200 rounded px-2 py-1">
              <span className="font-medium">Formula:</span>{' '}
              {columnLabel} = {linkBaseColumn || 'Product Date'}{' '}
              {(() => {
                const off = parseInt(linkOffset || '0', 10) || 0
                if (off === 0) return '+ 0 days'
                return `${off > 0 ? '+' : '-'} ${Math.abs(linkUnit === 'weeks' ? off * 7 : off)} days`
              })()}{' '}
              ({linkDayType})
              {useMonthAnchor && ` • ${monthAnchor}${monthOffset ? ` • month offset ${monthOffset}` : ''}`}
              {rollRule !== 'none' && ` • roll ${rollRule}`}
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowLinkDialog(false)}>Cancel</Button>
              <Button
                onClick={() => {
                  const offsetNum = parseInt(linkOffset || '0', 10)
                  handleOperation({
                    type: 'link-to',
                    sourceColumn: linkBaseColumn,
                    targetColumn: columnKey,
                    offset: isNaN(offsetNum) ? 0 : (linkUnit === 'weeks' ? offsetNum * 7 : offsetNum),
                    dayType: linkDayType,
                    applyTo: applyScope,
                    rangeBy: rangeBy,
                    rangeStart: rangeStart || undefined,
                    rangeEnd: rangeEnd || undefined,
                    blanksOnly: linkBlanksOnly,
                    rollRule,
                    holidaysCsv,
                    useMonthAnchor,
                    monthAnchor,
                    monthOffset: parseInt(monthOffset || '0', 10) || 0
                  })
                  setShowLinkDialog(false)
                }}
                disabled={applyScope==='range' && (!rangeStart || !rangeEnd)}
              >
                Apply
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Unlink to Fixed Dialog */}
      <Dialog open={showUnlinkDialog} onOpenChange={setShowUnlinkDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Unlink {columnLabel} to Fixed</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-xs text-gray-600">
              Converts Relative or Calculated cells to Fixed and stops future cascading. Dates remain unchanged.
              Use this when you want manual control over dates going forward.
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Apply To</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input type="radio" value="all" checked={unlinkScope==='all'} onChange={() => setUnlinkScope('all')} />
                  <span className="text-sm">All rows</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" value="range" checked={unlinkScope==='range'} onChange={() => setUnlinkScope('range')} />
                  <span className="text-sm">Date range</span>
                </label>
              </div>
            </div>
            {unlinkScope === 'range' && (
              <div className="space-y-3 border p-3 rounded-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Range By</label>
                  <select
                    value={unlinkRangeBy}
                    onChange={(e) => setUnlinkRangeBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                  >
                    {[{ key: 'productDate', label: 'Product Date' }, ...availableColumns].reduce((acc: Array<{key:string;label:string}>, cur) => {
                      if (!acc.find(a => a.key === cur.key)) acc.push(cur)
                      return acc
                    }, []).map(col => (
                      <option key={col.key} value={col.key}>{col.label}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <FloatingLabelInput label="Start Date" type="date" value={unlinkStart} onChange={setUnlinkStart} modal />
                  <FloatingLabelInput label="End Date" type="date" value={unlinkEnd} onChange={setUnlinkEnd} modal />
                </div>
              </div>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowUnlinkDialog(false)}>Cancel</Button>
              <Button
                onClick={() => {
                  handleOperation({
                    type: 'unlink',
                    targetColumn: columnKey,
                    applyTo: unlinkScope,
                    rangeBy: unlinkRangeBy,
                    rangeStart: unlinkStart || undefined,
                    rangeEnd: unlinkEnd || undefined
                  })
                  setShowUnlinkDialog(false)
                }}
                disabled={unlinkScope==='range' && (!unlinkStart || !unlinkEnd)}
              >
                Apply
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Advanced Options Dialog */}
      <AdvancedBulkUpdateDialog
        isOpen={showAdvancedDialog}
        onClose={() => setShowAdvancedDialog(false)}
        selectedItems={[]} // Will be populated by parent
        title={`Advanced Bulk Update - ${columnLabel}`}
        description={`Configure advanced operations for ${columnLabel} column`}
        onBulkUpdate={async (updates) => {
          handleOperation({ type: 'advanced', value: updates })
          setShowAdvancedDialog(false)
        }}
      />
    </div>
  )
}

export default ColumnHeaderDropdown