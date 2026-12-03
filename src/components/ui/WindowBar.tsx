import React from 'react'
import styled from 'styled-components'
import { WindowControls } from './WindowControls'

interface WindowBarProps {
  title: string
  icon?: React.ReactNode
  onMinimize: () => void
  onExpand: () => void
  onClose: () => void
  isExpanded?: boolean
  canMaximize?: boolean
}

const Bar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.xs};
`

const Title = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
`

export const WindowBar: React.FC<WindowBarProps> = ({ title, icon, ...controlsProps }) => (
  <Bar>
    <Title>
      {icon}
      <span>{title}</span>
    </Title>
    <WindowControls {...controlsProps} />
  </Bar>
)
