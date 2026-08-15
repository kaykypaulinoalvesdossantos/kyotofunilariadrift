import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Instagram,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { BeforeAfterSlider } from '@/components/home/BeforeAfterSlider'
import { Reveal } from '@/components/home/Reveal'
import { ServicesScroll } from '@/components/home/ServicesScroll'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import {
  conceptMedia,
  homeCopy,
  pilots,
  realMedia,
  services,
} from '@/content/home'
import { siteConfig } from '@/config/site'

export default function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="hero-title">
        <video
          className="home-hero__image home-hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={conceptMedia.hero.src}
          aria-label="Carro em movimento dentro do universo Kyoto"
        >
          <source src={realMedia.heroVideo} type="video/mp4" />
        </video>
        <div className="home-hero__shade" />
        <Container className="home-hero__content">
          <p className="eyebrow">{homeCopy.hero.eyebrow}</p>
          <h1 id="hero-title">
            <span>Da chapa</span>
            <span>À pista.</span>
          </h1>
          <p className="home-hero__description">{homeCopy.hero.description}</p>
          <div className="home-hero__actions">
            <Button href="/transformacoes">Conheça nosso trabalho</Button>
            <Button href="/contato" variant="secondary">
              Solicitar avaliação
            </Button>
          </div>
        </Container>
      </section>

      <section
        className="home-section"
        id="transformacoes"
        aria-labelledby="transformacoes-title"
      >
        <Reveal>
          <Container>
            <SectionHeading
              title={homeCopy.transformation.title}
              description={homeCopy.transformation.description}
            />
            <div className="transformation-grid">
              <BeforeAfterSlider
                asset={conceptMedia.transformation}
                before={realMedia.transformationBefore}
                after={realMedia.transformationAfter}
              />
              <article className="project-summary">
                <p className="eyebrow">Demonstração conceitual</p>
                <h3>Recuperação de carroceria</h3>
                <div className="tag-list">
                  <span>Funilaria</span>
                  <span>Pintura</span>
                  <span>Acabamento</span>
                </div>
                <p>
                  Este bloco demonstra como problema, decisão técnica e
                  resultado serão apresentados quando o primeiro projeto real
                  for aprovado.
                </p>
                <Button href="/transformacoes">Ver transformações</Button>
              </article>
            </div>
          </Container>
        </Reveal>
      </section>

      <section
        className="home-section home-section--surface"
        id="servicos"
        aria-labelledby="servicos-title"
      >
        <Container>
          <ServicesScroll
            services={services}
            title={homeCopy.services.title}
            description={homeCopy.services.description}
          />
        </Container>
      </section>

      <section
        className="home-section"
        id="equipe"
        aria-labelledby="equipe-title"
      >
        <Reveal kind="pilots">
          <Container>
            <SectionHeading
              title={homeCopy.pilots.title}
              description={homeCopy.pilots.description}
            />
            <div className="pilot-grid">
              {pilots.map((pilot, index) => (
                <article
                  className={`pilot-card pilot-card--${index === 0 ? 'left' : 'right'}`}
                  key={pilot.slug}
                >
                  <Image
                    src={pilot.portrait.src}
                    alt={pilot.portrait.alt}
                    width={pilot.portrait.width}
                    height={pilot.portrait.height}
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                  <div className="pilot-card__shade" />
                  <div className="pilot-card__content">
                    <h3>{pilot.displayName}</h3>
                    <p>{pilot.role}</p>
                    <Link href="/equipe">
                      Perfil aguardando conteúdo{' '}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="team-strip">
              <span>Oficina</span>
              <i aria-hidden="true" />
              <span>Equipe</span>
              <i aria-hidden="true" />
              <span>Pista</span>
            </div>
          </Container>
        </Reveal>
      </section>

      <section
        className="home-section home-section--event"
        id="eventos"
        aria-labelledby="eventos-title"
      >
        <Reveal kind="event">
          <Container>
            <SectionHeading title={homeCopy.event.title} />
            <article className="event-card event-card--invite">
              <div className="event-card__media">
                <video
                  className="event-card__video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={conceptMedia.event.src}
                  aria-label="Vídeo de evento Kyoto Drift"
                >
                  <source src={realMedia.eventVideo} type="video/mp4" />
                </video>
              </div>
              <div className="event-card__content event-card__content--glass">
                <span className="status-badge">{homeCopy.event.status}</span>
                <p className="event-card__kicker">Kyoto Drift / agenda</p>
                <h3>{homeCopy.event.name}</h3>
                <p>{homeCopy.event.description}</p>
                <dl className="event-facts">
                  <div>
                    <dt>
                      <CalendarDays aria-hidden="true" />
                      Data
                    </dt>
                    <dd>Em breve</dd>
                  </div>
                  <div>
                    <dt>
                      <MapPin aria-hidden="true" />
                      Local
                    </dt>
                    <dd>Em breve</dd>
                  </div>
                  <div>
                    <dt>
                      <ShieldCheck aria-hidden="true" />
                      Acesso
                    </dt>
                    <dd>A confirmar</dd>
                  </div>
                </dl>
                <Button href={siteConfig.instagramUrl}>
                  Acompanhar agenda <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </article>
          </Container>
        </Reveal>
      </section>

      <section className="conversion" aria-labelledby="conversion-title">
        <Image
          src={realMedia.cta.src}
          alt={realMedia.cta.alt}
          width={realMedia.cta.width}
          height={realMedia.cta.height}
          sizes="100vw"
          loading="lazy"
        />
        <div className="conversion__shade" />
        <Container className="conversion__content">
          <p className="eyebrow">Avaliação</p>
          <h2 id="conversion-title">{homeCopy.conversion.title}</h2>
          <p>{homeCopy.conversion.description}</p>
          <div className="conversion__details">
            <div>
              <span>01</span>
              <strong>Conte o que aconteceu</strong>
              <small>Envie fotos e uma breve descrição do veículo.</small>
            </div>
            <div>
              <span>02</span>
              <strong>Receba uma orientação inicial</strong>
              <small>A equipe avalia o melhor próximo passo.</small>
            </div>
            <div>
              <span>03</span>
              <strong>Combine o atendimento</strong>
              <small>O escopo final depende da avaliação do carro.</small>
            </div>
          </div>
          <div className="section-actions">
            <Button href="/contato">Preparar solicitação</Button>
            <Button href="/transformacoes" variant="secondary">
              Ver trabalhos
            </Button>
          </div>
        </Container>
      </section>

      <section
        className="home-section location"
        id="contato"
        aria-labelledby="contato-title"
      >
        <Reveal kind="location">
          <Container>
            <div className="location-grid">
              <div className="location-map">
                <iframe
                  title="Mapa da localização da Kyoto em Cotia"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(`${siteConfig.address.street}, ${siteConfig.address.district}, ${siteConfig.address.city} - ${siteConfig.address.region}`)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="location-content">
                <p className="eyebrow">Localização</p>
                <h2 id="contato-title">A oficina está em Cotia.</h2>
                <p>
                  {siteConfig.address.street}, {siteConfig.address.district},{' '}
                  {siteConfig.address.city} — {siteConfig.address.region}
                </p>
                <div className="contact-note">
                  <MessageSquareText aria-hidden="true" />
                  <span>Canal comercial em confirmação</span>
                </div>
                <div className="contact-list">
                  <a href={`tel:+${siteConfig.phoneE164}`}>
                    <Phone aria-hidden="true" />
                    <span>
                      <strong>Telefone</strong>
                      {siteConfig.phoneDisplay}
                    </span>
                  </a>
                  <a href={`https://wa.me/${siteConfig.phoneE164}`}>
                    <MessageSquareText aria-hidden="true" />
                    <span>
                      <strong>WhatsApp</strong>Falar com um especialista
                    </span>
                  </a>
                  <p>
                    <Mail aria-hidden="true" />
                    <span>
                      <strong>E-mail</strong>Canal comercial em confirmação
                    </span>
                  </p>
                </div>
                <div className="location-content__meta">
                  <span>
                    <Clock3 aria-hidden="true" /> Seg–Sex · 8h–18h
                  </span>
                  <a href={siteConfig.instagramUrl}>
                    <Instagram aria-hidden="true" />{' '}
                    {siteConfig.instagramHandle}
                  </a>
                </div>
                <Button
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${siteConfig.address.street}, ${siteConfig.address.district}, ${siteConfig.address.city} - ${siteConfig.address.region}`)}`}
                >
                  Abrir rota no Maps
                </Button>
              </div>
            </div>
          </Container>
        </Reveal>
      </section>
    </>
  )
}
