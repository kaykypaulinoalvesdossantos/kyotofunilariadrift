import type { Metadata } from 'next'
import { CalendarDays } from 'lucide-react'
import { InternalPage } from '@/components/layout/InternalPage'

export const metadata: Metadata = {
  title: 'Agenda e eventos',
  description: 'Agenda de eventos e participações da Kyoto.',
}

export default function EventsPage() {
  return (
    <InternalPage
      eyebrow="Próxima parada"
      title="Agenda em atualização."
      description="Nenhuma data, local, ingresso ou cupom foi confirmado para publicação."
    >
      <div className="empty-state">
        <CalendarDays aria-hidden="true" />
        <span>Próxima data em breve</span>
        <h2>Volte para acompanhar as próximas participações.</h2>
        <p>
          Ingressos aparecerão somente em evento próprio com URL oficial. Cupons
          exigem benefício, validade e termos confirmados.
        </p>
      </div>
    </InternalPage>
  )
}
