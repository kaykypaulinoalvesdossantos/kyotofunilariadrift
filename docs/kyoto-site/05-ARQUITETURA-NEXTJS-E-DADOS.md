# Arquitetura Next.js e dados

## 1. Premissas técnicas

- Usar a versão estável atual do Next.js disponível no momento da implementação; não fixar versão antiga apenas por causa deste documento.
- App Router.
- TypeScript estrito.
- Server Components por padrão.
- Client Components isolados e pequenos.
- ESLint e Prettier configurados.
- `src/` directory e alias `@/*`.
- Não adicionar backend separado na primeira versão sem necessidade real.

## 2. Criação inicial sugerida

O Codex deve verificar versões estáveis antes de executar. Estrutura esperada:

```text
kyoto-site/
├─ public/
│  ├─ brand/
│  ├─ images/
│  │  ├─ home/
│  │  ├─ services/
│  │  ├─ projects/
│  │  ├─ pilots/
│  │  ├─ events/
│  │  └─ workshop/
│  ├─ video/
│  └─ icons/
├─ src/
│  ├─ app/
│  │  ├─ (marketing)/
│  │  │  ├─ page.tsx
│  │  │  ├─ transformacoes/
│  │  │  │  ├─ page.tsx
│  │  │  │  └─ [slug]/page.tsx
│  │  │  ├─ servicos/
│  │  │  │  ├─ page.tsx
│  │  │  │  └─ [slug]/page.tsx
│  │  │  ├─ equipe/page.tsx
│  │  │  ├─ pilotos/[slug]/page.tsx
│  │  │  ├─ eventos/
│  │  │  │  ├─ page.tsx
│  │  │  │  └─ [slug]/page.tsx
│  │  │  ├─ a-kyoto/page.tsx
│  │  │  └─ contato/page.tsx
│  │  ├─ api/contact/route.ts
│  │  ├─ politica-de-privacidade/page.tsx
│  │  ├─ termos-de-uso/page.tsx
│  │  ├─ layout.tsx
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ opengraph-image.tsx
│  ├─ components/
│  │  ├─ layout/
│  │  ├─ ui/
│  │  ├─ home/
│  │  ├─ services/
│  │  ├─ projects/
│  │  ├─ pilots/
│  │  ├─ events/
│  │  └─ contact/
│  ├─ content/
│  │  ├─ services.ts
│  │  ├─ projects.ts
│  │  ├─ pilots.ts
│  │  ├─ events.ts
│  │  └─ pages.ts
│  ├─ config/
│  │  ├─ site.ts
│  │  ├─ navigation.ts
│  │  └─ motion.ts
│  ├─ lib/
│  │  ├─ analytics.ts
│  │  ├─ seo.ts
│  │  ├─ whatsapp.ts
│  │  ├─ validation.ts
│  │  └─ utils.ts
│  ├─ styles/globals.css
│  └─ types/content.ts
├─ docs/kyoto-site/
├─ .env.example
├─ next.config.ts
├─ package.json
└─ README.md
```

## 3. Estratégia de conteúdo

### Fase 1

Conteúdo tipado localmente. É simples, rápido e evita CMS antes de existir rotina editorial.

### Fase 2

Se a equipe precisar atualizar eventos/projetos sem desenvolvedor, integrar um CMS headless. O código deve usar uma camada de repositório (`getEvents`, `getProjects`) para facilitar substituição da origem.

Não usar scraping do Instagram como fonte principal. A API, disponibilidade e direitos podem mudar; além disso, o site deve ter conteúdo próprio.

## 4. Tipos de domínio

```ts
export type MediaAsset = {
  src: string
  alt: string
  width: number
  height: number
  blurDataURL?: string
  credit?: string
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

export type SeoFields = {
  title: string
  description: string
  image?: string
  noIndex?: boolean
}
```

## 5. Validação de evento no código

Criar uma função pura que determina o CTA:

