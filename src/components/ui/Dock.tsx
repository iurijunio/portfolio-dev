import type { Ref } from 'react'
import styled from 'styled-components'

import { Icon } from './Icon'

interface DockProps {
  onProfileOpen: () => void
  isProfileOpen?: boolean
  isProfileMinimized?: boolean
  onProfileToggle?: () => void
  profileButtonRef?: Ref<HTMLButtonElement>
}

const Bar = styled.nav`
  position: fixed;
  bottom: ${({ theme }) => theme.spacing.md};
  left: 0;
  right: 0;
  max-width: 100vw;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  pointer-events: none;
`

const Tray = styled.div`
  max-width: 100%;
  box-sizing: border-box;
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.glass};
  border-radius: ${({ theme }) => theme.radii.xl};
  box-shadow: ${({ theme }) => theme.shadows.dock};
  pointer-events: auto;
`

const DockButton = styled.button`
  position: relative;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.circle};
  background: ${({ theme }) => theme.colors.chrome};
  color: ${({ theme }) => theme.colors.text};
  box-shadow: ${({ theme }) => theme.shadows.icon};
  cursor: pointer;
  transition:
    transform ${({ theme }) => theme.motion.ease},
    box-shadow ${({ theme }) => theme.motion.ease};

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadows.icon}, ${({ theme }) => theme.shadows.badge};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const Indicator = styled.span<{ $minimized: boolean }>`
  position: absolute;
  bottom: 2px;
  left: 50%;
  width: ${({ theme }) => theme.spacing.xxs};
  height: ${({ theme }) => theme.spacing.xxs};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $minimized }) => ($minimized ? theme.colors.muted : theme.colors.mint)};
  transform: translateX(-50%);
`

export function Dock({
  onProfileOpen,
  isProfileOpen = false,
  isProfileMinimized = false,
  onProfileToggle,
  profileButtonRef,
}: DockProps) {
  const handleProfileClick = onProfileToggle ?? onProfileOpen

  return (
    <Bar aria-label="Aplicativos">
      <Tray>
        <DockButton
          ref={profileButtonRef}
          type="button"
          aria-label="Perfil"
          aria-pressed={isProfileOpen && !isProfileMinimized}
          onClick={handleProfileClick}
        >
          <Icon name="user" />
          {isProfileOpen && <Indicator aria-hidden="true" $minimized={isProfileMinimized} />}
        </DockButton>
        <DockButton type="button" aria-label="Terminal" disabled>
          <Icon name="terminal" />
        </DockButton>
        <DockButton type="button" aria-label="Chat" disabled>
          <Icon name="chat" />
        </DockButton>
        <DockButton type="button" aria-label="Lixeira" disabled>
          <Icon name="trash" />
        </DockButton>
      </Tray>
    </Bar>
  )
}
