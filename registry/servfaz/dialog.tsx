"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Cancel01Icon } from "@servi-ds/icons"

import { cn } from "@/lib/utils"

/*
 * Dialog - base do Dialog do shadcn com os tokens Semantic do Servi DS.
 * Título em md por padrão (size="lg" no DialogTitle mantém o tamanho anterior).
 * anchor="top" prende o modal perto do topo, para conteúdo que cresce (lista
 * filtrada, por exemplo) sem o modal pular de posição.
 * Fundo atrás do modal em background/overlay. Caixa em background/default,
 * borda default, raio xl. Gerado no código; o Figma já tem Dialog Content e
 * Dialog no [SDS] Components.
 */

function Dialog(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal(props: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-(--color-background-overlay)",
        "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  anchor = "center",
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  /** Mostra o botão de fechar no canto. */
  showCloseButton?: boolean
  /** Posição vertical: centralizado ou preso perto do topo. */
  anchor?: "center" | "top"
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        data-anchor={anchor}
        className={cn(
          "fixed left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 gap-4 sm:max-w-lg",
          anchor === "top"
            ? "top-[10vh] max-h-[calc(100dvh-10vh-1rem)] overflow-y-auto"
            : "top-1/2 -translate-y-1/2",
          "rounded-(--radius-xl) border border-(--color-border-default) bg-(--color-background-default) p-6 text-(--color-foreground-emphasis) shadow-lg outline-none",
          "font-(family-name:--typography-font-sans)",
          "duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="absolute top-4 right-4 flex size-6 items-center justify-center rounded-(--radius-md) text-(--color-foreground-muted) transition-colors outline-none hover:bg-(--color-palette-neutral-light-hover) hover:text-(--color-foreground-default) focus-visible:shadow-[inset_0_0_0_2px_var(--color-brand-border-focus)] disabled:pointer-events-none [&_svg]:size-4"
          >
            <Cancel01Icon />
            <span className="sr-only">Fechar</span>
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  )
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

function DialogTitle({
  className,
  size = "md",
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title> & {
  /** Tamanho do título. */
  size?: "md" | "lg"
}) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      data-size={size}
      className={cn(
        size === "lg" ? "typo-sans-lg-semibold" : "typo-sans-md-semibold",
        "text-(--color-foreground-emphasis)",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("typo-sans-sm-regular text-(--color-foreground-muted)", className)}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
