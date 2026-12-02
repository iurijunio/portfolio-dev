import { useState } from 'react'
import styled from 'styled-components'
import { profile } from '../../data/profile'
import { Window } from '../../components/ui/Window'

const Panel = styled.section`
  position: fixed;
  top: ${({ theme }) => theme.spacing.xxl};
  left: ${({ theme }) => theme.spacing.xl};
  width: 18rem;
  max-width: calc(100vw - ${({ theme }) => theme.spacing.xl});
  background: ${({ theme }) => theme.colors.panel};
  border-radius: ${({ theme }) => theme.radii.window};
  box-shadow: ${({ theme }) => theme.shadows.window};
  color: ${({ theme }) => theme.colors.text};
`

const noop = () => {}

interface ProfileProps {
  isOpen?: boolean
  onClose?: () => void
}

export function Profile({ isOpen, onClose }: ProfileProps) {
  const [isLocalOpen, setIsLocalOpen] = useState(true)
  const isControlled = isOpen !== undefined
  const open = isControlled ? isOpen : isLocalOpen

  if (!open) {
    return null
  }

  const handleClose = () => {
    if (!isControlled) {
      setIsLocalOpen(false)
    }
    onClose?.()
  }

  return (
    <Panel aria-label="Perfil">
      <Window title="Perfil" onMinimize={noop} onExpand={noop} onClose={handleClose}>
        <p>{profile.name}</p>
      </Window>
    </Panel>
  )
}
