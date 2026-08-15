import { describe, expect, it } from 'vitest'
import type { Event } from '@/types/content'
import { getEventAction, isCouponRenderable } from './events'

const baseEvent = {
  slug: 'event-test',
  title: 'Evento teste',
  type: 'kyoto-owned',
  status: 'tba',
  timezone: 'America/Sao_Paulo',
  summary: '',
  cover: { src: '/test.jpg', alt: '', width: 1, height: 1 },
  pilotSlugs: [],
  access: { kind: 'tba' },
  approved: false,
  seo: { title: '', description: '' },
} satisfies Event

describe('event safeguards', () => {
  it('does not expose a ticket for an unapproved event', () => {
    expect(
      getEventAction(baseEvent, 'https://instagram.com/example').kind,
    ).toBe('instagram')
  })

  it('requires a complete, confirmed and valid coupon', () => {
    expect(
      isCouponRenderable(
        {
          ...baseEvent,
          coupon: {
            code: 'KYOTO',
            benefit: 'Benefício',
            terms: 'Termos',
            confirmed: true,
            expiresAt: '2025-01-01',
          },
        },
        new Date('2026-01-01'),
      ),
    ).toBe(false)
  })
})
