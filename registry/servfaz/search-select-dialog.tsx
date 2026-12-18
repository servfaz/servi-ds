"use client"

import * as React from "react"
import { MagnifyingGlassIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { Badge } from "./badge"
import { Button } from "./button"
import { Checkbox } from "./checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./dialog"
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group"

/*
 * SearchSelectDialog - modal de busca com seleção múltipla. Cada linha tem
 * checkbox, mídia (imagem ou ícone), conteúdo e um espaço à direita (preço,
 * quantidade). Itens que já estão no destino (`present`) vão para o fim,
 * esmaecidos, com um badge e sem seleção. O rodapé mostra a contagem e a
 * ação de confirmar, desativada sem seleção.
 *
 * Cabeçalho e rodapé ficam fixos; só a lista rola. O modal nunca passa da
 * altura da tela.
 */

type SearchSelectItem = {
  value: string
  /** Textos extras para a busca (nome, código, categoria). */
  keywords?: string[]
  /** Item que já está no destino: vai para o fim, sem seleção. */
  present?: boolean
  disabled?: boolean
}

type SearchSelectRender = {
  media?: React.ReactNode
  content: React.ReactNode
  end?: React.ReactNode
}

type SearchSelectDialogProps<T extends SearchSelectItem> = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  title: React.ReactNode
  description?: React.ReactNode
  items: T[]
  renderItem: (item: T, state: { selected: boolean; present: boolean }) => SearchSelectRender
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (values: string[]) => void
  onConfirm: (values: string[]) => void
  confirmLabel?: string | ((count: number) => string)
  cancelLabel?: string
  searchPlaceholder?: string
  searchLabel?: string
  query?: string
  onQueryChange?: (query: string) => void
  filter?: (item: T, query: string) => boolean
  presentBadge?: React.ReactNode
  empty?: React.ReactNode
  countLabel?: (count: number) => React.ReactNode
  className?: string
}

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
}

function defaultFilter(item: SearchSelectItem, query: string) {
  const q = normalize(query)
  if (!q) return true
  return [item.value, ...(item.keywords ?? [])].some((text) => normalize(text).includes(q))
}

function defaultConfirmLabel(count: number) {
  return count === 1 ? "Adicionar 1 item" : `Adicionar ${count} itens`
}

function defaultCountLabel(count: number) {
  if (count === 0) return "Nenhum item selecionado"
  return count === 1 ? "1 item selecionado" : `${count} itens selecionados`
}

function SearchSelectDialog<T extends SearchSelectItem>({
  open,
  onOpenChange,
  title,
  description,
  items,
  renderItem,
  selected: selectedProp,
  defaultSelected = [],
  onSelectedChange,
  onConfirm,
  confirmLabel = defaultConfirmLabel,
  cancelLabel = "Cancelar",
  searchPlaceholder = "Buscar...",
  searchLabel = "Buscar",
  query: queryProp,
  onQueryChange,
  filter = defaultFilter,
  presentBadge = (
    <Badge variant="outline" color="neutral">
      Já adicionado
    </Badge>
  ),
  empty = "Nenhum resultado encontrado.",
  countLabel = defaultCountLabel,
  className,
}: SearchSelectDialogProps<T>) {
  const baseId = React.useId()
  const [selectedState, setSelectedState] = React.useState<string[]>(defaultSelected)
  const selected = selectedProp ?? selectedState
  const [queryState, setQueryState] = React.useState("")
  const query = queryProp ?? queryState

  const setSelected = (values: string[]) => {
    if (selectedProp === undefined) setSelectedState(values)
    onSelectedChange?.(values)
  }

  const setQuery = (value: string) => {
    if (queryProp === undefined) setQueryState(value)
    onQueryChange?.(value)
  }

  const toggle = (value: string) => {
    setSelected(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value])
  }

  const visible = React.useMemo(() => {
    const matches = items.filter((item) => filter(item, query))
    return [...matches.filter((item) => !item.present), ...matches.filter((item) => item.present)]
  }, [items, filter, query])

  const count = selected.length
  const confirmText = typeof confirmLabel === "function" ? confirmLabel(count) : confirmLabel

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-slot="search-select-dialog"
        className={cn(
          "flex max-h-[calc(100dvh-3rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl",
          className
        )}
      >
        <DialogHeader className="gap-3 px-6 pt-6 pb-4">
          <div className="flex flex-col gap-1 pr-6">
            <DialogTitle>{title}</DialogTitle>
            {description ? <DialogDescription>{description}</DialogDescription> : null}
          </div>
          <InputGroup>
            <InputGroupAddon>
              <MagnifyingGlassIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              value={query}
              placeholder={searchPlaceholder}
              aria-label={searchLabel}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </InputGroup>
        </DialogHeader>

        <div
          data-slot="search-select-dialog-list"
          className="min-h-0 flex-1 overflow-y-auto border-y border-(--color-border-muted)"
        >
          {visible.length === 0 ? (
            <div className="px-6 py-10 text-center typo-sans-sm-regular text-(--color-foreground-muted)">
              {empty}
            </div>
          ) : (
            <ul className="m-0 flex list-none flex-col p-0">
              {visible.map((item) => {
                const present = Boolean(item.present)
                const isSelected = selected.includes(item.value)
                const locked = present || Boolean(item.disabled)
                const labelId = `${baseId}-${item.value}`
                const { media, content, end } = renderItem(item, { selected: isSelected, present })

                return (
                  <li
                    key={item.value}
                    data-slot="search-select-dialog-item"
                    data-present={present || undefined}
                    data-selected={isSelected || undefined}
                    onClick={() => {
                      if (!locked) toggle(item.value)
                    }}
                    className={cn(
                      "flex items-center gap-3 border-b border-(--color-border-muted) px-6 py-3 last:border-b-0",
                      locked ? "cursor-default" : "cursor-pointer hover:bg-(--color-palette-neutral-light)",
                      isSelected && "bg-(--color-brand-light)",
                      present && "opacity-60"
                    )}
                  >
                    <Checkbox
                      checked={isSelected}
                      disabled={locked}
                      aria-labelledby={labelId}
                      onClick={(event) => event.stopPropagation()}
                      onCheckedChange={() => toggle(item.value)}
                    />
                    {media ? <div className="flex shrink-0 items-center">{media}</div> : null}
                    <div id={labelId} className="flex min-w-0 flex-1 flex-col gap-0.5 typo-sans-sm-regular">
                      {content}
                    </div>
                    {present ? <div className="shrink-0">{presentBadge}</div> : null}
                    {end ? (
                      <div
                        data-slot="search-select-dialog-end"
                        className="flex shrink-0 items-center"
                        onClick={(event) => event.stopPropagation()}
                      >
                        {end}
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <DialogFooter className="items-center gap-3 px-6 py-4 sm:justify-between">
          <span
            data-slot="search-select-dialog-count"
            aria-live="polite"
            className="typo-sans-sm-regular text-(--color-foreground-muted) tabular-nums"
          >
            {countLabel(count)}
          </span>
          <div className="flex flex-col-reverse gap-2 sm:flex-row">
            <DialogClose asChild>
              <Button variant="outline">{cancelLabel}</Button>
            </DialogClose>
            <Button disabled={count === 0} onClick={() => onConfirm(selected)}>
              {confirmText}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { SearchSelectDialog }
export type { SearchSelectDialogProps, SearchSelectItem, SearchSelectRender }
