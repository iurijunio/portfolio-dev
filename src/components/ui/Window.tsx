import React from 'react'
import styled from 'styled-components'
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

const Frame = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.line};
  padding: ${({ theme }) => theme.spacing.md};
`

const Content = styled.div`
  padding: ${({ theme }) => theme.spacing.md};
`

export const Window: React.FC<WindowProps> = ({ title, icon, children, ...barProps }) => (
  <Frame>
    <WindowBar title={title} icon={icon} {...barProps} />
    <Content>{children}</Content>
  </Frame>
)
