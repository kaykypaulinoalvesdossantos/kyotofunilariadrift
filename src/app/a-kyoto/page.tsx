import type { Metadata } from 'next'
import { InternalPage } from '@/components/layout/InternalPage'

export const metadata: Metadata = {
  title: 'A Kyoto',
  description: 'Precisão de oficina, atitude de pista.',
}

export default function AboutPage() {
  return (
    <InternalPage
      eyebrow="A Kyoto"
      title="Precisão de oficina. Atitude de pista."
      description="A Kyoto conecta recuperação automotiva e participação real na cultura do drift."
    >
      <div className="prose-grid">
        <article>
          <h2>Oficina</h2>
          <p>
            A navegação comercial atende quem precisa recuperar a estética do
            veículo, corrigir pintura ou buscar acabamento técnico.
          </p>
        </article>
        <article>
          <h2>Pista</h2>
          <p>
            Equipe, pilotos e eventos diferenciam a marca e mostram sua ligação
            com a cultura automotiva.
          </p>
        </article>
        <article>
          <h2>Transparência</h2>
          <p>
            Orçamento, método e prazo dependem de avaliação. O site não publica
            promessas absolutas nem resultados sem comprovação.
          </p>
        </article>
      </div>
    </InternalPage>
  )
}
