import Link from 'next/link'
import { Container } from '@/components/ui/Container'

export default function NotFound() {
  return (
    <section className="not-found">
      <Container>
        <p className="eyebrow">Erro 404</p>
        <h1>Essa rota saiu da pista.</h1>
        <p>A página procurada não existe ou ainda não foi publicada.</p>
        <Link className="button button--primary" href="/">
          Voltar ao início
        </Link>
      </Container>
    </section>
  )
}
