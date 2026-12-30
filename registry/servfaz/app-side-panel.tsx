"use client"

import * as React from "react"
import { Cancel01Icon } from "@servi-ds/icons"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./sheet"
import { useSidebar } from "./sidebar"

/*
 * AppSidePanel - bloco da direita do App Shell, espelho do "right block" do
 * Figma ([SDS] Components, página App Shell), variante `side panel=card`,
 * slot `side-panel`. Abre ao clicar no chat com a
 * IA ou nas notificações do cabeçalho e divide a tela com o conteúdo:
 * 360px de largura padrão, entre 360px (mínimo) e 480px (máximo), que a
 * pessoa expande arrastando a borda esquerda. 8px de respiro de cada lado,
 * cantos de cima arredondados e fundo background/subtle. Fecha pelo X, pela tecla Esc ou
 * clicando de novo no botão que abriu.
 * No celular não cabe ao lado do conteúdo: vira Sheet pela direita.
 * O conteúdo de cada painel chega como children.
 */

type AppSidePanelProps = Omit<React.ComponentProps<"aside">, "title"> & {
  /** Permite expandir o painel arrastando a borda esquerda. Padrão: true. */
  resizable?: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
  title: React.ReactNode
  /** Texto para leitor de tela (obrigatório na Sheet do celular). */
  description?: string
  closeLabel?: string
}


/*
 * Redimensionar o painel: a borda esquerda é uma alça que a pessoa arrasta
 * para a esquerda (aumenta) ou para a direita (diminui). A largura fica entre
 * --side-panel-min-width (360px) e --side-panel-max-width (480px), lidas do
 * CSS do próprio painel. Também funciona pelo teclado (setas, Home e End) e
 * um duplo clique volta à largura padrão (--side-panel-width).
 */
const RESIZE_STEP = 16

type PanelResizeBounds = { min: number; max: number; current: number }

function usePanelResize(enabled = true) {
  const elRef = React.useRef<HTMLElement | null>(null)
  const [width, setWidth] = React.useState<number | null>(null)
  const [bounds, setBounds] = React.useState<PanelResizeBounds | null>(null)
  const [dragging, setDragging] = React.useState(false)
  const drag = React.useRef<{ startX: number; startWidth: number } | null>(null)

  const measure = React.useCallback((): PanelResizeBounds | null => {
    const el = elRef.current
    if (!el) return null
    const style = getComputedStyle(el)
    const min = Number.parseFloat(style.minWidth)
    const max = Number.parseFloat(style.maxWidth)
    return {
      min: Number.isFinite(min) ? min : 0,
      max: Number.isFinite(max) ? max : Number.POSITIVE_INFINITY,
      current: el.getBoundingClientRect().width,
    }
  }, [])

  const ref = React.useCallback(
    (node: HTMLElement | null) => {
      elRef.current = node
      if (node) setBounds(measure())
    },
    [measure]
  )

  const update = React.useCallback(
    (next: number) => {
      const limits = measure()
      if (!limits) return
      const clamped = Math.min(Math.max(next, limits.min), limits.max)
      setWidth(clamped)
      setBounds({ ...limits, current: clamped })
    },
    [measure]
  )

  const reset = React.useCallback(() => {
    setWidth(null)
    window.requestAnimationFrame(() => setBounds(measure()))
  }, [measure])

  const handleProps = {
    role: "separator" as const,
    tabIndex: 0,
    "aria-orientation": "vertical" as const,
    "aria-valuemin": bounds ? Math.round(bounds.min) : undefined,
    "aria-valuemax": bounds && Number.isFinite(bounds.max) ? Math.round(bounds.max) : undefined,
    "aria-valuenow": bounds ? Math.round(bounds.current) : undefined,
    "data-dragging": dragging || undefined,
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      const limits = measure()
      if (!limits) return
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
      drag.current = { startX: event.clientX, startWidth: limits.current }
      setDragging(true)
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      if (!drag.current) return
      update(drag.current.startWidth + (drag.current.startX - event.clientX))
    },
    onPointerUp: (event: React.PointerEvent<HTMLElement>) => {
      drag.current = null
      setDragging(false)
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
    },
    onDoubleClick: reset,
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
      const limits = measure()
      if (!limits) return
      if (event.key === "ArrowLeft") update(limits.current + RESIZE_STEP)
      else if (event.key === "ArrowRight") update(limits.current - RESIZE_STEP)
      else if (event.key === "Home") update(limits.min)
      else if (event.key === "End") update(limits.max)
      else return
      event.preventDefault()
    },
  }

  return {
    enabled,
    /** Ref do painel (o elemento que tem a largura). */
    ref,
    /** Largura escolhida em px. Sem escolha, vale --side-panel-width. */
    style: width !== null ? ({ width } as React.CSSProperties) : undefined,
    handleProps,
  }
}

