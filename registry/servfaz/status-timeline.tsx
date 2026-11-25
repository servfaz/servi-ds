"use client"

import * as React from "react"
import { CheckIcon, WarningIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

/*
 * StatusTimeline - linha do tempo vertical das etapas de um processo.
 * Etapas antes de `current` ficam concluídas, `current` é a etapa atual
 * (aria-current="step") e as seguintes ficam pendentes. Com `warning`, a
 * etapa atual mostra o alerta em amarelo.
 * Usa a cor do sistema (brand) nas etapas concluídas e na atual. A linha
 * entre as etapas fica na cor da marca no trecho já percorrido.
 * O estado de cada etapa também vai em texto para leitor de tela.
 */

type StatusTimelineStep = {
  id?: string
  label: React.ReactNode
  description?: React.ReactNode
  date?: React.ReactNode
}

type StepState = "done" | "current" | "warning" | "pending"

type StatusTimelineProps = Omit<React.ComponentProps<"ol">, "children"> & {
  steps: StatusTimelineStep[]
  /** Índice da etapa atual. -1 = nenhuma iniciada. */
  current: number
  /** A etapa atual tem um alerta. */
  warning?: boolean
  /** Texto do alerta, abaixo da etapa atual. */
  warningText?: React.ReactNode
  /** Textos de estado lidos pelo leitor de tela. */
  stateLabels?: Partial<Record<StepState, string>>
}

const defaultStateLabels: Record<StepState, string> = {
  done: "Concluída",
  current: "Etapa atual",
  warning: "Etapa atual, com alerta",
  pending: "Pendente",
}

function StepMarker({ state }: { state: StepState }) {
  return (
    <span
      aria-hidden="true"
      data-slot="status-timeline-marker"
      className={cn(
        "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border [&_svg]:size-3.5",
        state === "done" &&
          "border-(--color-brand-filled) bg-(--color-brand-filled) text-(--color-brand-foreground-on-filled)",
        state === "current" && "border-(--color-brand-filled) bg-(--color-background-default)",
        state === "warning" &&
          "border-(--color-feedback-warning-border) bg-(--color-feedback-warning-light) text-(--color-feedback-warning-foreground-default)",
        state === "pending" && "border-(--color-border-default) bg-(--color-background-default)"
      )}
    >
      {state === "done" ? <CheckIcon weight="bold" /> : null}
      {state === "current" ? <span className="size-2 rounded-full bg-(--color-brand-filled)" /> : null}
      {state === "warning" ? <WarningIcon weight="bold" /> : null}
    </span>
  )
}

function StatusTimeline({
  steps,
  current,
  warning = false,
  warningText,
  stateLabels,
  className,
  ...props
}: StatusTimelineProps) {
  const labels = { ...defaultStateLabels, ...stateLabels }

  return (
    <ol
      data-slot="status-timeline"
      className={cn("flex flex-col font-(family-name:--typography-font-sans)", className)}
      {...props}
    >
      {steps.map((step, index) => {
        const state: StepState =
          index < current ? "done" : index === current ? (warning ? "warning" : "current") : "pending"
        const isLast = index === steps.length - 1
        return (
          <li
            key={step.id ?? index}
            data-slot="status-timeline-step"
            data-state={state}
            aria-current={index === current ? "step" : undefined}
            className={cn("relative flex gap-3", !isLast && "pb-5")}
          >
            {!isLast ? (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-6 bottom-0 left-3 w-px -translate-x-1/2",
                  index < current ? "bg-(--color-brand-filled)" : "bg-(--color-border-default)"
                )}
              />
            ) : null}
            <StepMarker state={state} />
            <div className="flex min-w-0 flex-col gap-0.5 pt-0.5">
              <span
                className={cn(
                  "typo-sans-sm-medium",
                  state === "pending" ? "text-(--color-foreground-muted)" : "text-(--color-foreground-emphasis)"
                )}
              >
                {step.label}
                <span className="sr-only">. {labels[state]}</span>
              </span>
              {step.description ? (
                <span className="typo-sans-xs-regular text-(--color-foreground-muted)">{step.description}</span>
              ) : null}
              {step.date ? (
                <span className="typo-sans-xs-regular text-(--color-foreground-muted) tabular-nums">{step.date}</span>
              ) : null}
              {state === "warning" && warningText ? (
                <span className="typo-sans-xs-regular text-(--color-feedback-warning-foreground-default)">
                  {warningText}
                </span>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export { StatusTimeline }
export type { StatusTimelineProps, StatusTimelineStep }
