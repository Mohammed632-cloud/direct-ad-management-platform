import React from 'react'
import { FileText } from 'lucide-react'
import { PageContextHeader } from './PageContextHeader'
import { useContextHeader } from '@/shared/hooks/useContextHeader'

interface SideContextHeaderProps {
  pageName: string
  filePath: string
  description?: string
  className?: string
  positionClassName?: string
  persistDismissal?: boolean
}

export const SideContextHeader: React.FC<SideContextHeaderProps> = ({
  pageName,
  filePath,
  description,
  className = '',
  positionClassName = 'fixed left-4 top-32 z-10 max-w-xs',
  persistDismissal = true
}) => {
  const storageKey = filePath.replace(/[^a-zA-Z0-9]/g, '-')
  const { isVisible, dismiss, show } = useContextHeader({
    key: storageKey,
    defaultVisible: true,
    persistDismissal
  })

  if (!isVisible) {
    return (
      <button
        onClick={show}
        className={`${positionClassName} p-2 bg-blue-600 text-white rounded-md shadow-lg hover:bg-blue-700 transition-colors ${className}`}
        title="Show page context for Kiro"
      >
        <FileText className="h-4 w-4" />
      </button>
    )
  }

  return (
    <div className={`${positionClassName} ${className}`}>
      <PageContextHeader
        pageName={pageName}
        filePath={filePath}
        description={description}
        variant="compact"
        dismissible={true}
        minimizable={true}
        onDismiss={dismiss}
        className="shadow-lg"
      />
    </div>
  )
}

export default SideContextHeader