```ts
type EventAction =
  | { kind: 'ticket'; label: 'COMPRAR INGRESSO'; href: string }
  | { kind: 'external'; label: 'ACESSAR EVENTO'; href: string }
  | { kind: 'instagram'; label: 'ACOMPANHAR NO INSTAGRAM'; href: string }

export function getEventAction(event: Event, instagramUrl: string): EventAction {
  if (
    event.approved &&
    event.type === 'kyoto-owned' &&
    event.access.kind === 'ticketed' &&
    event.access.ticketUrl
  ) {
    return { kind: 'ticket', label: 'COMPRAR INGRESSO', href: event.access.ticketUrl }
  }

  if (event.approved && event.type === 'third-party' && event.officialUrl) {
    return { kind: 'external', label: 'ACESSAR EVENTO', href: event.officialUrl }
  }

  return { kind: 'instagram', label: 'ACOMPANHAR NO INSTAGRAM', href: instagramUrl }
}
```

O cupom só é renderizado se `coupon.confirmed === true`, `code`, `benefit` e `terms` estiverem preenchidos e a validade não tiver expirado.

## 6. Configuração única do site

```ts
export const siteConfig = {
  name: 'Kyoto Funilaria & Pintura',
  shortName: 'Kyoto',
  tagline: 'Da chapa à pista.',
  locale: 'pt-BR',
  timezone: 'America/Sao_Paulo',
  phoneDisplay: '(11) 99968-6677',
  phoneE164: '5511999686677',
  instagramHandle: '@kyoto.funilaria',
  instagramUrl: 'https://www.instagram.com/kyoto.funilaria/',
  address: {
    street: 'Av. Professor Manoel José Pedroso, 853',
    district: 'Parque Bahia',
    city: 'Cotia',
    region: 'SP',
    postalCode: '06717-100',
    country: 'BR',
  },
  hours: [{ days: 'Seg–Sex', opens: '08:00', closes: '18:00' }],
} as const
```

Marcar os campos como pendentes de confirmação em comentário ou em um arquivo de status; não espalhar `TODO` silencioso.

## 7. WhatsApp

Criar helper que encode a mensagem e permita origem:

```ts
buildWhatsAppUrl({ source: 'home-hero', service: 'funilaria' })
```

Mensagem deve ser útil e curta. Eventos de analytics:

- `whatsapp_click`.
- propriedades: `source`, `service`, `projectSlug`, `eventSlug`, quando existirem.

Abrir em nova guia e indicar destino externo para leitores de tela quando apropriado.

## 8. Formulário de contato

É opcional no MVP. Se for implementado:

- Zod para validação compartilhada.
- Campos mínimos.
- Honeypot e rate limit.
- Não permitir upload até existir storage, antivírus, limites, termos e exclusão.
- Mensagem de consentimento e link para política.
- Estado pending/success/error.
- E-mail ou integração definida por variável de ambiente; nunca colocar segredo no cliente.
- Alternativa via WhatsApp sempre visível.

## 9. Imagens e vídeos

- Usar `next/image` com `sizes` realista.
- Definir dimensões e aspect ratio para evitar CLS.
- Hero poster pode usar `priority`/preload conforme medição.
- Galerias restantes lazy-load.
- AVIF/WebP onde adequado; manter original de produção fora do bundle se necessário.
- Vídeos em MP4/H.264 ou WebM compatível, com poster e legendas VTT.
- Não servir arquivo 4K enorme no mobile.

## 10. Dependências — mínimo viável

- `motion`.
- `lucide-react`.
- `clsx` + `tailwind-merge`.
- `zod` se houver formulário/validação de conteúdo.
- Radix Dialog/Accordion apenas se necessário.
- Testes: Vitest + Testing Library para unidade/componentes; Playwright para fluxos críticos.

Evitar pacote para algo trivial que pode ser resolvido com plataforma web.

## 11. Segurança e privacidade

- Nenhuma chave secreta com prefixo público.
- Headers de segurança adequados.
- Links externos com `rel="noopener noreferrer"` quando abrirem nova guia.
- Sanitizar conteúdo vindo de CMS.
- Limitar e validar formulários.
- Consentimento para analytics/cookies não essenciais.
- Não guardar fotos/dados de veículo sem finalidade, prazo e política definidos.

