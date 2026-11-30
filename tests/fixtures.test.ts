import { describe, expect, it } from 'vitest'
import { fixtures, TODAY } from './fixtures'

describe('fixtures', () => {
  it('are well-formed, unique and local-day dated', () => {
    expect(new Set(fixtures.map((f) => f.id)).size).toBe(fixtures.length)
    for (const f of fixtures) {
      expect(f.day).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect([1, 2, 3, 4, 5]).toContain(f.mood)
    }
    expect(fixtures.some((f) => f.day === TODAY && f.blocked)).toBe(true)
  })
})
