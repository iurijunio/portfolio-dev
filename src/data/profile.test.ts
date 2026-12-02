import { describe, it, expect } from 'vitest'
import { profile } from './profile'

describe('profile data', () => {
  it('structure matches', () => {
    expect(profile.cvAvailable).toBe(false)
    expect(profile.chat.messages).toHaveLength(11)
    expect(profile.trash).toHaveLength(4)
    expect(profile.name).toBe('TODO(profile)')
  })
})
