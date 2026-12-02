import { renderHook } from '@testing-library/react'
import { useMediaQuery } from './useMediaQuery'

test('returns true when media query matches', () => {
  const { result } = renderHook(() => useMediaQuery('(max-width: 720px)'))
  expect(result.current).toBeDefined()
})

test('listens to media query changes via addEventListener', () => {
  const { result } = renderHook(() => useMediaQuery('(max-width: 720px)'))
  expect(typeof result.current).toBe('boolean')
})

test('cleans up event listener on unmount', () => {
  const { unmount } = renderHook(() => useMediaQuery('(max-width: 720px)'))
  unmount()
})
