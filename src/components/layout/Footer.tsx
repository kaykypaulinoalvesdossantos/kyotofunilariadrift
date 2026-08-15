import Link from 'next/link'
import { navigation, serviceNavigation } from '@/config/navigation'
import { siteConfig } from '@/config/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" href="/" aria-label="Kyoto — início">
            <span className="brand__mark" aria-hidden="true">
              K
            </span>
            <span>
              <strong>KYOTO</strong>
              <small>FUNILARIA · PINTURA</small>
            </span>
          </Link>
          <p className="footer-tagline">{siteConfig.tagline}</p>
        </div>
        <div>
          <p className="footer-label">Navegação</p>
          <nav className="footer-links" aria-label="Navegação de rodapé">
            {navigation.slice(0, 4).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="footer-label">Serviços</p>
          <ul className="footer-list">
            {serviceNavigation.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Contato</p>
          <p className="footer-copy">
            {siteConfig.address.city} – {siteConfig.address.region}
            <br />
            Telefone e canais aguardando confirmação final.
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {siteConfig.shortName}
        </span>
        <a
          className="footer-credit"
          href="https://infinitygroups.com.br"
          target="_blank"
          rel="noreferrer"
        >
          Feito pela Infinity Groups
        </a>
        <span className="footer-legal">
          <Link href="/politica-de-privacidade">Privacidade</Link>
          <Link href="/termos-de-uso">Termos de uso</Link>
        </span>
      </div>
    </footer>
  )
}
