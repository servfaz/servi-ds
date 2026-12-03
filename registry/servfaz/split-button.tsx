"use client"

import * as React from "react"
import { CaretDownIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { ButtonGroup, ButtonGroupSeparator } from "./button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu"

/*
 * SplitButton - ação principal com um botão de seta (caret) que abre um menu
 * de ações relacionadas. Montado com ButtonGroup, Button e DropdownMenu do
 * Servi DS: os cantos que se tocam ficam retos e a divisão entre as duas
 * partes fica sempre visível. No variant default a divisão é uma linha da
 * marca; no outline e no secondary é a própria borda do botão.
 *
 * Itens do menu: ação (com ícone de apoio), rótulo de grupo ou separador.
 */

type SplitButtonActionItem = {
  type?: "item"
  label: React.ReactNode
  icon?: React.ReactNode
  onSelect?: () => void
  disabled?: boolean
  variant?: "default" | "destructive"
}

type SplitButtonItem =
  | SplitButtonActionItem
  | { type: "label"; label: React.ReactNode }
  | { type: "separator" }

type SplitButtonProps = Omit<React.ComponentProps<"div">, "onClick"> & {
  /** Texto da ação principal. */
  label: React.ReactNode
  /** Ação principal. */
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  variant?: "default" | "outline" | "secondary" | "light"
  size?: "default" | "sm"
  /** Ícone antes do texto da ação principal. */
  icon?: React.ReactNode
  /** Ações do menu da seta. */
  items: SplitButtonItem[]
  /** Nome acessível do botão de seta. */
  menuLabel?: string
  /** Desativa as duas partes. */
  disabled?: boolean
  /** Alinhamento do menu em relação à seta. */
  align?: "start" | "center" | "end"
}

function SplitButton({
  label,
  onClick,
  variant = "default",
  size = "default",
  icon,
  items,
  menuLabel = "Mais opções",
  disabled,
  align = "end",
  className,
  ...props
}: SplitButtonProps) {
  return (
    <ButtonGroup
      data-slot="split-button"
      data-variant={variant}
      className={className}
      {...props}
    >
      <Button
        data-slot="split-button-action"
        variant={variant}
        size={size}
        disabled={disabled}
        onClick={onClick}
      >
        {icon}
        {label}
      </Button>
      {variant === "default" ? (
        <ButtonGroupSeparator
          data-slot="split-button-divider"
          className="z-10 w-px bg-(--color-brand-filled-pressed)"
        />
      ) : null}
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={disabled}>
          <Button
            data-slot="split-button-trigger"
            variant={variant}
            size={size === "sm" ? "icon-sm" : "icon"}
            aria-label={menuLabel}
            disabled={disabled}
            className={cn(
              // Fora do default a borda da esquerda é a divisão.
              variant !== "default" &&
                (variant === "light"
                  ? "border-l! border-l-(--color-brand-border)!"
                  : "border-l! border-l-(--color-border-default)!")
            )}
          >
            <CaretDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align}>
          {items.map((item, index) => {
            if (item.type === "separator") return <DropdownMenuSeparator key={index} />
            if (item.type === "label") return <DropdownMenuLabel key={index}>{item.label}</DropdownMenuLabel>
            return (
              <DropdownMenuItem
                key={index}
                variant={item.variant}
                disabled={item.disabled}
                onSelect={() => item.onSelect?.()}
              >
                {item.icon}
                {item.label}
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}

export { SplitButton }
export type { SplitButtonItem, SplitButtonProps }
