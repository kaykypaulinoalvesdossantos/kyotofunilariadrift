import { describe, expect, it } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('joins only truthy class names in order', () => {
    expect(cn('button', false, undefined, 'button--primary', null)).toBe(
      'button button--primary',
    )
  })
})
