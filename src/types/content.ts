export type MediaAsset = {
  src: string
  alt: string
  width: number
  height: number
  blurDataURL?: string
  credit?: string
  status?: 'approved' | 'conceptual-placeholder'
}

export type SeoFields = {
  title: string
  description: string
  image?: string
  noIndex?: boolean
}

export type Service = {
  slug: string
  title: string
  shortTitle: string
  summary: string
  description: string[]
  capabilities: string[]
  limitations: string[]
  hero: MediaAsset
  gallery: MediaAsset[]
  seo: SeoFields
}

export type Project = {
  slug: string
  title: string
  vehicle?: string
  summary: string
  cover: MediaAsset
  before: MediaAsset
  after: MediaAsset
  services: Service['slug'][]
  challenge?: string
  solution?: string
  result?: string
  gallery: MediaAsset[]
  videoUrl?: string
  publishedAt?: string
  featured: boolean
  consentConfirmed: boolean
  seo: SeoFields
}

export type PilotCar = {
  name: string
  description?: string
  image?: MediaAsset
}

export type Sponsor = {
  name: string
  url?: string
  logo?: MediaAsset
}

export type Pilot = {
  slug: 'pinao-jr' | 'helio-furukawa' | string
  displayName: string
  role: string
  bioShort?: string
  bio?: string[]
  instagramUrl?: string
  portrait: MediaAsset
  actionImage?: MediaAsset
  cars?: PilotCar[]
  sponsors?: Sponsor[]
  approved: boolean
  seo: SeoFields
}

export type EventType = 'kyoto-owned' | 'third-party'
export type EventStatus = 'draft' | 'upcoming' | 'ongoing' | 'past' | 'tba'

export type Event = {
  slug: string
  title: string
  type: EventType
  status: EventStatus
  startAt?: string
  endAt?: string
  timezone: 'America/Sao_Paulo'
  venueName?: string
  address?: string
  mapUrl?: string
  organizer?: string
  officialUrl?: string
  summary: string
  cover: MediaAsset
  pilotSlugs: string[]
  access: {
    kind: 'free' | 'ticketed' | 'external' | 'tba'
    ticketUrl?: string
    priceLabel?: string
  }
  coupon?: {
    code: string
    benefit: string
    expiresAt?: string
    terms: string
    confirmed: boolean
  }
  approved: boolean
  seo: SeoFields
}
