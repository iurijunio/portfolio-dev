import styled from 'styled-components'

interface DockProps {
  onProfileOpen: () => void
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
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.xl};
  box-shadow: ${({ theme }) => theme.shadows.dock};
  pointer-events: auto;
`

const Icon = styled.button`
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

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`

export function Dock({ onProfileOpen }: DockProps) {
  return (
    <Bar aria-label="Aplicativos">
      <Tray>
        <Icon type="button" aria-label="Abrir perfil" onClick={onProfileOpen}>
          <span aria-hidden="true">P</span>
        </Icon>
        <Icon type="button" aria-label="Terminal" disabled>
          <span aria-hidden="true">&gt;_</span>
        </Icon>
        <Icon type="button" aria-label="Chat" disabled>
          <span aria-hidden="true">C</span>
        </Icon>
        <Icon type="button" aria-label="Lixeira" disabled>
          <span aria-hidden="true">L</span>
        </Icon>
      </Tray>
    </Bar>
  )
}
