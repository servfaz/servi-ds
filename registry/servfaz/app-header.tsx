"use client"

import * as React from "react"
import { Notification01Icon, Robot01Icon, Search01Icon } from "@servi-ds/icons"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
import { Button } from "./button"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { Profile } from "./profile"
import { SearchBar, type SearchBarProps } from "./search-bar"
import { SidebarTrigger } from "./sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip"
import { AppLauncher, type AppLauncherApp } from "./app-launcher"
import type { AppLinkComponent } from "./app-sidebar"

/*
 * AppHeader - espelho do "App Header" do Figma ([SDS] Components, página App
 * Shell). Fica fora do painel e por cima das sidebars, no modelo do GitLab:
 * logo e nome do sistema à esquerda; busca e botão "Chat com GAIA" no centro;
 * notificações, hub de aplicações (modelo do Google) e avatar à direita.
 * O logo e o nome do sistema levam à página inicial (`brand.url`, padrão `/`).
 * O chat e as notificações abrem o AppSidePanel (bloco da direita).
 * Fundo background/muted, 56px de altura (--header-height, definida no
 * AppShell), padding de 12px à esquerda e 16px à direita. Logo de 32px, busca
 * de 40px e botões de ação (chat, notificações, hub) e avatar de 40px; os
 * botões são Button ghost icon-lg.
 * O avatar abre o Profile em um Popover, com nome, e-mail e as ações da conta
 * (prop `accountActions`, como tema e sair da conta).
 */

type AppHeaderBrand = {
  name: string
  /** Página inicial do sistema, aberta ao clicar no logo e no nome. Padrão: `/`. */
  url?: string
  /** Logo do sistema (24px). Sem logo, mostra as iniciais do nome. */
  logo?: React.ReactNode
}

type AppHeaderUser = {
  name: string
  /** Imagem do avatar. Sem imagem, mostra as iniciais. */
  avatar?: React.ReactNode
  /** E-mail mostrado no Profile. */
  email?: string
  /** Foto do avatar no Profile. Sem foto, mostra as iniciais. */
  avatarSrc?: string
  /** Imagem do banner do Profile. Sem imagem, o banner fica na cor da marca. */
  bannerSrc?: string
}

type AppHeaderProps = React.ComponentProps<"header"> & {
  brand: AppHeaderBrand
  /** Componente de link do logo, como o `Link` do Next.js. Padrão: `a`. */
  linkComponent?: AppLinkComponent
  /** Chamado ao clicar no logo ou no nome do sistema, que levam à página inicial. */
  onBrandClick?: React.MouseEventHandler<HTMLAnchorElement>
  /** Nome acessível do link da marca. */
  homeLabel?: string
  /** Props repassadas ao Search Bar. */
  search?: SearchBarProps
  showSearch?: boolean
  /** No celular a barra de busca não cabe: vira um botão que chama esta função. */
  onMobileSearchClick?: React.MouseEventHandler<HTMLButtonElement>
  searchLabel?: string
  /** Mostra o botão de chat com a IA (Gaia) ao lado da busca. */
  showAi?: boolean
  aiLabel?: string
  aiIcon?: React.ReactNode
  onAiClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Painel do chat aberto: o botão fica pressionado. */
  aiActive?: boolean
  notifications?: number
  notificationsLabel?: string
  onNotificationsClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Painel de notificações aberto: o botão fica pressionado. */
  notificationsActive?: boolean
  /** Outros sistemas no hub de aplicações. Sem a prop, o hub não aparece. */
  apps?: AppLauncherApp[]
  appsLabel?: string
  user: AppHeaderUser
  accountLabel?: string
  /** Ações da conta no rodapé do Profile: SidebarMenuButton dentro de um SidebarMenu. */
  accountActions?: React.ReactNode
  onAccountClick?: React.MouseEventHandler<HTMLButtonElement>
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ""
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ""
  return (first + last).toUpperCase()
}

// Ações de ícone do cabeçalho: ghost com ícone neutro e hover neutro.
const headerAction =
  "text-(--color-foreground-default) hover:bg-(--color-palette-neutral-light-hover) active:bg-(--color-palette-neutral-light-pressed)"

