import type { Metadata } from 'next'
import { InternalPage } from '@/components/layout/InternalPage'

export const metadata: Metadata = {
  title: 'Política de privacidade',
  robots: { index: false, follow: false },
}

export default function PrivacyPage() {
  return (
    <InternalPage
      eyebrow="Documento legal"
      title="Política em elaboração."
      description="A versão final depende da definição dos dados coletados, finalidades, retenção e canal do titular."
    >
      <div className="empty-state">
        <h2>Nenhum dado é coletado pela versão atual.</h2>
        <p>
          Não há formulário, upload, analytics não essencial ou cookie de
          marketing ativo.
        </p>
      </div>
    </InternalPage>
  )
}