type PanelResize = ReturnType<typeof usePanelResize>

/** Alça de redimensionar na borda esquerda do painel. */
function AppPanelResizeHandle({
  resize,
  label = "Redimensionar painel",
}: {
  resize: PanelResize
  label?: string
}) {
  if (!resize.enabled) return null
  return (
    <div
      data-slot="app-panel-resize-handle"
      aria-label={label}
      {...resize.handleProps}
      className={cn(
        "absolute inset-y-0 left-0 z-10 w-1.5 cursor-col-resize touch-none outline-none",
        "after:absolute after:inset-y-0 after:left-0 after:w-0.5 after:bg-transparent after:transition-colors",
        "hover:after:bg-(--color-brand-border-focus) focus-visible:after:bg-(--color-brand-border-focus) data-dragging:after:bg-(--color-brand-border-focus)"
      )}
    />
  )
}

// Largura do painel: padrão em --side-panel-width, entre o mínimo e o máximo.
const panelWidthClasses =
  "min-w-[var(--side-panel-min-width,calc(var(--spacing)*90))] max-w-[var(--side-panel-max-width,calc(var(--spacing)*120))]"

function AppSidePanel({
  resizable = true,
  open,
  onOpenChange,
  title,
  description,
  closeLabel = "Fechar painel",
  className,
  style,
  children,
  ...props
}: AppSidePanelProps) {
  const { isMobile } = useSidebar()
  const titleId = React.useId()
  const resize = usePanelResize(resizable)

  // Esc fecha o painel (a Sheet do celular já faz isso sozinha).
  React.useEffect(() => {
    if (!open || isMobile) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) onOpenChange(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, isMobile, onOpenChange])

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="gap-0 bg-(--color-background-subtle)">
          <SheetHeader className="border-b border-(--color-border-muted)">
            <SheetTitle>{title}</SheetTitle>
            <SheetDescription className="sr-only">{description ?? title}</SheetDescription>
          </SheetHeader>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  if (!open) return null

  return (
    <div
      data-slot="app-side-panel-wrapper"
      // Fica preso abaixo do cabeçalho enquanto o conteúdo rola.
      className="sticky top-(--header-height) h-[calc(100svh-var(--header-height))] shrink-0 self-start px-2"
    >
      <aside
        ref={resize.ref}
        data-slot="app-side-panel"
        style={{ ...style, ...resize.style }}
        aria-labelledby={titleId}
        className={cn(
          "relative flex h-full w-(--side-panel-width) flex-col overflow-hidden rounded-t-(--radius-xl) border-x border-t border-(--color-border-default) bg-(--color-background-subtle)",
          panelWidthClasses,
          className
        )}
        {...props}
      >
        <AppPanelResizeHandle resize={resize} />
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-(--color-border-muted) px-4 py-2">
          <h2 id={titleId} className="truncate typo-sans-md-medium text-(--color-foreground-emphasis)">
            {title}
          </h2>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={closeLabel}
            title={closeLabel}
            className="text-(--color-foreground-muted) hover:bg-(--color-palette-neutral-light-hover) hover:text-(--color-foreground-default) active:bg-(--color-palette-neutral-light-pressed)"
            onClick={() => onOpenChange(false)}
          >
            <Cancel01Icon />
          </Button>
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4">{children}</div>
      </aside>
    </div>
  )
}

export { AppSidePanel, AppPanelResizeHandle, usePanelResize, panelWidthClasses }
export type { AppSidePanelProps, PanelResize }
