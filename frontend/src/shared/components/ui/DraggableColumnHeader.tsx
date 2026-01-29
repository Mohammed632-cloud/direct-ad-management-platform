/**
 * Draggable Column Header Component
 * Provides drag-and-drop functionality for table column reordering
 * 
 * Features:
 * - Visual drag indicators
 * - Drag-over highlighting
 * - Support for non-draggable columns
 * - Accessibility support
 */

import React, { useRef, useState } from 'react'
import { TableHead } from '@/features/call-center/components/ui/shared/table'

interface DraggableColumnHeaderProps {
  column: { key: string; label?: string }
  index: number
  onReorder: (dragIndex: number, hoverIndex: number) => void
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

/**
 * Draggable Column Header Component
 * Allows columns to be reordered via drag and drop
 */
export const DraggableColumnHeader: React.FC<DraggableColumnHeaderProps> = ({ 
  column, 
  index, 
  onReorder, 
  children, 
  className, 
  style 
}) => {
  const ref = useRef<HTMLTableCellElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [draggedOver, setDraggedOver] = useState(false)

  const isDraggable = !column.key.includes('call') && !column.key.includes('checkbox')

  const handleDragStart = (e: React.DragEvent) => {
    if (!isDraggable) return
    setIsDragging(true)
    e.dataTransfer.setData('text/plain', index.toString())
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    if (!isDraggable) return
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDraggedOver(true)
  }

  const handleDragLeave = () => {
    setDraggedOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    if (!isDraggable) return
    e.preventDefault()
    setDraggedOver(false)
    const dragIndex = parseInt(e.dataTransfer.getData('text/plain'))
    if (dragIndex !== index) {
      onReorder(dragIndex, index)
    }
  }

  return (
    <TableHead
      ref={ref}
      draggable={isDraggable}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`${className} ${isDragging ? 'opacity-50' : ''} ${draggedOver ? 'bg-ocean-50' : ''} ${
        isDraggable ? 'cursor-move' : ''
      }`}
      style={style}
    >
      {children}
    </TableHead>
  )
}

export default DraggableColumnHeader

