import type { Metadata } from 'next'
import { InternalPage } from '@/components/layout/InternalPage'
import { pilots } from '@/content/home'

export const metadata: Metadata = {
  title: 'Equipe e pilotos',
  description: 'Conheça a equipe Kyoto Drift e os pilotos principais.',
}

export default function TeamPage() {
  return (
    <InternalPage
      eyebrow="Oficina · Equipe · Pista"
      title="Quem está por trás da Kyoto."
      description="Pinão Jr. e Hélio Furukawa são os dois pilotos principais citados no kit. Bios, fotos e históricos aguardam aprovação."
    >
      <div className="internal-grid internal-grid--two">
        {pilots.map((pilot) => (
          <article className="internal-card" key={pilot.slug}>
            <p className="eyebrow">{pilot.role}</p>
            <h2>{pilot.displayName}</h2>
            <p>
              Perfil, arroba, bio, carro, calendário e patrocinadores aguardam
              conteúdo confirmado.
            </p>
          </article>
        ))}
      </div>
    </InternalPage>
  )
}
