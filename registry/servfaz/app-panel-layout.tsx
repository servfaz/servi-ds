"use client"

import * as React from "react"
import { Cancel01Icon } from "@servi-ds/icons"
import type { Icon } from "@servi-ds/icons"

import { cn } from "@/lib/utils"
import {
  AppPanelResizeHandle,
  AppSidePanel,
  panelWidthClasses,
  usePanelResize,
} from "./app-side-panel"
import { Button } from "./button"
import { useSidebar } from "./sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip"

/*
 * AppPanelLayout - variação do App Shell para telas de detalhe que se repetem
 * (uma solicitação, um pedido, um cadastro). Vai dentro do conteúdo do App
 * Shell e acrescenta, à direita do conteúdo, uma coluna de ícones que abre
 * painéis laterais. O painel abre à direita da coluna, na borda da tela. Corresponde à variante `side panel=rail` do App Shell no
 * Figma, com os slots `inset` (children), `rail` (panels) e `side-panel`
 * (content de cada painel).
 * - A coluna de ícones fica sempre visível. O ícone é cinza, vira preenchido
 *   quando o painel está aberto e mostra o nome num tooltip.
 * - Um painel aberto por vez. Clicar em outro ícone troca o painel, clicar no
 *   mesmo ícone, no X ou em Esc fecha.
 * - Ao abrir um painel, a sidebar do App Shell fecha para dar espaço.
 * - Coluna e painel ficam presos abaixo do cabeçalho enquanto o conteúdo rola.
 *   A borda fica à esquerda do conjunto (junto da coluna), sem divisória entre coluna e painel.
 * - O painel tem 360px de largura padrão, entre 360px e 480px, e a pessoa
 *   expande arrastando a borda esquerda (`resizable`, padrão true).
 * - O painel pode ficar vazio: só título e botão de fechar. O conteúdo de
 *   cada painel chega em content.
 * - No celular não cabe ao lado do conteúdo: o painel vira Sheet, pelo
 *   AppSidePanel.
 * Estado do painel aberto: panel (controlado) ou defaultPanel (livre).
 * Sem painel aberto, panel é null.
 */

type AppPanelItem = {
  /** Identificador do painel, usado em panel e onPanelChange. */
  id: string
  /** Título do painel e nome do ícone no tooltip e no leitor de tela. */
  title: string
  icon: Icon
  /** Texto para leitor de tela no painel do celular. */
  description?: string
  disabled?: boolean
  /** Conteúdo do painel. Sem content, o painel abre vazio. */
  content?: React.ReactNode
}

type AppPanelLayoutProps = Omit<React.ComponentProps<"div">, "children"> & {
  panels: AppPanelItem[]
  /** Painel aberto (controlado). null é nenhum aberto. */
  panel?: string | null
  /** Painel aberto no início (não controlado). */
  defaultPanel?: string | null
  onPanelChange?: (panel: string | null) => void
  /** Fecha a sidebar do App Shell ao abrir um painel. Padrão: true. */
  collapseSidebar?: boolean
  /** Permite expandir o painel arrastando a borda esquerda. Padrão: true. */
  resizable?: boolean
  /** aria-label da coluna de ícones. */
  railLabel?: string
  closeLabel?: string
  /** Conteúdo da tela, à esquerda da coluna. */
  children?: React.ReactNode
}

function AppPanelLayout({
  panels,
  panel: panelProp,
  defaultPanel = null,
  onPanelChange,
  collapseSidebar = true,
  resizable = true,
  railLabel = "Painéis da página",
  closeLabel = "Fechar painel",
  className,
  children,
  ...props
}: AppPanelLayoutProps) {
  const { isMobile, setOpen: setSidebarOpen } = useSidebar()
  const [panelState, setPanelState] = React.useState<string | null>(defaultPanel)
  const controlled = panelProp !== undefined
  const activeId = controlled ? panelProp : panelState
  const active = panels.find((item) => item.id === activeId) ?? null
  const titleId = React.useId()
  const resize = usePanelResize(resizable)

  const changePanel = React.useCallback(
    (next: string | null) => {
      if (!controlled) setPanelState(next)
      onPanelChange?.(next)
      if (next && collapseSidebar && !isMobile) setSidebarOpen(false)
    },
    [controlled, onPanelChange, collapseSidebar, isMobile, setSidebarOpen]
  )

  // Esc fecha o painel (a Sheet do celular já faz isso sozinha).
  React.useEffect(() => {
    if (!active || isMobile) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) changePanel(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [active, isMobile, changePanel])

  return (
    <div
      data-slot="app-panel-layout"
      className={cn("flex w-full min-w-0 flex-1", className)}
      {...props}
    >
      <div data-slot="app-panel-layout-content" className="flex min-w-0 flex-1 flex-col">
        {children}
      </div>

      <div
        data-slot="app-panel-layout-side"
        // Preso abaixo do cabeçalho enquanto o conteúdo rola. A borda é só
        // do conjunto: entre a coluna e o painel não há divisória.
        className="sticky top-(--header-height) flex h-[calc(100svh-var(--header-height))] shrink-0 self-start border-l border-(--color-border-default)"
      >
        <nav
          aria-label={railLabel}
          data-slot="app-panel-layout-rail"
          className="flex w-12 shrink-0 flex-col items-center gap-1 p-2"
        >
          {panels.map((item) => {
            const PanelIcon = item.icon
            const isOpen = item.id === activeId
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={item.title}
                    aria-pressed={isOpen}
                    disabled={item.disabled}
                    className="text-(--color-foreground-muted) hover:bg-(--color-palette-neutral-light-hover) hover:text-(--color-foreground-default) active:bg-(--color-palette-neutral-light-pressed) aria-pressed:text-(--color-foreground-emphasis)"
                    onClick={() => changePanel(isOpen ? null : item.id)}
                  >
                    <PanelIcon variant={isOpen ? "solid" : "stroke"} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">{item.title}</TooltipContent>
              </Tooltip>
            )
          })}
        </nav>

        {active && !isMobile ? (
          <aside
            ref={resize.ref}
            data-slot="app-panel-layout-panel"
            aria-labelledby={titleId}
            style={resize.style}
            className={cn(
              "relative flex h-full w-(--side-panel-width) flex-col bg-(--color-background-subtle)",
              panelWidthClasses
            )}
          >
            <AppPanelResizeHandle resize={resize} />
            <header className="flex shrink-0 items-center justify-between gap-2 border-b border-(--color-border-muted) px-4 py-2">
              <h2
                id={titleId}
                className="truncate typo-sans-md-medium text-(--color-foreground-emphasis)"
              >
                {active.title}
              </h2>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={closeLabel}
                title={closeLabel}
                className="text-(--color-foreground-muted) hover:bg-(--color-palette-neutral-light-hover) hover:text-(--color-foreground-default) active:bg-(--color-palette-neutral-light-pressed)"
                onClick={() => changePanel(null)}
              >
                <Cancel01Icon />
              </Button>
            </header>
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4">
              {active.content}
            </div>
          </aside>
        ) : null}
      </div>

      {isMobile ? (
        <AppSidePanel
          open={active !== null}
          onOpenChange={(open) => {
            if (!open) changePanel(null)
          }}
          title={active?.title}
          description={active?.description}
          closeLabel={closeLabel}
        >
          {active?.content}
        </AppSidePanel>
      ) : null}
    </div>
  )
}

export { AppPanelLayout }
export type { AppPanelItem, AppPanelLayoutProps }
