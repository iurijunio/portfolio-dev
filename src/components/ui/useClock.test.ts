import { renderHook, act } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'
import { useClock } from './useClock'

const formatHour24 = { hour12: false } as const
const originalToLocaleTimeString = Date.prototype.toLocaleTimeString

beforeEach(() => {
  vi.useFakeTimers()
  vi.spyOn(Date.prototype, 'toLocaleTimeString').mockImplementation(function (this: Date) {
    return originalToLocaleTimeString.call(this, 'en-US', formatHour24)
  })
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

test('returns initial time string', () => {
  const { result } = renderHook(() => useClock())
  expect(typeof result.current).toBe('string')
  expect(result.current).toMatch(/^\d{2}:\d{2}:\d{2}$/)
})

test('updates time every second', () => {
  const { result } = renderHook(() => useClock())
  const initialTime = result.current

  act(() => {
    vi.advanceTimersByTime(1000)
  })

  expect(result.current).toMatch(/^\d{2}:\d{2}:\d{2}$/)
  expect(result.current).not.toBe(initialTime)
})

test('cleans up interval on unmount', () => {
  const { unmount } = renderHook(() => useClock())
  expect(vi.getTimerCount()).toBeGreaterThan(0)
  unmount()
  expect(vi.getTimerCount()).toBe(0)
})
