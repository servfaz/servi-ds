"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "./avatar"

/*
 * Profile - cartão da pessoa logada, espelho do "Profile" do Figma
 * ([SDS] Components, página Profile): banner, avatar xl com indicador de
 * status, nome, e-mail e o slot de ações no rodapé.
 * - name e email são texto.
 * - actions é o slot do rodapé: itens de menu (SidebarMenuButton dentro de um
 *   SidebarMenu), como tema e sair da conta. Sem actions, o rodapé não aparece.
 * - O banner usa a imagem de bannerSrc; sem imagem, fica em brand/filled.
 * - O avatar usa avatarSrc; sem foto, mostra as iniciais do nome.
 * - O indicador de status (showBadge) vem ligado, como no Avatar do Figma, e
 *   badgeLabel é o texto dele para leitor de tela.
 * 280px de largura, fundo background/muted, borda border/default, raio xl e
 * sombra lg. O avatar sai 36px do banner e leva anel de 4px em background/muted.
 */

type ProfileProps = React.ComponentProps<"section"> & {
  name: string
  /** E-mail da pessoa. Sem e-mail, só o nome aparece. */
  email?: string
  /** Foto da pessoa. Sem foto, o avatar mostra as iniciais do nome. */
  avatarSrc?: string
  /** Imagem do banner. Sem imagem, o banner fica na cor da marca. */
  bannerSrc?: string
  /** Mostra o indicador de status no avatar. */
  showBadge?: boolean
  /** Texto do indicador de status para leitor de tela. */
  badgeLabel?: string
  /** Slot do rodapé: itens de menu da conta. */
  actions?: React.ReactNode
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => Array.from(part)[0]?.toUpperCase() ?? "")
    .join("")
}

function Profile({
  name,
  email,
  avatarSrc,
  bannerSrc,
  showBadge = true,
  badgeLabel = "Ativo",
  actions,
  className,
  ...props
}: ProfileProps) {
  const nameId = React.useId()

  return (
    <section
      data-slot="profile"
      aria-labelledby={nameId}
      className={cn(
        "flex w-70 flex-col overflow-hidden rounded-(--radius-xl) border border-(--color-border-default) bg-(--color-background-muted) shadow-lg",
        className
      )}
      {...props}
    >
      <div data-slot="profile-banner" className="relative h-20 shrink-0 bg-(--color-brand-filled)">
        {bannerSrc ? <img src={bannerSrc} alt="" className="size-full object-cover" /> : null}
        <div data-slot="profile-avatar" className="absolute top-11 left-3 size-18">
          <Avatar size="xl" className="border-4 border-(--color-background-muted)">
            {avatarSrc ? <AvatarImage src={avatarSrc} alt="" /> : null}
            <AvatarFallback className="bg-(--color-brand-filled) text-(--color-brand-foreground-on-filled)">
              {initials(name)}
            </AvatarFallback>
          </Avatar>
          {showBadge ? (
            <span
              data-slot="profile-badge"
              className="absolute right-1 bottom-1 size-3 rounded-full bg-(--color-brand-foreground-default) ring-4 ring-(--color-background-muted)"
            >
              <span className="sr-only">{badgeLabel}</span>
            </span>
          ) : null}
        </div>
      </div>

      <div
        data-slot="profile-details"
        className={cn("flex flex-col px-4 pt-10", actions ? "pb-2" : "pb-4")}
      >
        <p id={nameId} className="truncate typo-sans-md-semibold text-(--color-foreground-emphasis)">
          {name}
        </p>
        {email ? (
          <p className="truncate typo-sans-xs-regular text-(--color-foreground-default)">{email}</p>
        ) : null}
      </div>

      {actions ? (
        <div data-slot="profile-footer" className="flex flex-col gap-3 px-4 pt-2 pb-4">
          <div
            data-slot="profile-actions"
            className="flex flex-col gap-1 rounded-(--radius-sm) bg-(--color-background-default)"
          >
            {actions}
          </div>
        </div>
      ) : null}
    </section>
  )
}

export { Profile }
export type { ProfileProps }
