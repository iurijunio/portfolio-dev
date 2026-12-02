import React from 'react'

interface WindowControlsProps {
  onMinimize: () => void
  onExpand: () => void
  onClose: () => void
  isExpanded?: boolean
}

export const WindowControls: React.FC<WindowControlsProps> = ({
  onMinimize,
  onExpand,
  onClose,
  isExpanded,
}) => (
  <div className="flex gap-2">
    <button onClick={onMinimize} aria-label="Minimizar">
      _
    </button>
    <button onClick={onExpand} aria-label="Expandir" aria-pressed={isExpanded}>
      □
    </button>
    <button onClick={onClose} aria-label="Fechar">
      X
    </button>
  </div>
)
