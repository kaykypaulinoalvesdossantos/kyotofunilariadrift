import type { Metadata } from 'next'
import { InternalPage } from '@/components/layout/InternalPage'

export const metadata: Metadata = {
  title: 'Transformações',
  description: 'Portfólio de transformações automotivas da Kyoto.',
}

export default function TransformationsPage() {
  return (
    <InternalPage
      eyebrow="Antes e depois"
      title="Transformações que falam por si."
      description="Projetos serão publicados com problema, solução e resultado somente após aprovação e autorização de imagem."
    >
      <div className="empty-state">
        <span>Portfólio em preparação</span>
        <h2>Nenhum projeto real foi publicado ainda.</h2>
        <p>
          O conteúdo conceitual da home demonstra a experiência, mas não
          representa um serviço executado pela Kyoto.
        </p>
      </div>
    </InternalPage>
  )
}
