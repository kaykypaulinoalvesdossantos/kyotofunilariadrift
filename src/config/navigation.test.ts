import { describe, expect, it } from 'vitest'
import { navigation, serviceNavigation } from './navigation'

describe('central navigation', () => {
  it('keeps route paths and labels unique', () => {
    expect(new Set(navigation.map((item) => item.href)).size).toBe(
      navigation.length,
    )
    expect(new Set(navigation.map((item) => item.label)).size).toBe(
      navigation.length,
    )
  })

  it('presents the four services as independent capabilities', () => {
    expect(serviceNavigation).toEqual([
      'Funilaria',
      'Pintura automotiva',
      'Martelinho de ouro',
      'Polimento técnico',
    ])
  })
})
