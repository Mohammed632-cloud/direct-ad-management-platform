import React from 'react'
import { Label } from '../../label'
import { Input } from '../../input'
import { Textarea } from '../../textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../select'

interface ActivityMeetingsFieldProps {
  value: any
  onChange: (value: unknown) => void
}

export const ActivityMeetingsField: React.FC<ActivityMeetingsFieldProps> = ({ value, onChange }) => {
  const meetingData = value || {
    subject: '',
    meetingType: '',
    date: new Date().toISOString().split('T')[0],
    startTime: '10:00',
    endTime: '11:00',
    location: '',
    participants: '',
    assignedBy: '',
    assignedTo: '',
    notes: ''
  }

  const updateField = (field: string, val: any) => {
    onChange({ ...meetingData, [field]: val })
  }

  return (
    <div className="space-y-3 mt-2">
      {/* Subject and Meeting Type */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label htmlFor="meeting-subject" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Subject*
          </Label>
          <Input
            id="meeting-subject"
            type="text"
            placeholder="Meeting subject"
            value={meetingData.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            className="h-9 text-sm"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="meeting-type" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Activity Type*
          </Label>
          <Select value={meetingData.meetingType} onValueChange={(val) => updateField('meetingType', val)}>
            <SelectTrigger id="meeting-type" className="h-9">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="discovery">Discovery Call</SelectItem>
              <SelectItem value="demo">Product Demo</SelectItem>
              <SelectItem value="follow-up">Follow-up</SelectItem>
              <SelectItem value="negotiation">Negotiation</SelectItem>
              <SelectItem value="closing">Closing Meeting</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Date and Time Range */}
      <div className="grid grid-cols-3 gap-2">
        <div className="space-y-1">
          <Label htmlFor="meeting-date" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Date
          </Label>
          <Input
            id="meeting-date"
            type="date"
            value={meetingData.date}
            onChange={(e) => updateField('date', e.target.value)}
            className="h-9"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="meeting-start-time" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Start Time
          </Label>
          <Input
            id="meeting-start-time"
            type="time"
            value={meetingData.startTime}
            onChange={(e) => updateField('startTime', e.target.value)}
            className="h-9"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="meeting-end-time" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            End Time
          </Label>
          <Input
            id="meeting-end-time"
            type="time"
            value={meetingData.endTime}
            onChange={(e) => updateField('endTime', e.target.value)}
            className="h-9"
          />
        </div>
      </div>

      {/* Location and Participants */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label htmlFor="meeting-location" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Location
          </Label>
          <Input
            id="meeting-location"
            type="text"
            placeholder="Meeting location or video link"
            value={meetingData.location}
            onChange={(e) => updateField('location', e.target.value)}
            className="h-9 text-sm"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="meeting-participants" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Participants
          </Label>
          <Input
            id="meeting-participants"
            type="text"
            placeholder="Additional participants"
            value={meetingData.participants}
            onChange={(e) => updateField('participants', e.target.value)}
            className="h-9 text-sm"
          />
        </div>
      </div>

      {/* Assigned By and Assigned To */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label htmlFor="meeting-assigned-by" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Assigned By
          </Label>
          <Select value={meetingData.assignedBy} onValueChange={(val) => updateField('assignedBy', val)}>
            <SelectTrigger id="meeting-assigned-by" className="h-9">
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
          <Label htmlFor="meeting-assigned-to" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
            Assigned To
          </Label>
          <Select value={meetingData.assignedTo} onValueChange={(val) => updateField('assignedTo', val)}>
            <SelectTrigger id="meeting-assigned-to" className="h-9">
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

      {/* Meeting Notes */}
      <div className="space-y-1">
        <Label htmlFor="meeting-notes" style={{ color: 'var(--label-color)', fontSize: 'var(--text-sm)' }}>
          Meeting Notes
        </Label>
        <Textarea
          id="meeting-notes"
          value={meetingData.Notes}
          onChange={(e) => updateField('notes', e.target.value)}
          placeholder="Add notes about the meetings..."
          rows={2}
          className="text-sm"
        />
      </div>

      {/* Info text */}
      <div className="text-xs text-gray-500 italic">
        ✓ Will schedule meetings for selected prospects
      </div>
    </div>
  )
}

