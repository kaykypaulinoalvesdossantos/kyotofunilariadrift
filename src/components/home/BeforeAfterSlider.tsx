'use client'

import Image from 'next/image'
import { ArrowLeftRight } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import type { MediaAsset } from '@/types/content'

export function BeforeAfterSlider({
  asset,
  before = asset,
  after = asset,
}: {
  asset: MediaAsset
  before?: MediaAsset
  after?: MediaAsset
}) {
  const [position, setPosition] = useState(50)

  return (
    <div
      className="comparison"
      style={{ '--comparison-position': `${position}%` } as CSSProperties}
    >
      <div className="comparison__viewport">
        <div className="comparison__layer comparison__layer--before">
          <Image
            src={before.src}
            alt={before.alt}
            width={before.width}
            height={before.height}
            sizes="(max-width: 900px) 100vw, 66vw"
          />
        </div>
        <div className="comparison__layer comparison__layer--after">
          <Image
            src={after.src}
            alt={after.alt}
            width={after.width}
            height={after.height}
            sizes="(max-width: 900px) 100vw, 66vw"
          />
        </div>
        <span className="comparison__label comparison__label--before">
          Antes
        </span>
        <span className="comparison__label comparison__label--after">
          Depois
        </span>
        <span className="comparison__handle" aria-hidden="true">
          <ArrowLeftRight />
        </span>
        <input
          className="comparison__range"
          type="range"
          min="10"
          max="90"
          value={position}
          onInput={(event) => setPosition(Number(event.currentTarget.value))}
          aria-label="Comparar estado antes e depois"
          aria-valuetext={`${position}% do estado depois visível`}
        />
      </div>
    </div>
  )
}
