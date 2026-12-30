"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"

import { cn } from "@/lib/utils"

/*
 * Radio Card - opção grande de escolha única: ícone, título e descrição numa
 * caixa clicável. Usa o Radio Group do Radix, então a navegação por setas e o
 * anúncio de "marcado" vêm prontos.
 * RadioCardGroup é a grade (2 colunas, 1 em tela estreita); RadioCard é cada
 * opção. Opção sem dado fica desabilitada e mostra o motivo (disabledReason)
 * no lugar da descrição.
 * Marcado: borda da marca com anel interno de 1px na mesma cor.
 * Nasceu no código (modal Criar solicitação do SistLog); Figma depois.
 */

const columnClasses = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
} as const

type RadioCardGroupProps = React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  /** Colunas da grade em tela larga. Em tela estreita fica sempre 1. */
  columns?: 1 | 2 | 3
}

function RadioCardGroup({ className, columns = 2, ...props }: RadioCardGroupProps) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-card-group"
      className={cn("grid gap-2", columnClasses[columns], className)}
      {...props}
    />
  )
}

type RadioCardProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, "title"> & {
  /** Nome da opção. */
  title: React.ReactNode
  /** Frase de apoio abaixo do título. */
  description?: React.ReactNode
  /** Ícone do Servi Icons à esquerda (20px). */
  icon?: React.ReactNode
  /** Motivo de a opção estar desabilitada. Aparece no lugar da descrição. */
  disabledReason?: React.ReactNode
}

function RadioCard({
  className,
  title,
  description,
  icon,
  disabled,
  disabledReason,
  id: idProp,
  ...props
}: RadioCardProps) {
  const autoId = React.useId()
  const id = idProp ?? autoId
  const support = disabled && disabledReason ? disabledReason : description

  return (
    <RadioGroupPrimitive.Item
      id={id}
      data-slot="radio-card"
      disabled={disabled}
      aria-labelledby={`${id}-title`}
      aria-describedby={support ? `${id}-description` : undefined}
      className={cn(
        "group/radio-card flex w-full items-start gap-3 rounded-(--radius-lg) border p-3 text-left outline-none",
        "font-(family-name:--typography-font-sans)",
        "border-(--color-border-default) bg-(--color-background-default) text-(--color-foreground-default)",
        "transition-[border-color,box-shadow,background-color] duration-150",
        "hover:border-(--color-foreground-muted)",
        "data-[state=checked]:border-(--color-brand-filled) data-[state=checked]:shadow-[inset_0_0_0_1px_var(--color-brand-filled)]",
        "focus-visible:shadow-[0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]",
        "data-[state=checked]:focus-visible:shadow-[inset_0_0_0_1px_var(--color-brand-filled),0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]",
        "disabled:cursor-not-allowed disabled:border-(--color-border-muted) disabled:bg-(--color-background-muted) disabled:text-(--color-foreground-subtle) disabled:hover:border-(--color-border-muted)",
        className
      )}
      {...props}
    >
      {icon ? (
        <span
          data-slot="radio-card-icon"
          aria-hidden="true"
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-(--radius-md)",
            "bg-(--color-background-subtle) text-(--color-foreground-muted) [&_svg]:size-5 [&_svg]:shrink-0",
            "group-data-[state=checked]/radio-card:bg-(--color-brand-light) group-data-[state=checked]/radio-card:text-(--color-brand-foreground-default)",
            "group-disabled/radio-card:bg-transparent group-disabled/radio-card:text-(--color-foreground-subtle)"
          )}
        >
          {icon}
        </span>
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          id={`${id}-title`}
          data-slot="radio-card-title"
          className="typo-sans-sm-semibold text-(--color-foreground-emphasis) group-disabled/radio-card:text-(--color-foreground-subtle)"
        >
          {title}
        </span>
        {support ? (
          <span
            id={`${id}-description`}
            data-slot="radio-card-description"
            className="typo-sans-xs-regular text-(--color-foreground-muted) group-disabled/radio-card:text-(--color-foreground-subtle)"
          >
            {support}
          </span>
        ) : null}
      </span>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioCard, RadioCardGroup }
export type { RadioCardGroupProps, RadioCardProps }
