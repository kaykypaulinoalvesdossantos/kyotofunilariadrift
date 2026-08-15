import type { Metadata } from 'next'
import { InternalPage } from '@/components/layout/InternalPage'

export const metadata: Metadata = {
  title: 'Termos de uso',
  robots: { index: false, follow: false },
}

export default function TermsPage() {
  return (
    <InternalPage
      eyebrow="Documento legal"
      title="Termos em elaboração."
      description="A versão final precisa de revisão e aprovação do responsável pela Kyoto."
    >
      <div className="empty-state">
        <h2>Conteúdo provisório.</h2>
        <p>
          Esta página existe para evitar um link quebrado, mas não substitui os
          termos legais aprovados.
        </p>
      </div>
    </InternalPage>
  )
}
