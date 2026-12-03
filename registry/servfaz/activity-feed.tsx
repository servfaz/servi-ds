"use client"

import * as React from "react"
import { ClockIcon, FunnelSimpleIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "./dropdown-menu"

/*
 * ActivityFeed - lista cronológica do que aconteceu num registro, com autor
 * e data. Só registro: não tem campo de comentário.
 * Cada evento tem um ícone num círculo de 32px, ligado ao próximo por uma
 * linha de 1px, e uma frase que começa por quem fez: autor em medium, papel
 * entre parênteses em muted, ação em semibold, detalhe em muted, badge
 * opcional (ex. novo status) e a data em itálico. Ex.: "Você alterou o
 * status para [Aguardando entrega]". A ação vem depois do autor, então
 * começa em minúscula. A ordem é a que vier em `items`.
 * Com `filters`, mostra um botão de filtro no topo.
 */

type ActivityFeedItem = {
  id: string
  /** Ícone Phosphor do evento. Padrão: relógio. */
  icon?: React.ReactNode
  /** Ação, em semibold, depois do autor. Começa em minúscula: "criou a solicitação". */
  action: React.ReactNode
  /** Complemento da ação, em muted. */
  detail?: React.ReactNode
  /** Quem fez. A própria pessoa aparece como "Você". */
  author?: React.ReactNode
  /** Papel ou setor de quem fez, entre parênteses. */
  role?: React.ReactNode
  /** Data exibida: "20/11/2026, 14h30" ou "há 5 minutos". */
  date: React.ReactNode
  /** Data em formato de máquina para o <time>. */
  dateTime?: string
  /** Badge depois da ação, como o novo status. */
  badge?: React.ReactNode
}

type ActivityFeedFilter = { value: string; label: string }

type ActivityFeedProps = Omit<React.ComponentProps<"div">, "children"> & {
  items: ActivityFeedItem[]
  /** Conteúdo quando não há eventos. */
  empty?: React.ReactNode
  /** Opções do filtro. Sem elas, o botão de filtro não aparece. */
  filters?: ActivityFeedFilter[]
  /** Filtro escolhido. */
  filter?: string
  onFilterChange?: (value: string) => void
  /** aria-label do botão de filtro e título do menu. */
  filterLabel?: string
}

function ActivityFeed({
  items,
  empty = "Nenhuma atividade ainda.",
  filters,
  filter,
  onFilterChange,
  filterLabel = "Filtrar atividade",
  className,
  ...props
}: ActivityFeedProps) {
  const hasFilters = Boolean(filters && filters.length > 0)

  return (
    <div
      data-slot="activity-feed"
      className={cn("flex flex-col gap-3 font-(family-name:--typography-font-sans)", className)}
      {...props}
    >
      {hasFilters ? (
        <div data-slot="activity-feed-toolbar" className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm" aria-label={filterLabel} title={filterLabel}>
                <FunnelSimpleIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{filterLabel}</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={filter} onValueChange={onFilterChange}>
                {filters!.map((option) => (
                  <DropdownMenuRadioItem key={option.value} value={option.value}>
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : null}

      {items.length === 0 ? (
        <p data-slot="activity-feed-empty" className="m-0 typo-sans-sm-regular text-(--color-foreground-muted)">
          {empty}
        </p>
      ) : (
        <ol data-slot="activity-feed-list" className="m-0 flex list-none flex-col p-0">
          {items.map((item, index) => {
            const isLast = index === items.length - 1
            return (
              <li
                key={item.id}
                data-slot="activity-feed-item"
                className={cn("relative flex items-start gap-3", !isLast && "pb-5")}
              >
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-9 bottom-1 left-4 w-px -translate-x-1/2 bg-(--color-border-default)"
                  />
                ) : null}
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-(--color-border-default) bg-(--color-background-subtle) text-(--color-foreground-muted) [&_svg]:size-4"
                >
                  {item.icon ?? <ClockIcon />}
                </span>
                <p className="m-0 min-w-0 pt-1.5 typo-sans-sm-regular text-(--color-foreground-muted) [overflow-wrap:anywhere]">
                  {item.author ? (
                    <>
                      <span className="font-medium text-(--color-foreground-default)">{item.author}</span>
                      {item.role ? <> ({item.role})</> : null}{" "}
                    </>
                  ) : null}
                  <span className="font-semibold text-(--color-foreground-default)">{item.action}</span>
                  {item.detail ? <> {item.detail}</> : null}
                  {item.badge ? <> <span className="inline-flex align-middle">{item.badge}</span></> : null}{" "}
                  <time dateTime={item.dateTime} className="typo-sans-xs-regular whitespace-nowrap italic">
                    {item.date}
                  </time>
                </p>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { ActivityFeed }
export type { ActivityFeedProps, ActivityFeedItem, ActivityFeedFilter }
