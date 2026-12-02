import React from 'react'
import { WindowBar } from './WindowBar'

interface WindowProps {
  title: string
  icon?: React.ReactNode
  children: React.ReactNode
  onMinimize: () => void
  onExpand: () => void
  onClose: () => void
  isExpanded?: boolean
}

export const Window: React.FC<WindowProps> = ({ title, icon, children, ...barProps }) => (
  <div className="border border-solid p-4">
    <WindowBar title={title} icon={icon} {...barProps} />
    <div className="p-4">{children}</div>
  </div>
)
