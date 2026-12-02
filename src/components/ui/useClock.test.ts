import { renderHook, act } from '@testing-library/react'
import { useClock } from './useClock'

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

  expect(result.current).not.toBe(initialTime)
})

test('cleans up interval on unmount', () => {
  const { unmount } = renderHook(() => useClock())
  unmount()
})
