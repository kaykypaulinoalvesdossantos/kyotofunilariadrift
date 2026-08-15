'use client'

import Image from 'next/image'
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { Observer } from 'gsap/Observer'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import type { Service } from '@/types/content'
import { siteConfig } from '@/config/site'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useReducedMotionPreference } from '@/hooks/useMotionPreference'

gsap.registerPlugin(ScrollTrigger, Observer)

type Direction = 1 | -1

type ServicesScrollProps = {
  services: Service[]
  title: string
  description: string
}

export function ServicesScroll({
  services,
  title,
  description,
}: ServicesScrollProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<Array<HTMLElement | null>>([])
  const imageRefs = useRef<Array<HTMLDivElement | null>>([])
  const activeIndexRef = useRef(0)
  const transitioningRef = useRef(false)
  const observerRef = useRef<Observer | null>(null)
  const triggerRef = useRef<ScrollTrigger | null>(null)
  const goToRef = useRef<(index: number, direction: Direction) => void>(
    () => {},
  )
  const continueRef = useRef<() => void>(() => {})
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = useReducedMotionPreference()

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage || services.length === 0 || reducedMotion) {
      return
    }

    let resizeFrame = 0
    let disposed = false
    let cleanupListeners = () => undefined
    const context = gsap.context(() => {
      const panels = panelRefs.current.filter(Boolean) as HTMLElement[]
      const images = imageRefs.current.filter(Boolean) as HTMLDivElement[]

      gsap.set(panels, { autoAlpha: 0, y: 0, pointerEvents: 'none' })
      gsap.set(images, { autoAlpha: 0, yPercent: 0, scale: 1.025 })
      gsap.set(panels[0], { autoAlpha: 1, pointerEvents: 'auto' })
      gsap.set(images[0], { autoAlpha: 1, scale: 1 })

      const goToService = (nextIndex: number, direction: Direction) => {
        if (
          transitioningRef.current ||
          nextIndex < 0 ||
          nextIndex >= services.length ||
          nextIndex === activeIndexRef.current
        ) {
          return
        }

        const currentIndex = activeIndexRef.current
        const currentPanel = panels[currentIndex]
        const currentImage = images[currentIndex]
        const nextPanel = panels[nextIndex]
        const nextImage = images[nextIndex]
        if (!currentPanel || !currentImage || !nextPanel || !nextImage) return

        transitioningRef.current = true
        const currentCopy = currentPanel.querySelectorAll('[data-service-copy]')
        const nextCopy = nextPanel.querySelectorAll('[data-service-copy]')

        gsap
          .timeline({
            defaults: { ease: 'power3.inOut' },
            onComplete: () => {
              gsap.set(currentPanel, {
                autoAlpha: 0,
                y: 0,
                pointerEvents: 'none',
              })
              gsap.set(currentImage, {
                autoAlpha: 0,
                yPercent: 0,
                scale: 1.025,
              })
              activeIndexRef.current = nextIndex
              setActiveIndex(nextIndex)
              transitioningRef.current = false
            },
          })
          .to(
            currentCopy,
            {
              autoAlpha: 0,
              y: direction > 0 ? -24 : 24,
              duration: 0.28,
            },
            0,
          )
          .to(
            currentImage,
            {
              autoAlpha: 0,
              yPercent: direction > 0 ? -3 : 3,
              scale: 0.985,
              duration: 0.32,
            },
            0,
          )
          .set(
            nextPanel,
            {
              autoAlpha: 1,
              y: 0,
              pointerEvents: 'auto',
            },
            0.22,
          )
          .set(
            nextImage,
            {
              autoAlpha: 1,
              yPercent: direction > 0 ? 3 : -3,
              scale: 1.025,
            },
            0.22,
          )
          .to(nextImage, { yPercent: 0, scale: 1, duration: 0.42 }, 0.23)
          .fromTo(
            nextCopy,
            { autoAlpha: 0, y: direction > 0 ? 24 : -24 },
            {
              autoAlpha: 1,
              y: 0,
              stagger: 0.035,
              duration: 0.3,
            },
            0.28,
          )
      }
      goToRef.current = goToService

      const release = (direction: Direction) => {
        const trigger = triggerRef.current
        section.dataset.servicePhase =
          direction > 0 ? 'released-forward' : 'released-back'
        observerRef.current?.disable()
        transitioningRef.current = false
        if (!trigger) return
        const outerSection = section.closest('#servicos')
        const destination =
          direction > 0
            ? outerSection?.nextElementSibling
            : outerSection?.previousElementSibling

        trigger.scroll(direction > 0 ? trigger.end + 2 : trigger.start - 2)
        requestAnimationFrame(() => {
          if (direction > 0 && destination) {
            const destinationTop = destination.getBoundingClientRect().top
            const desiredTop = window.innerHeight * 0.62
            window.scrollBy({ top: Math.max(0, destinationTop - desiredTop) })
          }
        })
      }
      continueRef.current = () => release(1)

      const advance = (direction: Direction) => {
        if (transitioningRef.current) return
        section.dataset.servicePhase = direction > 0 ? 'advancing' : 'reversing'
        section.dataset.serviceGestureCount = String(
          Number(section.dataset.serviceGestureCount ?? 0) + 1,
        )
        const nextIndex = activeIndexRef.current + direction
        if (nextIndex >= 0 && nextIndex < services.length) {
          goToService(nextIndex, direction)
        } else {
          release(direction)
        }
      }

      observerRef.current = Observer.create({
        target: window,
        type: 'wheel,touch',
        tolerance: 18,
        // Normaliza roda (delta positivo) e swipe para a mesma direção visual.
        wheelSpeed: -1,
        preventDefault: true,
        allowClicks: true,
        onDown: () => advance(-1),
        onUp: () => advance(1),
      })
      observerRef.current.disable()

      triggerRef.current = ScrollTrigger.create({
        id: 'kyoto-services-scroll',
        trigger: section,
        start: () => {
          const headerHeight =
            document.querySelector<HTMLElement>('.site-header')?.offsetHeight ??
            0
          return `top top+=${headerHeight + 1}`
        },
        // A zona de captura precisa ser maior que um gesto forte de roda;
        // assim a entrada reversa não atravessa start e end no mesmo evento.
        end: () => `+=${Math.max(window.innerHeight, 900)}`,
        pin: stage,
        pinSpacing: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onEnter: (trigger) => {
          section.dataset.servicePhase = 'captured-forward'
          trigger.scroll(trigger.start + 1)
          activeIndexRef.current = 0
          setActiveIndex(0)
          gsap.set(panels, { autoAlpha: 0, pointerEvents: 'none' })
          gsap.set(images, { autoAlpha: 0 })
          gsap.set(panels[0], { autoAlpha: 1, pointerEvents: 'auto' })
          gsap.set(images[0], { autoAlpha: 1, scale: 1, yPercent: 0 })
          observerRef.current?.enable()
        },
        onEnterBack: (trigger) => {
          section.dataset.servicePhase = 'captured-back'
          const last = services.length - 1
          trigger.scroll(trigger.end - 1)
          activeIndexRef.current = last
          setActiveIndex(last)
          gsap.set(panels, { autoAlpha: 0, pointerEvents: 'none' })
          gsap.set(images, { autoAlpha: 0 })
          gsap.set(panels[last], { autoAlpha: 1, pointerEvents: 'auto' })
          gsap.set(images[last], { autoAlpha: 1, scale: 1, yPercent: 0 })
          observerRef.current?.enable()
        },
        onUpdate: (trigger) => {
          if (trigger.isActive && !observerRef.current?.isEnabled) {
            observerRef.current?.enable()
          }
        },
        onLeave: () => observerRef.current?.disable(),
        onLeaveBack: () => observerRef.current?.disable(),
      })

      const onKeyDown = (event: KeyboardEvent) => {
        if (!observerRef.current?.isEnabled) return
        const target = event.target as HTMLElement | null
        if (target?.matches('input, textarea, select, button, a')) return
        if (
          event.key === 'ArrowDown' ||
          event.key === 'PageDown' ||
          (event.key === ' ' && !event.shiftKey)
        ) {
          event.preventDefault()
          advance(1)
        } else if (
          event.key === 'ArrowUp' ||
          event.key === 'PageUp' ||
          (event.key === ' ' && event.shiftKey)
        ) {
          event.preventDefault()
          advance(-1)
        } else if (event.key === 'Escape') {
          release(1)
        }
      }

      const refresh = () => {
        cancelAnimationFrame(resizeFrame)
        resizeFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
      }

      window.addEventListener('keydown', onKeyDown)
      window.addEventListener('resize', refresh)
      window.addEventListener('orientationchange', refresh)
      window.addEventListener('load', refresh, { once: true })
      document.fonts.ready
        .then(() => {
          if (!disposed) refresh()
        })
        .catch(() => undefined)

      cleanupListeners = () => {
        window.removeEventListener('keydown', onKeyDown)
        window.removeEventListener('resize', refresh)
        window.removeEventListener('orientationchange', refresh)
        window.removeEventListener('load', refresh)
      }
    }, section)

    return () => {
      disposed = true
      cancelAnimationFrame(resizeFrame)
      observerRef.current?.kill()
      triggerRef.current?.kill()
      observerRef.current = null
      triggerRef.current = null
      transitioningRef.current = false
      cleanupListeners()
      context.revert()
    }
  }, [reducedMotion, services.length])

  if (reducedMotion) {
    return (
      <div ref={sectionRef} className="services-reduced" data-services-reduced>
        <SectionHeading title={title} description={description} />
        <div className="services-reduced__list">
          {services.map((service) => (
            <article className="services-reduced__item" key={service.slug}>
              <div className="services-reduced__media">
                <Image
                  src={service.hero.src}
                  alt={service.hero.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 48vw"
                />
              </div>
              <div>
                <p className="eyebrow">Kyoto / serviços</p>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <a
                  className="button button--primary"
                  href={buildWhatsAppUrl(siteConfig.phoneE164, {
                    source: 'home-services-reduced',
                    service: service.title,
                  })}
                >
                  Falar com um especialista
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={sectionRef}
      className="services-scroll"
      data-services-scroll
      data-reduced-motion={reducedMotion}
      data-active-service={services[activeIndex]?.slug}
    >
      <div
        ref={stageRef}
        className="services-scroll__sticky"
        data-service-stage
      >
        <SectionHeading title={title} description={description} />
        <div className="services-scroll__stage">
          <div className="services-scroll__visuals">
            {services.map((service, index) => (
              <div
                className="services-scroll__image"
                data-service-image
                data-service-id={service.slug}
                data-service-active={activeIndex === index}
                aria-hidden={activeIndex !== index}
                key={service.slug}
                ref={(element) => {
                  imageRefs.current[index] = element
                }}
              >
                <Image
                  src={service.hero.src}
                  alt={service.hero.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 760px) 100vw, 58vw"
                />
                <div className="services-scroll__image-shade" />
              </div>
            ))}
          </div>
          <div className="services-scroll__panels" aria-live="polite">
            {services.map((service, index) => (
              <article
                className="services-scroll__panel"
                data-service-panel
                data-service-id={service.slug}
                data-service-active={activeIndex === index}
                aria-hidden={activeIndex !== index}
                key={service.slug}
                ref={(element) => {
                  panelRefs.current[index] = element
                }}
              >
                <p className="eyebrow" data-service-copy>
                  Kyoto / serviços
                </p>
                <h3 data-service-copy>{service.title}</h3>
                <p className="services-scroll__summary" data-service-copy>
                  {service.summary}
                </p>
                <ul data-service-copy>
                  {service.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
                <p className="services-scroll__limit" data-service-copy>
                  {service.limitations[0]}
                </p>
                <a
                  className="button button--primary services-scroll__cta"
                  data-service-copy
                  href={buildWhatsAppUrl(siteConfig.phoneE164, {
                    source: 'home-services-scroll',
                    service: service.title,
                  })}
                >
                  Falar com um especialista
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <div className="services-scroll__controls" data-service-copy>
                  <button
                    type="button"
                    aria-label={`Voltar para ${services[index - 1]?.title ?? 'a seção anterior'}`}
                    disabled={index === 0}
                    onClick={() => goToRef.current(index - 1, -1)}
                  >
                    <ArrowUp aria-hidden="true" /> Voltar
                  </button>
                  <button
                    type="button"
                    aria-label={
                      index === services.length - 1
                        ? 'Continuar para a próxima seção'
                        : `Avançar para ${services[index + 1]?.title}`
                    }
                    onClick={() =>
                      index === services.length - 1
                        ? continueRef.current()
                        : goToRef.current(index + 1, 1)
                    }
                  >
                    {index === services.length - 1 ? 'Continuar' : 'Próximo'}
                    <ArrowDown aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
