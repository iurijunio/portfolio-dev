import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'
import { useWindowState } from './useWindowState'

const originalWidth = window.innerWidth
const originalHeight = window.innerHeight

function setViewport(width: number, height: number) {
  Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: width })
  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    writable: true,
    value: height,
  })
}

beforeEach(() => {
  setViewport(1024, 768)
})

afterEach(() => {
  setViewport(originalWidth, originalHeight)
})

test('starts open, not minimized, not maximized, at the initial position', () => {
  const { result } = renderHook(() =>
    useWindowState({
      size: { width: 480, height: 360 },
      initialPosition: { x: 100, y: 120 },
    }),
  )

  expect(result.current.isOpen).toBe(true)
  expect(result.current.isMinimized).toBe(false)
  expect(result.current.isMaximized).toBe(false)
  expect(result.current.position).toEqual({ x: 100, y: 120 })
})

test('moveBy moves the position and clamps a large move at the right and bottom edges', () => {
  const { result } = renderHook(() =>
    useWindowState({
      size: { width: 400, height: 300 },
      initialPosition: { x: 100, y: 100 },
    }),
  )

  act(() => {
    result.current.moveBy(50, 30)
  })
  expect(result.current.position).toEqual({ x: 150, y: 130 })

  act(() => {
    result.current.moveBy(10_000, 10_000)
  })
  expect(result.current.position).toEqual({ x: 608, y: 452 })
})

test('setPosition clamps a negative position to the margin', () => {
  const { result } = renderHook(() =>
    useWindowState({
      size: { width: 400, height: 300 },
      initialPosition: { x: 100, y: 100 },
    }),
  )

  act(() => {
    result.current.setPosition({ x: -50, y: -20 })
  })
  expect(result.current.position).toEqual({ x: 16, y: 16 })
})

test('minimize keeps the window open but hides it, show clears it, close clears minimized and maximized', () => {
  const { result } = renderHook(() => useWindowState({ size: { width: 400, height: 300 } }))

  act(() => {
    result.current.minimize()
  })
  expect(result.current.isMinimized).toBe(true)
  expect(result.current.isOpen).toBe(true)

  act(() => {
    result.current.show()
  })
  expect(result.current.isMinimized).toBe(false)
  expect(result.current.isOpen).toBe(true)

  act(() => {
    result.current.toggleMaximize()
  })
  expect(result.current.isMaximized).toBe(true)

  act(() => {
    result.current.close()
  })
  expect(result.current.isOpen).toBe(false)
  expect(result.current.isMinimized).toBe(false)
  expect(result.current.isMaximized).toBe(false)
})

test('toggleMaximize flips twice and clears minimized', () => {
  const { result } = renderHook(() => useWindowState({ size: { width: 400, height: 300 } }))

  act(() => {
    result.current.minimize()
  })
  expect(result.current.isMinimized).toBe(true)

  act(() => {
    result.current.toggleMaximize()
  })
  expect(result.current.isMaximized).toBe(true)
  expect(result.current.isMinimized).toBe(false)

  act(() => {
    result.current.toggleMaximize()
  })
  expect(result.current.isMaximized).toBe(false)
})

test('a resize event re-clamps a window that would overflow', () => {
  const { result } = renderHook(() =>
    useWindowState({
      size: { width: 400, height: 300 },
      initialPosition: { x: 500, y: 400 },
    }),
  )
  expect(result.current.position).toEqual({ x: 500, y: 400 })

  act(() => {
    setViewport(600, 500)
    window.dispatchEvent(new Event('resize'))
  })
  expect(result.current.position).toEqual({ x: 184, y: 184 })
})

test('moveBy keeps the window above the bottom inset', () => {
  const { result } = renderHook(() =>
    useWindowState({
      size: { width: 320, height: 352 },
      initialPosition: { x: 24, y: 40 },
      bottomInset: 80,
    }),
  )

  act(() => {
    result.current.moveBy(0, 10_000)
  })

  expect(result.current.position.y).toBe(320)
})
