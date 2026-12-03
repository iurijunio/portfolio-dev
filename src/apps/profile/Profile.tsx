import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import { profile } from '../../data/profile'
import { Window } from '../../components/ui/Window'
import { useMediaQuery } from '../../components/ui/useMediaQuery'
import type { WindowPosition } from '../../components/ui/useWindowState'

const STACKED_QUERY = '(max-width: 720px)'

const Slot = styled.div<{ $hidden: boolean }>`
  display: ${({ $hidden }) => ($hidden ? 'none' : 'block')};
`

interface ProfileProps {
  isOpen: boolean
  isMinimized?: boolean
  isMaximized?: boolean
  position?: WindowPosition
  onClose: () => void
  onMinimize: () => void
  onToggleMaximize: () => void
  onMove?: (dx: number, dy: number) => void
}

export function Profile({
  isOpen,
  isMinimized = false,
  isMaximized = false,
  position,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
}: ProfileProps) {
  const slotRef = useRef<HTMLDivElement>(null)
  const wasVisible = useRef(isOpen && !isMinimized)
  const isStacked = useMediaQuery(STACKED_QUERY)

  useEffect(() => {
    const isVisible = isOpen && !isMinimized

    if (isVisible && !wasVisible.current) {
      slotRef.current?.querySelector<HTMLElement>('[role="group"]')?.focus()
    }

    wasVisible.current = isVisible
  }, [isOpen, isMinimized])

  if (!isOpen) {
    return null
  }

  return (
    <Slot ref={slotRef} $hidden={isMinimized}>
      <Window
        title="Perfil"
        onMinimize={onMinimize}
        onExpand={onToggleMaximize}
        onClose={onClose}
        isMaximized={isMaximized}
        isStacked={isStacked}
        position={position}
        onMove={onMove}
      >
        <p>{profile.name}</p>
      </Window>
    </Slot>
  )
}
