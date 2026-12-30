"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { SidebarInset, SidebarProvider } from "./sidebar"
import { AppHeader, type AppHeaderBrand, type AppHeaderUser } from "./app-header"
import type { AppLauncherApp } from "./app-launcher"
import { AppSidePanel } from "./app-side-panel"
import {
  AppRail,
  AppSidebar,
  isPathActive,
  type AppLinkComponent,
  type AppModule,
  type AppSidebarItem,
} from "./app-sidebar"
import type { SearchBarProps } from "./search-bar"

/*
 * AppShell - estrutura das telas logadas, espelho do "App Shell" do Figma
 * ([SDS] Components, página App Shell): cabeçalho por cima (modelo do
 * GitLab), rail fixo com os módulos e sidebar aberta com as funcionalidades
 * do módulo (modelo do ClickUp), o painel de conteúdo em background/default
 * e o bloco da direita, que abre pelo chat com a IA ou pelas notificações.
 *
 * O sistema usa o AppShell no layout das telas logadas e passa por props o
 * que é dele (marca, usuário, módulos, menus, rotas, conteúdo dos painéis).
 * Não edita este arquivo: assim cada atualização do Servi DS chega inteira.
 *
 * Variantes do Figma (propriedade `side panel`) e como chegam no código:
 * - none: sem painel lateral. O AppShell com `panel` fechado.
 * - card: painel em card à direita do conteúdo. O AppShell com `panel`
 *   aberto (AppSidePanel), pelo chat com a IA ou pelas notificações.
 * - rail: painel acoplado com a coluna de ícones. O AppPanelLayout, dentro
 *   do conteúdo do AppShell.
 * Slots do Figma: `inset` é o `children` do AppShell, `side-panel` é o
 * `content` de cada painel e `rail` é a lista `panels` do AppPanelLayout.
 *
 * Ao clicar num módulo do rail, o primeiro item disponível da sidebar já vem
 * selecionado (e `onModuleSelect` recebe esse item para o sistema navegar).
 * Sem painel aberto, o conteúdo tem 8px de respiro à direita, borda e canto
 * superior direito arredondado de 12px (`flush` desliga, para o rail).
 *
 * Medidas do layout (pendentes de variável): cabeçalho 56px, rail 56px,
 * sidebar 256px, bloco da direita 352px.
 */

type AppShellPanelName = "ai" | "notifications"

type AppShellPanel = {
  title?: string
  /** Texto para leitor de tela. */
  description?: string
  /** Conteúdo do painel, como o chat ou a lista de notificações. */
  content?: React.ReactNode
}

type AppShellProps = {
  children?: React.ReactNode
  className?: string
  brand: AppHeaderBrand
  user: AppHeaderUser
  /** Módulos do sistema no rail, em grupos separados por divisor. */
  modules: AppModule[][]
  /** Módulos no pé do rail, como Configurações. */
  railFooter?: AppModule[]
  /** Itens fixos no rodapé da sidebar aberta, como Configurações. */
  sidebarFooter?: AppSidebarItem[]
  /** Título do módulo ativo. Sem a prop, o AppShell controla a troca de módulo. */
  activeModule?: string
  /**
   * Chamado ao clicar num módulo do rail. `firstItem` é o primeiro item
   * disponível da sidebar do módulo, que já fica selecionado: use a `url` dele
   * para navegar.
   */
  onModuleSelect?: (module: AppModule, firstItem?: AppSidebarItem) => void
  /** Rota atual (ex.: `usePathname()` do Next.js): marca o item e o módulo ativos. */
  currentPath?: string
  /** Componente de link, como o `Link` do Next.js. Padrão: `a`. */
  linkComponent?: AppLinkComponent
  /** Outros sistemas no hub de aplicações. Sem a prop, o hub não aparece. */
  apps?: AppLauncherApp[]
  /** Props repassadas ao Search Bar do cabeçalho. */
  search?: SearchBarProps
  showSearch?: boolean
  onMobileSearchClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Número de notificações não lidas. */
  notifications?: number
  /** Painel do chat com a IA. `false` esconde o botão. */
  aiPanel?: AppShellPanel | false
  /** Painel de notificações. */
  notificationsPanel?: AppShellPanel
  /** Painel aberto (controlado). */
  panel?: AppShellPanelName | null
  /** Painel aberto ao carregar (não controlado). */
  defaultPanel?: AppShellPanelName | null
  onPanelChange?: (panel: AppShellPanelName | null) => void
  onAccountClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Ações da conta no Profile aberto pelo avatar do cabeçalho. */
  accountActions?: React.ReactNode
  /**
   * Conteúdo encostado na borda direita da tela, sem respiro nem canto
   * arredondado. Para telas com AppPanelLayout (`side panel=rail` do Figma).
   */
  flush?: boolean
  /** Texto dos itens indisponíveis na sidebar. */
  soonLabel?: string
}

