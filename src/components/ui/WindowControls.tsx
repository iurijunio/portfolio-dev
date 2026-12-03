import React from 'react'
import styled from 'styled-components'

import { Icon } from './Icon'

interface WindowControlsProps {
  onMinimize: () => void
  onExpand: () => void
  onClose: () => void
  isExpanded?: boolean
  canMaximize?: boolean
}

const Controls = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs};
`

const Control = styled.button`
  display: grid;
  place-items: center;
  width: ${({ theme }) => theme.spacing.md};
  height: ${({ theme }) => theme.spacing.md};
  padding: 0;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.circle};
  background: none;
  color: ${({ theme }) => theme.colors.muted};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`

export const WindowControls: React.FC<WindowControlsProps> = ({
  onMinimize,
  onExpand,
  onClose,
  isExpanded,
  canMaximize = true,
}) => (
  <Controls>
    <Control type="button" onClick={onMinimize} aria-label="Minimizar">
      <Icon name="minimize" size={14} />
    </Control>
    {canMaximize && (
      <Control
        type="button"
        onClick={onExpand}
        aria-label={isExpanded ? 'Restaurar' : 'Expandir'}
        aria-pressed={isExpanded}
      >
        <Icon name={isExpanded ? 'restore' : 'maximize'} size={14} />
      </Control>
    )}
    <Control type="button" onClick={onClose} aria-label="Fechar">
      <Icon name="close" size={14} />
    </Control>
  </Controls>
)
