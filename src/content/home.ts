import type { MediaAsset, Pilot, Service } from '@/types/content'

export const conceptMedia = {
  hero: {
    src: '/images/concept/concept-hero.webp',
    alt: 'Cupê azul em uma cabine de pintura escura e iluminada',
    width: 1922,
    height: 818,
    status: 'conceptual-placeholder',
  },
  transformation: {
    src: '/images/instagram/kyoto.funilaria_2024-11-26_DC2MnYmpY5S_3510048442617794130.jpg',
    alt: 'Comparação conceitual de um sedã preto antes e depois de reparo de carroceria',
    width: 1440,
    height: 1440,
    status: 'approved',
  },
  service: {
    src: '/images/instagram/kyoto.funilaria_2025-06-23_DLQo0R8R8-t_3661606011590397869_cover.jpg',
    alt: 'Mãos com luvas operando uma ferramenta de reparo em um painel automotivo',
    width: 1440,
    height: 1080,
    status: 'approved',
  },
  pilots: {
    src: '/images/concept/concept-pilots.webp',
    alt: 'Dois pilotos conceituais em cockpits de carros de drift',
    width: 1983,
    height: 793,
    status: 'conceptual-placeholder',
  },
  event: {
    src: '/images/instagram/kyoto.funilaria_2025-06-23_DLQo0R8R8-t_3661606011590397869_cover.jpg',
    alt: 'Dois carros conceituais de drift em uma pista fechada durante a noite',
    width: 1440,
    height: 1080,
    status: 'approved',
  },
} satisfies Record<string, MediaAsset>

export const realMedia = {
  heroVideo: '/images/hero.mp4',
  eventVideo: '/images/evento.mp4',
  transformationBefore: {
    src: '/images/antes.jpg',
    alt: 'Carroceria danificada antes do reparo na oficina Kyoto',
    width: 900,
    height: 1125,
    status: 'approved',
  },
  transformationAfter: {
    src: '/images/depois.jpg',
    alt: 'Veículo finalizado depois do reparo e acabamento',
    width: 1440,
    height: 1080,
    status: 'approved',
  },
  cta: {
    src: '/images/seucarropodeseroproximo.jpg',
    alt: 'Carro finalizado dentro da oficina Kyoto',
    width: 1440,
    height: 1080,
    status: 'approved',
  },
  pilots: {
    pinao: {
      src: '/images/PinãoJRpilotofotodocarro.jpg',
      alt: 'Pinão Jr. ao lado de um carro de drift',
      width: 717,
      height: 717,
      status: 'approved',
    },
    helio: {
      src: '/images/heliopiloto.jpg',
      alt: 'Hélio Furukawa em um carro de drift',
      width: 1440,
      height: 1080,
      status: 'approved',
    },
  },
} as const

const serviceMedia: Record<string, MediaAsset> = {
  funilaria: {
    src: '/images/funilaria.jpg',
    alt: 'Reparo de funilaria em veículo dentro da oficina',
    width: 1440,
    height: 1080,
    status: 'approved',
  },
  'pintura-automotiva': {
    src: '/images/pinturaautomotiva.jpg',
    alt: 'Processo de pintura automotiva em cabine',
    width: 1200,
    height: 1500,
    status: 'approved',
  },
  'martelinho-de-ouro': {
    src: '/images/martelinhodeouro.jpg',
    alt: 'Reparo localizado de martelinho de ouro',
    width: 540,
    height: 960,
    status: 'approved',
  },
  'polimento-tecnico': {
    src: '/images/Polimentotecnico.jpg',
    alt: 'Polimento técnico em veículo na oficina Kyoto',
    width: 1440,
    height: 1440,
    status: 'approved',
  },
}

