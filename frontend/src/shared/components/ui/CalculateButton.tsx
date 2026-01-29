import React, { useState } from 'react'
import { Calculator, Check, X } from 'lucide-react'
import { Button } from './button'
import { Tooltip } from './tooltip'
import { calculateRelativeDate, parseRelativeDateLogic } from '../../utils/relativeDateCalculations'

interface CalculateButtonProps {
  currentValue: string
  sourceDate: string
  logic: string
  onCalculate: (newValue: string) => void
  disabled?: boolean
}

const CalculateButton: React.FC<CalculateButtonProps> = ({
  currentValue,
  sourceDate,
  logic,
  onCalculate,
  disabled = false
}) => {
  const [showPreview, setShowPreview] = useState(false)
  const [calculatedValue, setCalculatedValue] = useState<string | null>(null)

  const handleCalculateClick = () => {
    const rule = parseRelativeDateLogic(logic)
    if (!rule || !sourceDate) return

    const calculated = calculateRelativeDate(sourceDate, rule)
    if (calculated) {
      setCalculatedValue(calculated)
      setShowPreview(true)
    }
  }

  const handleApply = () => {
    if (calculatedValue) {
      onCalculate(calculatedValue)
      setShowPreview(false)
      setCalculatedValue(null)
    }
  }

  const handleCancel = () => {
    setShowPreview(false)
    setCalculatedValue(null)
  }

  if (showPreview && calculatedValue) {
    return (
      <div className="flex items-center gap-1">
        <div className="text-xs bg-blue-50 border border-blue-200 rounded px-2 py-1">
          <span className="text-gray-600">{currentValue}</span>
          <span className="mx-1 text-blue-600">→</span>
          <span className="text-blue-800 font-medium">{calculatedValue}</span>
        </div>
        <Tooltip content="Apply calculation" theme="default">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleApply}
            className="h-6 w-6 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
          >
            <Check className="h-3 w-3" />
          </Button>
        </Tooltip>
        <Tooltip content="Cancel" theme="default">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCancel}
            className="h-6 w-6 p-0 text-gray-500 hover:text-gray-700 hover:bg-gray-50"
          >
            <X className="h-3 w-3" />
          </Button>
        </Tooltip>
      </div>
    )
  }

  return (
    <Tooltip content={`Calculate: ${logic}`} theme="default">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleCalculateClick}
        disabled={disabled || !sourceDate}
        className="h-6 w-6 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50 disabled:opacity-50"
      >
        <Calculator className="h-3 w-3" />
      </Button>
    </Tooltip>
  )
}

export default CalculateButton