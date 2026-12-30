import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

import { cn } from "@/lib/utils"

/*
 * Link - espelho do component set "Link" do Figma ([SDS] Components).
 * Estados do Figma: default e hover. Texto Sans/sm/semibold na cor
 * brand/foreground/default, sem sublinhado no default e sublinhado no hover.
 *
 * Para usar o link do roteador do sistema (Next.js, React Router), passe
 * asChild e coloque o link dele como filho: <Link asChild><NextLink .../></Link>.
 *
 * Foco por teclado e estado desabilitado (aria-disabled) não existem no
 * Figma. O foco usa o mesmo anel do Button. O desabilitado usa
 * foreground/subtle, como os demais componentes.
 */

type LinkProps = React.ComponentProps<"a"> & {
  /** Usa o elemento filho como link, mantendo o estilo. */
  asChild?: boolean
}

function Link({ className, asChild = false, ...props }: LinkProps) {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      data-slot="link"
      className={cn(
        "inline-flex items-center rounded-(--radius-xs) typo-sans-sm-semibold text-(--color-brand-foreground-default)",
        "outline-none hover:underline",
        "focus-visible:shadow-[0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]",
        "aria-disabled:pointer-events-none aria-disabled:text-(--color-foreground-subtle)",
        className
      )}
      {...props}
    />
  )
}

export { Link }
export type { LinkProps }