export const services: Service[] = [
  {
    slug: 'funilaria',
    title: 'Funilaria',
    shortTitle: 'Funilaria',
    summary:
      'Recuperação de peças e alinhamento visual após avaliação do dano.',
    description: [
      'Cada reparo é definido conforme a condição do veículo e a viabilidade técnica.',
    ],
    capabilities: [
      'Reparos de colisão',
      'Recuperação e alinhamento de peças',
      'Preparação para acabamento',
    ],
    limitations: [
      'Escopo e prazo dependem de avaliação presencial ou por imagens.',
    ],
    hero: serviceMedia.funilaria,
    gallery: [],
    seo: {
      title: 'Funilaria em Cotia',
      description: 'Conheça a capacidade de funilaria da Kyoto em Cotia.',
    },
  },
  {
    slug: 'pintura-automotiva',
    title: 'Pintura automotiva',
    shortTitle: 'Pintura',
    summary:
      'Pintura parcial ou completa com preparação e acabamento adequados ao projeto.',
    description: [
      'Tonalidade, preparação e extensão do serviço são avaliadas em cada veículo.',
    ],
    capabilities: [
      'Pintura parcial',
      'Pintura completa',
      'Correção de tonalidade e acabamento',
    ],
    limitations: [
      'Resultado e método dependem da avaliação da superfície e da pintura existente.',
    ],
    hero: serviceMedia['pintura-automotiva'],
    gallery: [],
    seo: {
      title: 'Pintura automotiva em Cotia',
      description: 'Conheça a capacidade de pintura automotiva da Kyoto.',
    },
  },
  {
    slug: 'martelinho-de-ouro',
    title: 'Martelinho de ouro',
    shortTitle: 'Martelinho',
    summary:
      'Remoção de pequenos amassados sem pintura, quando tecnicamente possível.',
    description: [
      'A técnica indicada depende do acesso, profundidade e condição da pintura.',
    ],
    capabilities: [
      'Avaliação de pequenos amassados',
      'Correção localizada',
      'Preservação da pintura quando possível',
    ],
    limitations: ['Nem todo dano pode ser corrigido sem pintura.'],
    hero: serviceMedia['martelinho-de-ouro'],
    gallery: [],
    seo: {
      title: 'Martelinho de ouro em Cotia',
      description: 'Entenda quando o martelinho de ouro pode ser indicado.',
    },
  },
  {
    slug: 'polimento-tecnico',
    title: 'Polimento técnico',
    shortTitle: 'Polimento',
    summary:
      'Correção de marcas superficiais e recuperação de brilho após avaliação da pintura.',
    description: [
      'O nível de correção possível depende da espessura e do estado do verniz.',
    ],
    capabilities: [
      'Avaliação da pintura',
      'Correção de riscos superficiais',
      'Recuperação de brilho',
    ],
    limitations: [
      'Riscos profundos e falhas de pintura podem exigir outro serviço.',
    ],
    hero: serviceMedia['polimento-tecnico'],
    gallery: [],
    seo: {
      title: 'Polimento técnico em Cotia',
      description: 'Conheça a capacidade de polimento técnico da Kyoto.',
    },
  },
]

export const pilots: Array<
  Pick<Pilot, 'slug' | 'displayName' | 'role' | 'portrait' | 'approved'>
> = [
  {
    slug: 'pinao-jr',
    displayName: 'Pinão Jr.',
    role: 'Piloto Kyoto Drift',
    portrait: realMedia.pilots.pinao,
    approved: true,
  },
  {
    slug: 'helio-furukawa',
    displayName: 'Hélio Furukawa',
    role: 'Piloto Kyoto Drift',
    portrait: realMedia.pilots.helio,
    approved: true,
  },
]

export const homeCopy = {
  hero: {
    eyebrow: 'Funilaria, pintura & cultura automotiva',
    title: 'Da chapa à pista.',
    description:
      'Recuperação e acabamento automotivo feitos por uma equipe que vive carros dentro e fora da oficina.',
  },
  transformation: {
    title: 'Transformações que falam por si.',
    description:
      'O resultado precisa ser mostrado. O primeiro projeto real será publicado após aprovação e autorização de imagem.',
  },
  services: {
    title: 'Tudo o que seu carro precisa. Em um só lugar.',
    description:
      'Desça para conhecer cada possibilidade. A cena permanece na tela enquanto método, escopo e contato trocam um por um.',
  },
  pilots: {
    title: 'Quem vive a pista entrega outro nível na oficina.',
    description:
      'A experiência do drift inspira precisão, controle e atenção aos detalhes. As fotos abaixo são conceituais.',
  },
  event: {
    title: 'Próxima parada.',
    status: 'Agenda em atualização',
    name: 'Próxima data em breve',
    description:
      'Quando a próxima participação for confirmada, data, local, acesso e pilotos aparecerão aqui.',
  },
  conversion: {
    title: 'Seu carro pode ser o próximo.',
    description:
      'Conte o que aconteceu e prepare fotos do veículo para uma avaliação inicial quando o canal comercial for confirmado.',
  },
} as const
