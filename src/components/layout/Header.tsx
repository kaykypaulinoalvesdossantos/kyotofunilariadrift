import Link from 'next/link'
import { navigation } from '@/config/navigation'
import { Button } from '@/components/ui/Button'
import { MobileNav } from './MobileNav'

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          className="brand"
          href="/"
          aria-label="Kyoto Funilaria e Pintura — início"
        >
          <span className="brand__mark" aria-hidden="true">
            K
          </span>
          <span>
            <strong>KYOTO</strong>
            <small>FUNILARIA · PINTURA</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-header__actions">
          <Button className="header-cta" href="/contato">
            <span className="header-cta__full">Solicitar orçamento</span>
            <span className="header-cta__short">Orçamento</span>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
