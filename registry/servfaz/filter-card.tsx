"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * FilterCard - card de indicador que também filtra a lista abaixo dele.
 * Visual do Card (raio xl, borda default, sombra xs) num <button> com
 * aria-pressed: clicar marca o filtro, clicar de novo limpa.
 * Layout: rótulo em cima à esquerda, ícone à direita, número em destaque e
 * uma linha de apoio (prazo, próximo passo).
 * Pressionado: borda e anel interno na cor da marca.
 */

type FilterCardProps = Omit<React.ComponentProps<"button">, "value"> & {
  /** Rótulo do indicador. */
  label: React.ReactNode
  /** Número ou valor em destaque. */
  value: React.ReactNode
  /** Linha de apoio embaixo do número. */
  hint?: React.ReactNode
  /** Ícone do Servi Icons no canto superior direito (24px). */
  icon?: React.ReactNode
  /** Estado controlado do filtro. */
  pressed?: boolean
  /** Estado inicial quando não controlado. */
  defaultPressed?: boolean
  /** Chamado ao alternar o filtro. */
  onPressedChange?: (pressed: boolean) => void
}

function FilterCard({
  label,
  value,
  hint,
  icon,
  pressed: pressedProp,
  defaultPressed = false,
  onPressedChange,
  className,
  onClick,
  type = "button",
  ...props
}: FilterCardProps) {
  const [pressedState, setPressedState] = React.useState(defaultPressed)
  const pressed = pressedProp ?? pressedState

  return (
    <button
      type={type}
      data-slot="filter-card"
      data-state={pressed ? "on" : "off"}
      aria-pressed={pressed}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const next = !pressed
        if (pressedProp === undefined) setPressedState(next)
        onPressedChange?.(next)
      }}
      className={cn(
        "flex w-full cursor-pointer flex-col gap-1 rounded-(--radius-xl) border border-(--color-border-default) bg-(--color-background-default) p-4 text-left shadow-xs",
        "font-(family-name:--typography-font-sans)",
        "transition-[border-color,box-shadow] duration-150 outline-none",
        "hover:border-(--color-foreground-muted)",
        "aria-pressed:border-(--color-brand-filled) aria-pressed:shadow-[inset_0_0_0_1px_var(--color-brand-filled)] aria-pressed:hover:border-(--color-brand-filled)",
        "focus-visible:shadow-[0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]",
        "disabled:cursor-not-allowed disabled:bg-(--color-background-muted) disabled:hover:border-(--color-border-default)",
        className
      )}
      {...props}
    >
      <span className="flex w-full items-start justify-between gap-2">
        <span data-slot="filter-card-label" className="typo-sans-sm-regular text-(--color-foreground-muted)">
          {label}
        </span>
        {icon ? (
          <span
            data-slot="filter-card-icon"
            aria-hidden="true"
            className="flex shrink-0 text-(--color-foreground-muted) [&_svg]:size-6 [&_svg]:shrink-0"
          >
            {icon}
          </span>
        ) : null}
      </span>
      <span
        data-slot="filter-card-value"
        className="typo-sans-xl-semibold text-(--color-foreground-emphasis) tabular-nums"
      >
        {value}
      </span>
      {hint ? (
        <span data-slot="filter-card-hint" className="typo-sans-xs-regular text-(--color-foreground-muted)">
          {hint}
        </span>
      ) : null}
    </button>
  )
}

export { FilterCard }
export type { FilterCardProps }
