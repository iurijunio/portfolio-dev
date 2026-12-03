import React, { useRef } from 'react'
import styled, { css, keyframes } from 'styled-components'

import { WindowBar } from './WindowBar'

interface WindowPosition {
  x: number
  y: number
}

interface WindowProps {
  title: string
  icon?: React.ReactNode
  children: React.ReactNode
  onMinimize: () => void
  onExpand: () => void
  onClose: () => void
  position?: WindowPosition
  isMaximized?: boolean
  isStacked?: boolean
  onMove?: (dx: number, dy: number) => void
  onActivate?: () => void
}

const DEFAULT_POSITION: WindowPosition = { x: 24, y: 40 }
const ARROW_STEP = 12
const SHIFT_STEP = 48
const DOCK_HEIGHT = '3.75rem'
const WINDOW_WIDTH = '20rem'
const WINDOW_HEIGHT = '22rem'
const STACKED_MAX_WIDTH = '26rem'

const openWindow = keyframes`
  from {
    opacity: 0;
    transform: scale(0.98);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
`

const Frame = styled.div<{
  $stacked: boolean
  $maximized: boolean
  $x: number
  $y: number
}>`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.panel};
  border-radius: ${({ theme }) => theme.radii.window};
  box-shadow: ${({ theme }) => theme.shadows.window};
  animation: ${openWindow} ${({ theme }) => theme.motion.ease};
  transition:
    transform ${({ theme }) => theme.motion.ease},
    box-shadow ${({ theme }) => theme.motion.ease};

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.window}, ${({ theme }) => theme.shadows.window};
    transform: translateY(-1px);
  }

  ${(props) => {
    if (props.$stacked) {
      return css`
        position: relative;
        width: 100%;
        max-width: ${STACKED_MAX_WIDTH};

        & + & {
          margin-top: -${props.theme.spacing.lg};
        }
      `
    }

    if (props.$maximized) {
      return css`
        position: fixed;
        inset: ${props.theme.spacing.md};
        bottom: calc(${DOCK_HEIGHT} + ${props.theme.spacing.md} + ${props.theme.spacing.md});
        z-index: 0;
      `
    }

    return css`
      position: fixed;
      top: ${props.$y}px;
      left: ${props.$x}px;
      width: ${WINDOW_WIDTH};
      height: ${WINDOW_HEIGHT};
      z-index: 0;
    `
  }}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`

const DragHandle = styled.div<{ $draggable: boolean }>`
  cursor: ${({ $draggable }) => ($draggable ? 'grab' : 'default')};
  touch-action: ${({ $draggable }) => ($draggable ? 'none' : 'auto')};
`

const Content = styled.div`
  flex: 1;
  overflow: auto;
  padding: ${({ theme }) => theme.spacing.md};
`

interface DragOrigin {
  pointerId: number
  x: number
  y: number
}

export function Window({
  title,
  icon,
  children,
  onMinimize,
  onExpand,
  onClose,
  position = DEFAULT_POSITION,
  isMaximized = false,
  isStacked = false,
  onMove,
  onActivate,
}: WindowProps) {
  const dragOrigin = useRef<DragOrigin | null>(null)
  const isDraggable = !isStacked && onMove !== undefined

  const handleDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggable) return

    dragOrigin.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    }

    const handle = event.currentTarget
    if (typeof handle.setPointerCapture === 'function') {
      handle.setPointerCapture(event.pointerId)
    }
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = dragOrigin.current
    if (!origin || origin.pointerId !== event.pointerId) return

    const dx = event.clientX - origin.x
    const dy = event.clientY - origin.y
    origin.x = event.clientX
    origin.y = event.clientY

    if (dx === 0 && dy === 0) return
    onMove?.(dx, dy)
  }

  const handleDragEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = dragOrigin.current
    if (!origin || origin.pointerId !== event.pointerId) return
    dragOrigin.current = null
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? SHIFT_STEP : ARROW_STEP

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        onMove?.(-step, 0)
        break
      case 'ArrowRight':
        event.preventDefault()
        onMove?.(step, 0)
        break
      case 'ArrowUp':
        event.preventDefault()
        onMove?.(0, -step)
        break
      case 'ArrowDown':
        event.preventDefault()
        onMove?.(0, step)
        break
      case 'Escape':
        onClose()
        break
    }
  }

  const handleActivate = () => {
    if (!isStacked) return
    onActivate?.()
  }

  return (
    <Frame
      role="group"
      aria-label={title}
      tabIndex={0}
      data-layout={isStacked ? 'stack' : 'desktop'}
      $stacked={isStacked}
      $maximized={isMaximized}
      $x={position.x}
      $y={position.y}
      onFocus={handleActivate}
      onPointerDown={handleActivate}
      onPointerMove={handlePointerMove}
      onPointerUp={handleDragEnd}
      onPointerCancel={handleDragEnd}
      onKeyDown={handleKeyDown}
    >
      <DragHandle onPointerDown={handleDragStart} $draggable={isDraggable}>
        <WindowBar
          title={title}
          icon={icon}
          onMinimize={onMinimize}
          onExpand={onExpand}
          onClose={onClose}
          isExpanded={isMaximized}
          canMaximize={!isStacked}
        />
      </DragHandle>
      <Content>{children}</Content>
    </Frame>
  )
}
