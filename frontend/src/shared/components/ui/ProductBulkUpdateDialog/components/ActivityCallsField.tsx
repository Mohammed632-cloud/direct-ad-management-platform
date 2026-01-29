import React from 'react'
import { Label } from '../../label'
import { Input } from '../../input'
import { Textarea } from '../../textarea'
import { Checkbox } from '../../checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../select'
import { Mic } from 'lucide-react'

interface ActivityCallsFieldProps {
  value: any
  onChange: (value: unknown) => void
}

export const ActivityCallsField: React.FC<ActivityCallsFieldProps> = ({ value, onChange }) => {
  const callData = value || {
    activityType: '',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    phoneNumber: '',
    disposition: '',
    assignedBy: '',
    assignedTo: '',
    notes: '',
    isPrivate: false
  }

  const updateField = (field: string, val: any) => {
    onChange({ ...callData, [field]: val })
  }

  // Determine if the call is in the future
  const isFutureCall = () => {
    const selectedDateTime = new Date(`${callData.date}T${callData.time}`)
    const now = new Date()
    return selectedDateTime > now
  }

  return (
    <div className="space-y-3 mt-2">
      {/* Activity Type */}
      <div className="space-y-1">
        <Label htmlFor="call-activity-type" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
          Activity Type
        </Label>
        <Select value={callData.ActivityType} onValueChange={(val) => updateField('activityType', val)}>
          <SelectTrigger id="call-activity-type" className="h-9">
            <SelectValue placeholder="Select activity type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="outbound-call">Outbound Call</SelectItem>
            <SelectItem value="inbound-call">Inbound Call</SelectItem>
            <SelectItem value="follow-up">Follow-up Call</SelectItem>
            <SelectItem value="discovery">Discovery Call</SelectItem>
            <SelectItem value="demo">Demo Call</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Date and Time */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label htmlFor="call-date" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Date
          </Label>
          <Input
            id="call-date"
            type="date"
            value={callData.date}
            onChange={(e) => updateField('date', e.target.value)}
            className="h-9"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="call-time" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Time
          </Label>
          <Input
            id="call-time"
            type="time"
            value={callData.time}
            onChange={(e) => updateField('time', e.target.value)}
            className="h-9"
          />
        </div>
      </div>

      {/* Phone Number */}
      <div className="space-y-1">
        <Label htmlFor="call-phone-number" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
          Phone Number*
        </Label>
        <Select value={callData.phoneNumber} onValueChange={(val) => updateField('phoneNumber', val)}>
          <SelectTrigger id="call-phone-number" className="h-9">
            <SelectValue placeholder="Select phone number" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="primary">Primary</SelectItem>
            <SelectItem value="mobile">Mobile</SelectItem>
            <SelectItem value="alt">Alt</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Call Disposition */}
      <div className="space-y-1">
        <Label htmlFor="call-disposition" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
          Call Disposition*
        </Label>
        <Select value={callData.disposition} onValueChange={(val) => updateField('disposition', val)}>
          <SelectTrigger id="call-disposition" className="h-9">
            <SelectValue placeholder="Select disposition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="connected">Connected</SelectItem>
            <SelectItem value="left-voicemail">Left Voicemail</SelectItem>
            <SelectItem value="no-answer">No Answer</SelectItem>
            <SelectItem value="busy">Busy</SelectItem>
            <SelectItem value="wrong-number">Wrong Number</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Assigned By and Assigned To */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label htmlFor="call-assigned-by" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Assigned By
          </Label>
          <Select value={callData.assignedBy} onValueChange={(val) => updateField('assignedBy', val)}>
            <SelectTrigger id="call-assigned-by" className="h-9">
              <SelectValue placeholder="Select user" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current-user">Current User</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="manager">Manager</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="call-assigned-to" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Assigned To
          </Label>
          <Select value={callData.assignedTo} onValueChange={(val) => updateField('assignedTo', val)}>
            <SelectTrigger id="call-assigned-to" className="h-9">
              <SelectValue placeholder="Select user" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current-user">Current User</SelectItem>
              <SelectItem value="sales-rep-1">Sales Rep 1</SelectItem>
              <SelectItem value="sales-rep-2">Sales Rep 2</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Call Notes */}
      <div className="space-y-1">
        <Label htmlFor="call-notes" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
          Call Notes
        </Label>
        <div className="relative">
          <Textarea
            id="call-notes"
            value={callData.Notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder="Add notes about the calls..."
            rows={2}
            className="text-sm"
          />
          <Mic className="absolute bottom-2 right-2 h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Private Checkbox */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="call-private"
          checked={callData.isPrivate}
          onCheckedChange={(checked) => updateField('isPrivate', checked as boolean)}
        />
        <Label
          htmlFor="call-private"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Private
        </Label>
      </div>

      {/* Info text about future/past call */}
      <div className="text-xs text-gray-500 italic">
        {isFutureCall() 
          ? '✓ Will schedule future calls for selected prospects' 
          : '✓ Will log completed calls for selected prospects'
        }
      </div>
    </div>
  )
}