const defaultPanels: Record<AppShellPanelName, Required<Pick<AppShellPanel, "title">>> = {
  ai: { title: "Chat com GAIA" },
  notifications: { title: "Notificações" },
}

/** Módulo que contém a rota atual; sem rota, o primeiro marcado ou o primeiro da lista. */
/** Primeiro item da sidebar do módulo que não está indisponível. */
function firstAvailableItem(module: AppModule) {
  for (const group of module.groups ?? []) {
    const item = group.items.find((candidate) => !candidate.disabled)
    if (item) return item
  }
  return undefined
}

function findActiveModule(modules: AppModule[], currentPath?: string) {
  return (
    modules.find((module) =>
      module.groups?.some((group) => group.items.some((item) => isPathActive(item.url, currentPath)))
    ) ??
    modules.find((module) => module.isActive) ??
    modules.find((module) => module.groups?.length) ??
    modules[0]
  )
}

function AppShell({
  children,
  className,
  brand,
  user,
  modules,
  railFooter = [],
  sidebarFooter,
  activeModule,
  onModuleSelect,
  currentPath,
  linkComponent,
  apps,
  search,
  showSearch,
  onMobileSearchClick,
  notifications = 0,
  aiPanel = {},
  notificationsPanel = {},
  panel: panelProp,
  defaultPanel = null,
  onPanelChange,
  onAccountClick,
  accountActions,
  flush = false,
  soonLabel,
}: AppShellProps) {
  const allModules = React.useMemo(() => [...modules.flat(), ...railFooter], [modules, railFooter])

  // Módulo selecionado: controlado por `activeModule` ou pelo próprio AppShell.
  const [selectedTitle, setSelectedTitle] = React.useState<string | undefined>()
  const routeModule = findActiveModule(allModules, currentPath)
  const activeTitle = activeModule ?? selectedTitle ?? routeModule?.title
  const current = allModules.find((module) => module.title === activeTitle) ?? routeModule

  // A rota mudou: a sidebar volta a mostrar o módulo da rota.
  React.useEffect(() => {
    setSelectedTitle(undefined)
  }, [currentPath])

  // Ao clicar num módulo, o primeiro item disponível da sidebar já vem
  // selecionado. Vale até a rota mudar.
  const [picked, setPicked] = React.useState<{ module: string; item: string } | null>(null)
  React.useEffect(() => {
    setPicked(null)
  }, [currentPath])

  function selectModule(module: AppModule) {
    if (module.disabled) return
    if (activeModule === undefined) setSelectedTitle(module.title)
    const firstItem = firstAvailableItem(module)
    setPicked(firstItem ? { module: module.title, item: firstItem.title } : null)
    onModuleSelect?.(module, firstItem)
  }

  // Logo e nome do sistema levam à página inicial: a sidebar volta ao módulo da rota.
  function goHome() {
    setSelectedTitle(undefined)
    setPicked(null)
  }

  const withPickedItem = (module: AppModule): AppModule =>
    picked && picked.module === module.title && module.groups
      ? {
          ...module,
          groups: module.groups.map((group) => ({
            ...group,
            items: group.items.map((item) => ({ ...item, isActive: item.title === picked.item })),
          })),
        }
      : module

  const markActive = (module: AppModule): AppModule => ({
    ...withPickedItem(module),
    isActive: module.title === current?.title,
  })

  // Painel da direita: controlado por `panel` ou pelo próprio AppShell.
  const [panelState, setPanelState] = React.useState<AppShellPanelName | null>(defaultPanel)
  const panel = panelProp !== undefined ? panelProp : panelState
  const setPanel = React.useCallback(
    (next: AppShellPanelName | null) => {
      if (panelProp === undefined) setPanelState(next)
      onPanelChange?.(next)
    },
    [panelProp, onPanelChange]
  )
  // O mesmo botão abre e fecha; o outro botão troca o conteúdo do painel.
  const togglePanel = (next: AppShellPanelName) => setPanel(panel === next ? null : next)
  const closePanel = React.useCallback(
    (open: boolean) => {
      if (!open) setPanel(null)
    },
    [setPanel]
  )

  const panels: Record<AppShellPanelName, AppShellPanel> = {
    ai: { ...defaultPanels.ai, ...(aiPanel || {}) },
    notifications: { ...defaultPanels.notifications, ...notificationsPanel },
  }
  const openPanel = panel && !(panel === "ai" && aiPanel === false) ? panels[panel] : null

  return (
    <div
      data-slot="app-shell"
      className={cn(
        "[--header-height:calc(var(--spacing)*14)] [--rail-width:calc(var(--spacing)*14)] [--side-panel-width:calc(var(--spacing)*90)] [--side-panel-min-width:calc(var(--spacing)*90)] [--side-panel-max-width:calc(var(--spacing)*120)]",
        className
      )}
    >
      <SidebarProvider
        className="flex flex-col bg-(--color-background-muted)"
        style={{ "--sidebar-width": "16rem" } as React.CSSProperties}
      >
        <AppHeader
          brand={brand}
          user={user}
          linkComponent={linkComponent}
          onBrandClick={goHome}
          apps={apps}
          search={search}
          showSearch={showSearch}
          onMobileSearchClick={onMobileSearchClick}
          notifications={notifications}
          showAi={aiPanel !== false}
          aiLabel={panels.ai.title}
          aiActive={panel === "ai"}
          onAiClick={() => togglePanel("ai")}
          notificationsLabel={panels.notifications.title}
          notificationsActive={panel === "notifications"}
          onNotificationsClick={() => togglePanel("notifications")}
          onAccountClick={onAccountClick}
          accountActions={accountActions}
        />
        <div className={cn("flex flex-1", !flush && !openPanel && "md:pr-2")}>
          <AppRail
            modules={modules.map((group) => group.map(markActive))}
            footer={railFooter.map(markActive)}
            onModuleSelect={selectModule}
          />
          <AppSidebar
            title={current?.title ?? ""}
            groups={current ? withPickedItem(current).groups ?? [] : []}
            footer={sidebarFooter}
            currentPath={currentPath}
            linkComponent={linkComponent}
            mobileModules={allModules.map(markActive)}
            onModuleSelect={selectModule}
            soonLabel={soonLabel}
          />
          {/* min-w-0: a página nunca passa da largura da tela; quem rola é o conteúdo. */}
          <SidebarInset
            className={cn(
              "min-w-0 border-t border-(--color-border-default) peer-data-[state=collapsed]:rounded-tl-(--radius-xl) peer-data-[state=collapsed]:border-l",
              // Como no Figma (`side panel=none` e `card`), o conteúdo fecha a borda
              // à direita e arredonda o canto, com 8px de respiro até a tela.
              !flush && "md:rounded-tr-(--radius-xl) md:border-r"
            )}
          >
            {children}
          </SidebarInset>
          <AppSidePanel
            open={openPanel !== null}
            onOpenChange={closePanel}
            title={openPanel?.title ?? ""}
            description={openPanel?.description}
          >
            {openPanel?.content}
          </AppSidePanel>
        </div>
      </SidebarProvider>
    </div>
  )
}

export { AppShell }
export type { AppShellProps, AppShellPanel, AppShellPanelName }
export type {
  AppModule,
  AppSidebarGroup,
  AppSidebarItem,
  AppLinkComponent,
} from "./app-sidebar"
export type { AppHeaderBrand, AppHeaderUser } from "./app-header"
export type { AppLauncherApp } from "./app-launcher"
