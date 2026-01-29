import React from 'react'
import { Label } from './label'
import { Tooltip } from './tooltip'
import { Switch } from './switch'
import { Info } from 'lucide-react'

export interface ToggleRowProps {
  label: string
  tooltip?: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

// Renders two grid cells: [label+tooltip] [switch]
export const ToggleRow: React.FC<ToggleRowProps> = ({ label, tooltip, checked, onChange, disabled }) => {
  return (
    <>
      <div className={`flex items-center gap-2 ${disabled ? 'masked' : ''}`}>
        <Label className={disabled ? 'opacity-60' : undefined}>{label}</Label>
        {tooltip && (
          <Tooltip content={tooltip} theme="default">
            <Info className="h-4 w-4 text-gray-400" />
          </Tooltip>
        )}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} disabled={disabled} />
    </>
  )
}

export default ToggleRow


