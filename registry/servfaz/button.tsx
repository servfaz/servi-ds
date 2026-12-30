import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/*
 * Button - espelho do component set "Button" do Figma ([SDS] Components).
 * Propriedades do Figma: platform (desktop, mobile), color (brand, danger),
 * variant (default, outline, ghost), size e state.
 * Cores vêm da camada Semantic, tipografia dos estilos de texto (typo-*),
 * espaçamentos e raios das escalas Global/Tailwind.
 *
 * Ícones: 16px nos botões com texto (12px no xs). Nos botões só de ícone,
 * 20px em icon e icon-lg, 16px em icon-xs e icon-sm.
 *
 * platform="mobile": botão redondo (radius/full) e mais alto (44px no
 * default), para toque.
 *
 * Variants legados, fora do Figma, mantidos para não quebrar quem já usa:
 * - destructive: use color="danger" (variant default).
 * - light, secondary: sem equivalente no Figma.
 * - link: o Link passou a ser componente próprio no Figma.
 *
 * Valores sem variável no Figma (pendentes de variável):
 * - borda em degradê do default brand começa em color/green-pea/600 (primitivo)
 * - estilo de efeito focus-ring/default usa hex fixo no Figma; aqui o anel usa
 *   brand/border-focus (1px) e brand/light-pressed (4px)
 */

// Anel de foco dos variants com caixa (estilo de efeito focus-ring/default).
const focusRing =
  "focus-visible:shadow-[0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]"

// Foco do ghost: borda interna de 2px (brand/border-focus).
const insetFocus =
  "focus-visible:shadow-[inset_0_0_0_2px_var(--color-brand-border-focus)]"

// Desabilitado dos variants com caixa.
const disabledBox =
  "disabled:[background:var(--color-background-muted)] disabled:border-(--color-border-muted) disabled:text-(--color-foreground-subtle) disabled:shadow-none"

