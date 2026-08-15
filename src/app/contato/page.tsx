import type { Metadata } from 'next'
import { MapPin, MessageSquareText } from 'lucide-react'
import { InternalPage } from '@/components/layout/InternalPage'

export const metadata: Metadata = {
  title: 'Contato e localização',
  description: 'Status dos canais de contato e localização da Kyoto em Cotia.',
}

export default function ContactPage() {
  return (
    <InternalPage
      eyebrow="Contato"
      title="Avaliação começa com informação clara."
      description="A oficina está em Cotia. Os canais comerciais e o endereço completo ainda precisam de confirmação final antes da publicação."
    >
      <div className="internal-grid internal-grid--two">
        <article className="internal-card">
          <MapPin aria-hidden="true" />
          <h2>Localização</h2>
          <p>Cotia — São Paulo</p>
          <small>
            Endereço, coordenadas e links de rota aguardando confirmação.
          </small>
        </article>
        <article className="internal-card">
          <MessageSquareText aria-hidden="true" />
          <h2>Atendimento</h2>
          <p>Canal comercial em confirmação.</p>
          <small>
            Não há formulário ou upload ativo até a definição de privacidade,
            retenção e segurança.
          </small>
        </article>
      </div>
    </InternalPage>
  )
}
