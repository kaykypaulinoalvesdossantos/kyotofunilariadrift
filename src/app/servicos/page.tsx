import type { Metadata } from 'next'
import { InternalPage } from '@/components/layout/InternalPage'
import { services } from '@/content/home'

export const metadata: Metadata = {
  title: 'Serviços',
  description:
    'Funilaria, pintura automotiva, martelinho de ouro e polimento técnico em Cotia.',
}

export default function ServicesPage() {
  return (
    <InternalPage
      eyebrow="Capacidades independentes"
      title="Serviços para cada necessidade."
      description="A avaliação define o serviço adequado. As capacidades abaixo não representam etapas obrigatórias."
    >
      <div className="internal-grid">
        {services.map((service) => (
          <article className="internal-card" key={service.slug}>
            <p className="eyebrow">{service.shortTitle}</p>
            <h2>{service.title}</h2>
            <p>{service.summary}</p>
            <ul>
              {service.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
            <small>{service.limitations[0]}</small>
          </article>
        ))}
      </div>
    </InternalPage>
  )
}