function AppHeader({
  className,
  brand,
  linkComponent: LinkComponent = "a",
  onBrandClick,
  homeLabel = "Ir para o início",
  search,
  showSearch = true,
  onMobileSearchClick,
  searchLabel = "Buscar",
  showAi = true,
  aiLabel = "Chat com GAIA",
  aiIcon,
  onAiClick,
  aiActive = false,
  notifications = 0,
  notificationsLabel = "Notificações",
  onNotificationsClick,
  notificationsActive = false,
  apps,
  appsLabel,
  user,
  accountLabel = "Abrir menu da conta",
  accountActions,
  onAccountClick,
  ...props
}: AppHeaderProps) {
  const notificationsText =
    notifications > 0
      ? `${notificationsLabel}: ${notifications} não lidas`
      : notificationsLabel

  return (
    <header
      data-slot="app-header"
      className={cn(
        "sticky top-0 z-50 flex h-(--header-height) w-full shrink-0 items-center gap-4 bg-(--color-background-muted) pr-4 pl-3",
        className
      )}
      {...props}
    >
      {/* No celular a Sidebar vira Sheet e abre por este botão. */}
      <SidebarTrigger className="md:hidden" />

      <LinkComponent
        href={brand.url ?? "/"}
        aria-label={`${homeLabel}: ${brand.name}`}
        onClick={onBrandClick}
        data-slot="app-header-brand"
        className="flex shrink-0 items-center gap-1.5 rounded-(--radius-lg) outline-none focus-visible:shadow-[0_0_0_2px_var(--color-brand-border-focus)]"
      >
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-(--radius-md) bg-(--color-brand-filled) typo-sans-xs-bold text-(--color-brand-foreground-on-filled)"
        >
          {brand.logo ?? initials(brand.name)}
        </span>
        <span className="hidden typo-sans-md-semibold text-(--color-foreground-emphasis) lg:inline">
          {brand.name}
        </span>
      </LinkComponent>

      <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 sm:flex">
        {showSearch ? (
          <SearchBar
            {...search}
            className={cn("max-w-80", search?.className)}
          />
        ) : null}
        {showAi ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label={aiLabel}
                data-slot="app-header-ai"
                aria-expanded={aiActive}
                data-active={aiActive || undefined}
                className={cn("data-active:bg-(--color-palette-neutral-light-pressed)", headerAction)}
                onClick={onAiClick}
              >
                {aiIcon ?? <Robot01Icon variant="solid" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{aiLabel}</TooltipContent>
          </Tooltip>
        ) : null}
      </div>
      <div className="flex-1 sm:hidden" />

      {/* Ações à direita nunca encolhem: quem diminui é a busca. */}
      <div className="flex shrink-0 items-center gap-2">
        {showSearch ? (
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={searchLabel}
            title={searchLabel}
            className={cn("sm:hidden", headerAction)}
            onClick={onMobileSearchClick}
          >
            <Search01Icon />
          </Button>
        ) : null}
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label={notificationsText}
          title={notificationsText}
          data-slot="app-header-notifications"
          aria-expanded={notificationsActive}
          data-active={notificationsActive || undefined}
          className={cn("relative data-active:bg-(--color-palette-neutral-light-pressed)", headerAction)}
          onClick={onNotificationsClick}
        >
          <Notification01Icon />
          {notifications > 0 ? (
            <span
              aria-hidden
              className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-(--color-feedback-danger-filled) px-1 typo-sans-xs-medium text-(--color-feedback-danger-foreground-on-filled) ring-2 ring-(--color-border-muted)"
            >
              {notifications > 9 ? "9+" : notifications}
            </span>
          ) : null}
        </Button>

        {apps && apps.length > 0 ? (
          <AppLauncher apps={apps} label={appsLabel} />
        ) : null}

        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              data-slot="app-header-account"
              aria-label={`${accountLabel}: ${user.name}`}
              title={user.name}
              className="shrink-0 rounded-full outline-none focus-visible:shadow-[0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]"
              onClick={onAccountClick}
            >
              <Avatar size="default" className="border border-(--color-border-default)">
                {user.avatarSrc ? <AvatarImage src={user.avatarSrc} alt="" /> : null}
                <AvatarFallback className="bg-(--color-brand-filled) text-(--color-brand-foreground-on-filled)">
                  {user.avatar ?? initials(user.name)}
                </AvatarFallback>
              </Avatar>
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            sideOffset={8}
            data-slot="app-header-profile"
            className="w-auto overflow-visible border-0 bg-transparent p-0 shadow-none"
          >
            <Profile
              name={user.name}
              email={user.email}
              avatarSrc={user.avatarSrc}
              bannerSrc={user.bannerSrc}
              actions={accountActions}
            />
          </PopoverContent>
        </Popover>
      </div>
    </header>
  )
}

export { AppHeader }
export type { AppHeaderProps, AppHeaderUser, AppHeaderBrand }