const buttonVariantsBase = cva(
  [
    "inline-flex shrink-0 items-center justify-center whitespace-nowrap border border-transparent",
    "transition-[color,background-color,border-color,box-shadow] duration-150 outline-none",
    "disabled:pointer-events-none aria-disabled:pointer-events-none",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:[stroke-width:1.75]",
  ],
  {
    variants: {
      variant: {
        default: ["shadow-xs active:shadow-xs", focusRing, disabledBox],
        outline: [
          "bg-(--color-control-subtle) border-(--color-control-outline) shadow-xs",
          "hover:bg-(--color-control-subtle-hover) hover:border-(--color-control-outline-hover)",
          "active:bg-(--color-control-subtle-pressed) active:border-(--color-control-outline-pressed)",
          focusRing,
          disabledBox,
        ],
        ghost: [
          "bg-transparent",
          insetFocus,
          "disabled:bg-transparent disabled:text-(--color-foreground-subtle)",
        ],
        /** @deprecated use color="danger". */
        destructive: [
          "bg-(--color-feedback-danger-filled) border-(--color-feedback-danger-filled-hover) text-(--color-feedback-danger-foreground-on-filled) shadow-xs",
          "hover:bg-(--color-feedback-danger-filled-hover)",
          "active:bg-(--color-feedback-danger-filled-pressed)",
          focusRing,
          disabledBox,
        ],
        /** @deprecated fora do Figma. */
        light: [
          "bg-(--color-brand-light) border-(--color-brand-border) text-(--color-brand-foreground-default)",
          "hover:bg-(--color-brand-light-hover)",
          "active:bg-(--color-brand-light-pressed) active:shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.06)]",
          focusRing,
          disabledBox,
        ],
        /** @deprecated fora do Figma. */
        secondary: [
          "bg-(--color-palette-neutral-subtle) border-(--color-border-default) text-(--color-foreground-emphasis)",
          "hover:bg-(--color-palette-neutral-subtle-hover)",
          "active:bg-(--color-palette-neutral-subtle-pressed) active:shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.06)]",
          focusRing,
          disabledBox,
        ],
        /** @deprecated o Link é componente próprio no Figma. */
        link: [
          "bg-transparent text-(--color-brand-foreground-default)",
          "hover:text-(--color-brand-foreground-emphasis) active:text-(--color-brand-foreground-emphasis)",
          insetFocus,
          "disabled:text-(--color-foreground-subtle)",
        ],
      },
      color: {
        brand: "",
        danger: "",
      },
      platform: {
        desktop: "",
        mobile: "rounded-(--radius-full)",
      },
      size: {
        default:
          "h-9 gap-2 rounded-(--radius-lg) px-3 typo-sans-sm-semibold [&_svg:not([class*='size-'])]:size-4",
        xs: "h-6 gap-1 rounded-(--radius-md) px-2 typo-sans-xs-semibold [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-2 rounded-(--radius-lg) px-2 typo-sans-sm-semibold [&_svg:not([class*='size-'])]:size-4",
        lg: "h-10 gap-2 rounded-(--radius-lg) px-4 typo-sans-md-semibold [&_svg:not([class*='size-'])]:size-4",
        icon: "size-9 rounded-(--radius-lg) [&_svg:not([class*='size-'])]:size-5",
        "icon-xs":
          "size-6 rounded-(--radius-md) [&_svg:not([class*='size-'])]:size-4",
        "icon-sm":
          "size-8 rounded-(--radius-lg) [&_svg:not([class*='size-'])]:size-4",
        "icon-lg":
          "size-10 rounded-(--radius-lg) [&_svg:not([class*='size-'])]:size-5",
      },
    },
    compoundVariants: [
      // default + brand: borda em degradê (green-pea/600 para brand/filled).
      {
        variant: "default",
        color: "brand",
        className: [
          "text-(--color-brand-foreground-on-filled)",
          "[background:linear-gradient(var(--color-brand-filled),var(--color-brand-filled))_padding-box,linear-gradient(var(--color-green-pea-600),var(--color-brand-filled))_border-box]",
          "hover:[background:linear-gradient(var(--color-brand-filled-hover),var(--color-brand-filled-hover))_padding-box,linear-gradient(var(--color-brand-filled-pressed),var(--color-brand-filled-pressed))_border-box]",
          "active:[background:var(--color-brand-filled-pressed)]",
          "focus-visible:[background:var(--color-brand-filled)]",
        ],
      },
      {
        variant: "default",
        color: "danger",
        className: [
          "bg-(--color-feedback-danger-filled) border-(--color-feedback-danger-filled-hover) text-(--color-feedback-danger-foreground-on-filled)",
          "hover:bg-(--color-feedback-danger-filled-hover)",
          "active:bg-(--color-feedback-danger-filled-pressed)",
        ],
      },
      {
        variant: "outline",
        color: "brand",
        className: "text-(--color-control-foreground-default)",
      },
      {
        variant: "outline",
        color: "danger",
        className: "text-(--color-feedback-danger-foreground-default)",
      },
      {
        variant: "ghost",
        color: "brand",
        className:
          "text-(--color-brand-foreground-default) hover:bg-(--color-brand-light) active:bg-(--color-brand-light-pressed)",
      },
      {
        variant: "ghost",
        color: "danger",
        className:
          "text-(--color-feedback-danger-foreground-default) hover:bg-(--color-background-subtle) active:bg-(--color-background-muted)",
      },
      // Mobile: alturas e paddings maiores, raio cheio.
      { platform: "mobile", size: "default", className: "h-11 px-5 rounded-(--radius-full)" },
      { platform: "mobile", size: "xs", className: "h-8 px-3 rounded-(--radius-full)" },
      { platform: "mobile", size: "sm", className: "h-9 px-3 rounded-(--radius-full)" },
      { platform: "mobile", size: "lg", className: "h-12 px-6 rounded-(--radius-full)" },
      { platform: "mobile", size: "icon", className: "size-11 rounded-(--radius-full)" },
      { platform: "mobile", size: "icon-xs", className: "size-8 rounded-(--radius-full)" },
      { platform: "mobile", size: "icon-sm", className: "size-9 rounded-(--radius-full)" },
      { platform: "mobile", size: "icon-lg", className: "size-12 rounded-(--radius-full)" },
    ],
    defaultVariants: {
      variant: "default",
      color: "brand",
      platform: "desktop",
      size: "default",
    },
  }
)

// buttonVariants passa pelo cn (tailwind-merge) para a borda da variante vencer
// a border-transparent da base também quando as classes são usadas fora do
// Button, em um <a> ou em outro componente.
function buttonVariants(props?: Parameters<typeof buttonVariantsBase>[0]) {
  return cn(buttonVariantsBase(props))
}

type ButtonProps = Omit<React.ComponentProps<"button">, "color"> &
  VariantProps<typeof buttonVariantsBase> & {
    asChild?: boolean
  }

function Button({
  className,
  variant,
  color,
  platform,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "default"}
      data-color={color ?? "brand"}
      data-platform={platform ?? "desktop"}
      data-size={size ?? "default"}
      className={cn(buttonVariants({ variant, color, platform, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
