"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip"

/*
 * LimitMeter - barra de consumo contra um limite (teto).
 * Mostra o que já foi usado, o valor atual e, quando passa do limite, o
 * excesso listrado em amarelo, com a marca vertical do limite.
 * - variant "full": barra de 12px, rótulo da marca acima e legenda embaixo.
 * - variant "mini": barra fina sem legenda; os números ficam no Tooltip.
 * Sem limite, não há marca nem excesso. Excesso é aviso (amarelo), nunca erro.
 * Larguras são porcentagens calculadas, por isso vão em style.
 */

type LimitMeterLabels = {
  used: string
  current: string
  excess: string
  limit: string
  total: string
  limitMark: string
}

const defaultLabels: LimitMeterLabels = {
  used: "Já usado",
  current: "Atual",
  excess: "Ultrapassado",
  limit: "Limite",
  total: "Total",
  limitMark: "Limite",
}

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })

function defaultFormat(value: number) {
  // Intl usa espaço não separável depois de R$; o guia pede espaço comum.
  return currency.format(value).replace(/ /g, " ")
}

type LimitMeterProps = {
  /** Valor já usado antes deste. */
  used: number
  /** Valor atual (desta vez). */
  current: number
  /** Limite. Sem ele, não há marca nem excesso. */
  limit?: number
  /** Formata os valores. Padrão: moeda pt-BR (R$ 1.234,56). */
  formatValue?: (value: number) => string
  /** "full" com legenda ou "mini" com Tooltip. */
  variant?: "mini" | "full"
  /** Textos da legenda e da marca. */
  labels?: Partial<LimitMeterLabels>
  className?: string
}

const stripes =
  "[background:repeating-linear-gradient(135deg,var(--color-palette-yellow-border)_0_calc(var(--spacing)*0.75),var(--color-palette-yellow-subtle-pressed)_calc(var(--spacing)*0.75)_calc(var(--spacing)*1.5))]"

function pct(value: number, scale: number) {
  if (scale <= 0) return "0%"
  return `${Math.min(100, Math.max(0, (value / scale) * 100))}%`
}

function LimitMeter({
  used,
  current,
  limit,
  formatValue = defaultFormat,
  variant = "full",
  labels: labelsProp,
  className,
}: LimitMeterProps) {
  const labels = { ...defaultLabels, ...labelsProp }
  const hasLimit = typeof limit === "number" && limit > 0
  const total = used + current
  const excess = hasLimit ? Math.max(0, total - (limit as number)) : 0
  const scale = Math.max(hasLimit ? (limit as number) : 0, total)
  const isMini = variant === "mini"

  const ariaLabel = hasLimit
    ? `${labels.total} ${formatValue(total)} de ${formatValue(limit as number)}` +
      (excess > 0 ? `, ${labels.excess.toLowerCase()} ${formatValue(excess)}` : "")
    : `${labels.total} ${formatValue(total)}`

  const bar = (
    <div
      data-slot="limit-meter-bar"
      className={cn("relative w-full", isMini ? "h-1.5" : "h-3")}
    >
      <div className="absolute inset-0 flex overflow-hidden rounded-full bg-(--color-background-muted)">
        <div className="h-full bg-(--color-palette-neutral-light-pressed)" style={{ width: pct(used, scale) }} />
        <div className="h-full bg-(--color-brand-filled)" style={{ width: pct(current, scale) }} />
      </div>
      {excess > 0 ? (
        <div
          data-slot="limit-meter-excess"
          className={cn("absolute inset-y-0 right-0 rounded-r-full", stripes)}
          style={{ left: pct(limit as number, scale) }}
        />
      ) : null}
      {hasLimit ? (
        <div
          data-slot="limit-meter-mark"
          className={cn(
            "absolute w-0.5 -translate-x-1/2 bg-(--color-foreground-default)",
            isMini ? "-inset-y-0.5" : "-top-1 -bottom-1"
          )}
          style={{ left: pct(limit as number, scale) }}
        >
          {!isMini ? (
            <span className="absolute right-full bottom-full mb-0.5 pr-1.5 whitespace-nowrap typo-sans-xs-medium text-(--color-foreground-default)">
              {labels.limitMark}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )

  if (isMini) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            data-slot="limit-meter"
            data-variant="mini"
            role="img"
            aria-label={ariaLabel}
            tabIndex={0}
            className={cn(
              "w-full rounded-full py-1 outline-none focus-visible:shadow-[0_0_0_2px_var(--color-brand-border-focus)]",
              className
            )}
          >
            {bar}
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <span className="tabular-nums">
            {hasLimit ? `${formatValue(total)} / ${formatValue(limit as number)}` : formatValue(total)}
          </span>
        </TooltipContent>
      </Tooltip>
    )
  }

  const rows: { key: string; label: string; value: number; swatch?: string; warning?: boolean }[] = [
    { key: "used", label: labels.used, value: used, swatch: "bg-(--color-palette-neutral-light-pressed)" },
    { key: "current", label: labels.current, value: current, swatch: "bg-(--color-brand-filled)" },
  ]
  if (excess > 0) {
    rows.push({
      key: "excess",
      label: labels.excess,
      value: excess,
      swatch: cn(stripes, "shadow-[inset_0_0_0_1px_var(--color-palette-yellow-border)]"),
      warning: true,
    })
  }
  if (hasLimit) rows.push({ key: "limit", label: labels.limit, value: limit as number })

  return (
    <div
      data-slot="limit-meter"
      data-variant="full"
      className={cn("flex flex-col gap-3 font-(family-name:--typography-font-sans)", className)}
    >
      <div role="img" aria-label={ariaLabel} className={cn(hasLimit && "pt-5")}>
        {bar}
      </div>
      <dl className="flex flex-col gap-2">
        {rows.map((row) => (
          <div
            key={row.key}
            data-slot={`limit-meter-${row.key}`}
            className={cn(
              "flex items-center justify-between gap-2",
              row.warning && "text-(--color-feedback-warning-foreground-default)"
            )}
          >
            <dt className="flex items-center gap-2 typo-sans-sm-regular">
              {row.swatch ? <span aria-hidden="true" className={cn("size-2.5 shrink-0 rounded-(--radius-xs)", row.swatch)} /> : null}
              <span className={cn(!row.warning && "text-(--color-foreground-muted)")}>{row.label}</span>
            </dt>
            <dd className="typo-sans-sm-medium tabular-nums">{formatValue(row.value)}</dd>
          </div>
        ))}
        <div
          data-slot="limit-meter-total"
          className="flex items-center justify-between gap-2 border-t border-(--color-border-default) pt-2"
        >
          <dt className="typo-sans-sm-regular text-(--color-foreground-muted)">{labels.total}</dt>
          <dd className="typo-sans-sm-semibold tabular-nums text-(--color-foreground-emphasis)">{formatValue(total)}</dd>
        </div>
      </dl>
    </div>
  )
}

export { LimitMeter }
export type { LimitMeterProps, LimitMeterLabels }
