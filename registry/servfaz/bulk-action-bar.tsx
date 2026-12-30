"use client"

import * as React from "react"
import { Cancel01Icon } from "@servi-ds/icons"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Separator } from "./separator"

/*
 * BulkActionBar - barra que aparece quando há linhas selecionadas numa lista
 * ou tabela: contagem à esquerda, ações em lote e o botão de limpar a
 * seleção. Some sozinha quando a contagem é zero.
 *
 * As ações são Buttons do Servi DS em tamanho sm, passados em `actions`.
 */

type BulkActionBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Quantidade de itens selecionados. Com 0 a barra não aparece. */
  count: number
  /** Ações em lote (Buttons size sm). */
  actions?: React.ReactNode
  /** Limpa a seleção. */
  onClear?: () => void
  /** Texto do botão de limpar. */
  clearLabel?: string
  /** Texto da contagem. */
  label?: (count: number) => React.ReactNode
}

function defaultLabel(count: number) {
  return count === 1 ? "1 item selecionado" : `${count} itens selecionados`
}

function BulkActionBar({
  count,
  actions,
  onClear,
  clearLabel = "Limpar seleção",
  label = defaultLabel,
  className,
  "aria-label": ariaLabel = "Ações em lote",
  ...props
}: BulkActionBarProps) {
  if (count <= 0) return null

  return (
    <div
      role="toolbar"
      aria-label={ariaLabel}
      data-slot="bulk-action-bar"
      className={cn(
        "flex min-h-12 flex-wrap items-center gap-2 rounded-(--radius-lg) border border-(--color-border-default) bg-(--color-background-subtle) px-3 py-2",
        "font-(family-name:--typography-font-sans)",
        className
      )}
      {...props}
    >
      <span
        data-slot="bulk-action-bar-count"
        aria-live="polite"
        className="typo-sans-sm-medium text-(--color-foreground-emphasis) tabular-nums"
      >
        {label(count)}
      </span>
      {actions ? (
        <>
          <Separator orientation="vertical" className="mx-1 h-5! self-center" />
          <div data-slot="bulk-action-bar-actions" className="flex flex-wrap items-center gap-2">
            {actions}
          </div>
        </>
      ) : null}
      {onClear ? (
        <Button
          data-slot="bulk-action-bar-clear"
          variant="ghost"
          size="sm"
          className="ml-auto"
          onClick={onClear}
        >
          <Cancel01Icon />
          {clearLabel}
        </Button>
      ) : null}
    </div>
  )
}

export { BulkActionBar }
export type { BulkActionBarProps }
