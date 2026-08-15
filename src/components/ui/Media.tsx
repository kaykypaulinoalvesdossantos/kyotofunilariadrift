import Image from 'next/image'
import type { MediaAsset } from '@/types/content'
import { cn } from '@/lib/utils'

type MediaProps = {
  asset: MediaAsset
  sizes: string
  className?: string
  priority?: boolean
}

export function Media({
  asset,
  sizes,
  className,
  priority = false,
}: MediaProps) {
  return (
    <figure className={cn('media', className)}>
      <Image
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        sizes={sizes}
        priority={priority}
        placeholder={asset.blurDataURL ? 'blur' : 'empty'}
        blurDataURL={asset.blurDataURL}
      />
      {asset.credit ? (
        <figcaption className="media__credit">Foto: {asset.credit}</figcaption>
      ) : null}
    </figure>
  )
}
