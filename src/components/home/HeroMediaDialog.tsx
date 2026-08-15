'use client'

import Image from 'next/image'
import { Play, X } from 'lucide-react'
import { useRef } from 'react'
import type { MediaAsset } from '@/types/content'

export function HeroMediaDialog({ asset }: { asset: MediaAsset }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  function close() {
    dialogRef.current?.close()
    triggerRef.current?.focus()
  }

  return (
    <>
      <button
        ref={triggerRef}
        className="hero-play"
        type="button"
        onClick={() => dialogRef.current?.showModal()}
      >
        <span className="hero-play__icon">
          <Play aria-hidden="true" />
        </span>
        Ver direção do filme
      </button>
      <dialog
        ref={dialogRef}
        className="media-dialog"
        aria-labelledby="media-dialog-title"
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
      >
        <button
          className="media-dialog__close"
          type="button"
          aria-label="Fechar"
          onClick={close}
        >
          <X aria-hidden="true" />
        </button>
        <Image
          src={asset.src}
          alt="Imagem conceitual para o futuro filme da Kyoto"
          width={asset.width}
          height={asset.height}
          sizes="90vw"
        />
        <div className="media-dialog__copy">
          <p className="eyebrow">Filme em preparação</p>
          <h2 id="media-dialog-title">A oficina encontra a pista.</h2>
          <p>
            Este quadro é conceitual. O filme oficial será publicado somente
            após entrega do vídeo, poster, licença de trilha e legendas.
          </p>
        </div>
      </dialog>
    </>
  )
}
