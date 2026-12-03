import { useEffect, useState } from 'react'

export interface WindowPosition {
  x: number
  y: number
}

export interface WindowSize {
  width: number
  height: number
}

export interface UseWindowStateOptions {
  initialOpen?: boolean
  initialPosition?: WindowPosition
  size: WindowSize
  margin?: number
  bottomInset?: number
}

export interface WindowState {
  isOpen: boolean
  isMinimized: boolean
  isMaximized: boolean
  position: WindowPosition
  open: () => void
  close: () => void
  minimize: () => void
  show: () => void
  toggleMaximize: () => void
  moveBy: (dx: number, dy: number) => void
  setPosition: (position: WindowPosition) => void
}

const DEFAULT_POSITION: WindowPosition = { x: 24, y: 40 }
const DEFAULT_MARGIN = 16
const DEFAULT_BOTTOM_INSET = 0

function clampAxis(
  value: number,
  size: number,
  viewport: number,
  margin: number,
  inset = 0,
): number {
  const max = Math.max(margin, viewport - inset - size - margin)
  return Math.min(Math.max(value, margin), max)
}

function clampToViewport(
  position: WindowPosition,
  size: WindowSize,
  margin: number,
  bottomInset = DEFAULT_BOTTOM_INSET,
): WindowPosition {
  if (typeof window === 'undefined') {
    return { x: position.x, y: position.y }
  }

  return {
    x: clampAxis(position.x, size.width, window.innerWidth, margin),
    y: clampAxis(position.y, size.height, window.innerHeight, margin, bottomInset),
  }
}

export function useWindowState(options: UseWindowStateOptions): WindowState {
  const {
    initialOpen = true,
    initialPosition = DEFAULT_POSITION,
    size,
    margin = DEFAULT_MARGIN,
    bottomInset = DEFAULT_BOTTOM_INSET,
  } = options
  const { width, height } = size

  const [isOpen, setIsOpen] = useState(initialOpen)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [position, setPositionState] = useState<WindowPosition>(() =>
    clampToViewport(initialPosition, { width, height }, margin, bottomInset),
  )

  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleResize = () => {
      setPositionState((current) => {
        const next = clampToViewport(current, { width, height }, margin, bottomInset)
        if (next.x === current.x && next.y === current.y) return current
        return next
      })
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [width, height, margin, bottomInset])

  const clamp = (next: WindowPosition): WindowPosition =>
    clampToViewport(next, { width, height }, margin, bottomInset)

  const open = () => {
    setIsOpen(true)
    setIsMinimized(false)
  }

  const close = () => {
    setIsOpen(false)
    setIsMinimized(false)
    setIsMaximized(false)
  }

  const minimize = () => {
    setIsMinimized(true)
  }

  const show = () => {
    setIsOpen(true)
    setIsMinimized(false)
  }

  const toggleMaximize = () => {
    setIsMaximized((current) => !current)
    setIsMinimized(false)
  }

  const moveBy = (dx: number, dy: number) => {
    setPositionState((current) => clamp({ x: current.x + dx, y: current.y + dy }))
  }

  const setPosition = (next: WindowPosition) => {
    setPositionState(clamp(next))
  }

  return {
    isOpen,
    isMinimized,
    isMaximized,
    position,
    open,
    close,
    minimize,
    show,
    toggleMaximize,
    moveBy,
    setPosition,
  }
}
