import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'

type InternalPageProps = {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}

export function InternalPage({
  eyebrow,
  title,
  description,
  children,
}: InternalPageProps) {
  return (
    <>
      <section className="internal-hero">
        <Container>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </Container>
      </section>
      <section className="internal-content">
        <Container>{children}</Container>
      </section>
    </>
  )
}
