import React from 'react'
import { WindowControls } from './WindowControls'

interface WindowBarProps {
  title: string
  icon?: React.ReactNode
  onMinimize: () => void
  onExpand: () => void
  onClose: () => void
  isExpanded?: boolean
}

export const WindowBar: React.FC<WindowBarProps> = ({ title, icon, ...controlsProps }) => (
  <div className="flex justify-between items-center p-2">
    <div className="flex items-center gap-2">
      {icon}
      <span>{title}</span>
    </div>
    <WindowControls {...controlsProps} />
  </div>
)
