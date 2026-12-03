"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Input, type InputProps } from "./input"

/*
 * Quantity Input - campo de quantidade montado sobre o Input do Servi DS.
 * É texto com teclado numérico (inputMode numeric), sem as setas de aumentar
 * e diminuir: só aceita dígitos, ao digitar e ao colar. Valor alinhado à
 * direita, com números tabulares, para alinhar em coluna de tabela.
 * Seta para cima e para baixo no teclado somam e subtraem 1. Ao sair do
 * campo, o valor fica preso entre min e max. Campo vazio vale null.
 * size "sm" (32px) é para uso dentro de tabela.
 * Nasceu no código (tabelas de itens do SistLog); Figma depois.
 */

type QuantityInputProps = Omit<
  InputProps,
  "value" | "defaultValue" | "onChange" | "type" | "variant" | "label" | "optional" | "optionalText" | "size" | "min" | "max"
> & {
  /** Valor controlado. null deixa o campo vazio. */
  value?: number | null
  /** Valor inicial, quando não controlado. */
  defaultValue?: number | null
  /** Chamado a cada mudança, com o número ou null (campo vazio). */
  onValueChange?: (value: number | null) => void
  /** Menor valor aceito. Padrão 0. */
  min?: number
  /** Maior valor aceito. */
  max?: number
  /** "sm" (32px) para tabela; "default" (40px) para formulário. */
  size?: "default" | "sm"
}

function toText(value: number | null | undefined) {
  return value === null || value === undefined ? "" : String(value)
}

function clamp(value: number, min: number, max?: number) {
  let next = Math.max(min, value)
  if (max !== undefined) next = Math.min(max, next)
  return next
}

function QuantityInput({
  className,
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max,
  size = "default",
  onBlur,
  onKeyDown,
  onPaste,
  disabled,
  ...props
}: QuantityInputProps) {
  const isControlled = value !== undefined
  const [inner, setInner] = React.useState<number | null>(defaultValue ?? null)
  const current = isControlled ? value : inner

  const commit = (next: number | null) => {
    if (!isControlled) setInner(next)
    if (next !== current) onValueChange?.(next)
  }

  return (
    <Input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      autoComplete="off"
      disabled={disabled}
      value={toText(current)}
      onChange={(event) => {
        const digits = event.currentTarget.value.replace(/\D/g, "")
        commit(digits === "" ? null : Number(digits))
      }}
      onPaste={(event) => {
        onPaste?.(event)
        const text = event.clipboardData.getData("text")
        if (/\D/.test(text)) {
          event.preventDefault()
          const digits = text.replace(/\D/g, "")
          if (digits !== "") commit(Number(digits))
        }
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented) return
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault()
          const base = current ?? min
          const step = event.key === "ArrowUp" ? 1 : -1
          commit(clamp(current === null || current === undefined ? base : base + step, min, max))
        }
      }}
      onBlur={(event) => {
        if (current !== null && current !== undefined) {
          const bounded = clamp(current, min, max)
          if (bounded !== current) commit(bounded)
        }
        onBlur?.(event)
      }}
      className={cn(
        "w-24 [&_input]:text-right [&_input]:tabular-nums",
        size === "sm" && "h-8 px-2",
        className
      )}
      {...props}
    />
  )
}

export { QuantityInput }
export type { QuantityInputProps }
