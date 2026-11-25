"use client"

import * as React from "react"
import { ImageIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./dialog"

/*
 * ProductThumbnail - miniatura quadrada do produto em 32, 48 ou 96 px.
 * Caixa com borda default e fundo subtle; sem imagem, ou se a imagem não
 * carrega, mostra um ícone de imagem no lugar.
 * Com previewable (padrão quando há imagem), a miniatura vira botão e abre a
 * imagem ampliada num Dialog, com o nome do produto como título.
 */

type ProductThumbnailSize = 32 | 48 | 96

type ProductThumbnailProps = {
  /** Endereço da imagem. Sem ele, mostra o ícone de fallback. */
  src?: string
  /** Texto alternativo: o nome do produto. Também é o título da prévia. */
  alt: string
  /** Lado da miniatura em px. */
  size?: ProductThumbnailSize
  /** Clicar abre a imagem ampliada. Padrão: true quando há imagem. */
  previewable?: boolean
  className?: string
}

const sizeClasses: Record<ProductThumbnailSize, string> = {
  32: "size-8 rounded-(--radius-md) [&_svg]:size-4",
  48: "size-12 rounded-(--radius-md) [&_svg]:size-5",
  96: "size-24 rounded-(--radius-lg) [&_svg]:size-8",
}

function ProductThumbnail({ src, alt, size = 48, previewable, className }: ProductThumbnailProps) {
  const [failed, setFailed] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => setFailed(false), [src])

  const hasImage = Boolean(src) && !failed
  const canPreview = (previewable ?? true) && hasImage

  const box = cn(
    "relative flex shrink-0 items-center justify-center overflow-hidden border border-(--color-border-default) bg-(--color-background-subtle) text-(--color-foreground-muted)",
    sizeClasses[size],
    className
  )

  const content = hasImage ? (
    <img src={src} alt={canPreview ? "" : alt} onError={() => setFailed(true)} className="size-full object-cover" />
  ) : (
    <>
      <ImageIcon aria-hidden="true" />
      <span className="sr-only">{alt}</span>
    </>
  )

  if (!canPreview) {
    return (
      <span data-slot="product-thumbnail" data-size={size} className={box}>
        {content}
      </span>
    )
  }

  return (
    <>
      <button
        type="button"
        data-slot="product-thumbnail"
        data-size={size}
        aria-label={`Ampliar imagem: ${alt}`}
        onClick={() => setOpen(true)}
        className={cn(
          box,
          "cursor-zoom-in transition-[border-color,box-shadow] duration-150 outline-none hover:border-(--color-foreground-muted)",
          "focus-visible:shadow-[0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]"
        )}
      >
        {content}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent data-slot="product-thumbnail-preview" className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="pr-8">{alt}</DialogTitle>
          </DialogHeader>
          <div className="flex items-center justify-center overflow-hidden rounded-(--radius-lg) border border-(--color-border-default) bg-(--color-background-subtle)">
            <img src={src} alt={alt} className="max-h-[70vh] w-full object-contain" />
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export { ProductThumbnail }
export type { ProductThumbnailProps, ProductThumbnailSize }
