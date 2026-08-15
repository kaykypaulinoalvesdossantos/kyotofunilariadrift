'use client'

import { useEffect, useRef, useState, type PropsWithChildren } from 'react'
import { useReducedMotionPreference } from '@/hooks/useMotionPreference'

type RevealKind = 'default' | 'pilots' | 'event' | 'location'

export function Reveal({
  children,
  kind = 'default',
}: PropsWithChildren<{ kind?: RevealKind }>) {
  const reducedMotion = useReducedMotionPreference()
  const [entered, setEntered] = useState(false)
  const revealRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = revealRef.current
    if (!element || reducedMotion || entered) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setEntered(true)
        observer.disconnect()
      },
      { threshold: 0.16 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [entered, reducedMotion])

  return (
    <div
      ref={revealRef}
      data-reveal
      data-reveal-kind={kind}
      data-reveal-active={reducedMotion || entered}
    >
      {children}
    </div>
  )
}
