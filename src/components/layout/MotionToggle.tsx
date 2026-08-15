'use client'

import { Sparkles } from 'lucide-react'
import {
  setMotionPreference,
  useReducedMotionPreference,
} from '@/hooks/useMotionPreference'

export function MotionToggle() {
  const reducedMotion = useReducedMotionPreference()

  return (
    <button
      className="motion-toggle"
      type="button"
      aria-pressed={!reducedMotion}
      aria-label={reducedMotion ? 'Ativar animações' : 'Reduzir animações'}
      title={reducedMotion ? 'Ativar animações' : 'Reduzir animações'}
      onClick={() => setMotionPreference(reducedMotion ? 'full' : 'reduced')}
    >
      <Sparkles aria-hidden="true" />
      <span>{reducedMotion ? 'Ativar animações' : 'Animações ativas'}</span>
    </button>
  )
}
