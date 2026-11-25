import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * PageHeader - cabeçalho de página: breadcrumb, título (h1), badge de status,
 * linha de apoio e ações. As ações ficam à direita do título, com hierarquia:
 * uma primária (preenchida), as outras outline ou ghost. Em tela estreita
 * as ações descem para a linha de baixo.
 *
 * O título é sempre typo-sans-xl-semibold, em todas as telas.
 */

type PageHeaderProps = Omit<React.ComponentProps<"header">, "title"> & {
  /** Trilha de navegação, normalmente um Breadcrumb do Servi DS. */
  breadcrumb?: React.ReactNode
  /** Título da página. */
  title: React.ReactNode
  /** Status ao lado do título, normalmente um Badge. */
  status?: React.ReactNode
  /** Linha de apoio abaixo do título (prazo, dado útil). */
  description?: React.ReactNode
  /** Ações secundárias (outline ou ghost). */
  actions?: React.ReactNode
  /** Ação principal, sempre a última à direita. */
  primaryAction?: React.ReactNode
}

function PageHeader({
  breadcrumb,
  title,
  status,
  description,
  actions,
  primaryAction,
  className,
  ...props
}: PageHeaderProps) {
  const hasActions = Boolean(actions || primaryAction)

  return (
    <header
      data-slot="page-header"
      className={cn(
        "flex w-full flex-col gap-2 font-(family-name:--typography-font-sans)",
        className
      )}
      {...props}
    >
      {breadcrumb ? <div data-slot="page-header-breadcrumb">{breadcrumb}</div> : null}
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <h1
              data-slot="page-header-title"
              className="m-0 min-w-0 typo-sans-xl-semibold text-(--color-foreground-emphasis)"
            >
              {title}
            </h1>
            {status ? <div data-slot="page-header-status" className="flex items-center">{status}</div> : null}
          </div>
          {description ? (
            <div
              data-slot="page-header-description"
              className="typo-sans-sm-regular text-(--color-foreground-muted)"
            >
              {description}
            </div>
          ) : null}
        </div>
        {hasActions ? (
          <div data-slot="page-header-actions" className="flex flex-wrap items-center gap-2">
            {actions}
            {primaryAction}
          </div>
        ) : null}
      </div>
    </header>
  )
}

export { PageHeader }
export type { PageHeaderProps }
