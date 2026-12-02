import React from 'react'
import { WindowBar } from './WindowBar'
import { useMediaQuery } from './useMediaQuery'

interface SheetProps {
  title: string
  icon?: React.ReactNode
  children: React.ReactNode
  onMinimize: () => void
  onExpand: () => void
  onClose: () => void
  isExpanded?: boolean
}

export const Sheet: React.FC<SheetProps> = ({ title, icon, children, ...barProps }) => {
  const isStacked = useMediaQuery('(max-width: 720px)')

  if (isStacked) {
    return (
      <div data-layout="stack" className="border border-solid p-4">
        <WindowBar title={title} icon={icon} {...barProps} />
        <div className="p-4">{children}</div>
      </div>
    )
  }

  return (
    <div className="border border-solid p-4">
      <WindowBar title={title} icon={icon} {...barProps} />
      <div className="p-4">{children}</div>
    </div>
  )
}
