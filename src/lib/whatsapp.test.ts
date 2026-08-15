import { describe, expect, it } from 'vitest'
import { buildWhatsAppUrl } from './whatsapp'

describe('buildWhatsAppUrl', () => {
  it('encodes a short contextual message without personal data', () => {
    const url = buildWhatsAppUrl('5511999999999', {
      source: 'home-hero',
      service: 'funilaria',
    })
    expect(url).toContain('https://wa.me/5511999999999?text=')
    expect(decodeURIComponent(url)).toContain('avaliação sobre funilaria')
  })

  it('rejects invalid phone numbers', () => {
    expect(() => buildWhatsAppUrl('invalid', { source: 'test' })).toThrow()
  })
})
