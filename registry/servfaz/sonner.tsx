"use client"

import * as React from "react"
import { toast as sonnerToast, Toaster as Sonner, type ToasterProps } from "sonner"
import {
  Alert02Icon,
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Loading03Icon,
} from "@servi-ds/icons"

/*
 * Toaster (Sonner) - base do Sonner do shadcn com os tokens Semantic do
 * Servi DS. Coloque um <Toaster /> na raiz e chame toast() deste arquivo.
 * Caixa em background/default, 356px, no canto inferior direito; ícones
 * Servi Icons na cor de feedback de cada tipo. O Figma já tem Toast (6 tipos) e
 * Toaster no [SDS] Components.
 *
 * toast("Tarefa salva", { variant: "sucesso", description, action, duration })
 * Variantes: sucesso, erro, aviso, info (sem variante, o toast é neutro).
 * Com `action`, o botão tem o texto "Desfazer" e o toast dura 6 s.
 */

type ToastVariant = "default" | "sucesso" | "erro" | "aviso" | "info"

type ToastOptions = {
  /** Linha de apoio abaixo do título. */
  description?: React.ReactNode
  variant?: ToastVariant
  /** Ação opcional. O texto padrão é "Desfazer". */
  action?: { label?: string; onClick: () => void }
  /** Tempo na tela, em ms. Com `action` o padrão é 6000. */
  duration?: number
  id?: string | number
}

const toastByVariant = {
  default: sonnerToast,
  sucesso: sonnerToast.success,
  erro: sonnerToast.error,
  aviso: sonnerToast.warning,
  info: sonnerToast.info,
}

function toastFn(title: React.ReactNode, { variant = "default", action, duration, ...options }: ToastOptions = {}) {
  return toastByVariant[variant](title, {
    ...options,
    duration: duration ?? (action ? 6000 : undefined),
    action: action ? { label: action.label ?? "Desfazer", onClick: action.onClick } : undefined,
  })
}

const toast: typeof toastFn & {
  dismiss: (id?: number | string) => number | string
  promise: (...args: Parameters<typeof sonnerToast.promise>) => unknown
} = Object.assign(toastFn, { dismiss: sonnerToast.dismiss, promise: sonnerToast.promise })

function Toaster({ toastOptions, ...props }: ToasterProps) {
  return (
    <Sonner
      className="toaster group"
      position="bottom-right"
      icons={{
        success: <CheckmarkCircle02Icon variant="solid" className="size-4 text-(--color-feedback-success-foreground-default)" />,
        info: <InformationCircleIcon variant="solid" className="size-4 text-(--color-feedback-information-foreground-default)" />,
        warning: <Alert02Icon variant="solid" className="size-4 text-(--color-feedback-warning-foreground-default)" />,
        error: <CancelCircleIcon variant="solid" className="size-4 text-(--color-feedback-danger-foreground-default)" />,
        loading: <Loading03Icon className="size-4 animate-spin text-(--color-foreground-muted)" />,
      }}
      style={
        {
          "--normal-bg": "var(--color-background-default)",
          "--normal-text": "var(--color-foreground-emphasis)",
          "--normal-border": "var(--color-border-default)",
          "--border-radius": "var(--radius-xl)",
          "--width": "356px",
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast: "font-(family-name:--typography-font-sans) typo-sans-sm-medium shadow-lg",
          description: "typo-sans-sm-regular text-(--color-foreground-muted)!",
          actionButton: "bg-(--color-brand-filled)! text-(--color-brand-foreground-on-filled)! rounded-(--radius-md)!",
          cancelButton: "bg-(--color-background-muted)! text-(--color-foreground-default)! rounded-(--radius-md)!",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  )
}

export { Toaster, toast }
export type { ToastOptions, ToastVariant }
