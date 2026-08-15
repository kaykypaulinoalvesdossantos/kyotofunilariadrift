import type { Event } from '@/types/content'

export type EventAction =
  | { kind: 'ticket'; label: 'COMPRAR INGRESSO'; href: string }
  | { kind: 'external'; label: 'ACESSAR EVENTO'; href: string }
  | { kind: 'instagram'; label: 'ACOMPANHAR NO INSTAGRAM'; href: string }

export function getEventAction(
  event: Event,
  instagramUrl: string,
): EventAction {
  if (
    event.approved &&
    event.type === 'kyoto-owned' &&
    event.access.kind === 'ticketed' &&
    event.access.ticketUrl
  ) {
    return {
      kind: 'ticket',
      label: 'COMPRAR INGRESSO',
      href: event.access.ticketUrl,
    }
  }
  if (event.approved && event.type === 'third-party' && event.officialUrl) {
    return {
      kind: 'external',
      label: 'ACESSAR EVENTO',
      href: event.officialUrl,
    }
  }
  return {
    kind: 'instagram',
    label: 'ACOMPANHAR NO INSTAGRAM',
    href: instagramUrl,
  }
}

export function isCouponRenderable(event: Event, now = new Date()) {
  const coupon = event.coupon
  if (
    !coupon?.confirmed ||
    !coupon.code.trim() ||
    !coupon.benefit.trim() ||
    !coupon.terms.trim()
  )
    return false
  return !coupon.expiresAt || new Date(coupon.expiresAt) >= now
}
