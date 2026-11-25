"use client"

import * as React from "react"
import {
  FileCsvIcon,
  FileIcon,
  FileXlsIcon,
  UploadSimpleIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Progress } from "./progress"

/*
 * File Dropzone - área para arrastar um arquivo ou escolher no computador.
 *
 * status "idle": área tracejada com ícone, título, descrição e o botão
 * "Escolher arquivo" (abre o seletor do sistema). Arrastar por cima pinta a
 * borda e o fundo com a marca.
 * status "uploading": a área dá lugar a um bloco com o ícone do tipo do
 * arquivo, o nome, a etapa (statusText), a porcentagem e o Progress do DS.
 * status "error": a área volta, com a mensagem de `error` (role alert).
 *
 * `accept` segue o atributo do input file (".xlsx,.csv" ou tipo MIME).
 * Arquivo solto fora do formato não chama onFile: a área mostra o aviso de
 * formato e chama onReject, se existir. O componente não envia nada; quem
 * usa recebe o File em onFile e controla status e progress.
 * Nasceu no código (Importar planilha do SistLog); Figma depois.
 */

type FileDropzoneProps = Omit<React.ComponentProps<"div">, "title" | "onDrop"> & {
  /** Formatos aceitos, como no input file: ".xlsx,.csv". */
  accept?: string
  /** Recebe o arquivo escolhido ou solto, já no formato aceito. */
  onFile: (file: File) => void
  /** Recebe o arquivo solto fora do formato. */
  onReject?: (file: File) => void
  status?: "idle" | "uploading" | "error"
  /** Porcentagem, de 0 a 100, no estado uploading. */
  progress?: number
  /** Nome do arquivo no estado uploading. */
  fileName?: string
  /** Etapa em andamento, como "Lendo a planilha...". */
  statusText?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  buttonLabel?: string
  /** Mensagem do estado error. */
  error?: React.ReactNode
  /** Aviso quando o arquivo solto não está no formato aceito. */
  rejectText?: React.ReactNode
  disabled?: boolean
}

function acceptsFile(file: File, accept?: string) {
  if (!accept) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith(".")) return name.endsWith(rule)
      if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1))
      return type === rule
    })
}

function FileTypeIcon({ name }: { name?: string }) {
  const lower = (name ?? "").toLowerCase()
  if (lower.endsWith(".xlsx") || lower.endsWith(".xls")) return <FileXlsIcon aria-hidden="true" />
  if (lower.endsWith(".csv")) return <FileCsvIcon aria-hidden="true" />
  return <FileIcon aria-hidden="true" />
}

function FileDropzone({
  className,
  accept,
  onFile,
  onReject,
  status = "idle",
  progress = 0,
  fileName,
  statusText,
  title = "Arraste o arquivo para cá",
  description,
  buttonLabel = "Escolher arquivo",
  error,
  rejectText = "Esse formato de arquivo não é aceito.",
  disabled = false,
  ...props
}: FileDropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const [rejected, setRejected] = React.useState(false)
  const titleId = React.useId()
  const descriptionId = React.useId()

  const handleFile = (file: File | undefined) => {
    if (!file) return
    if (acceptsFile(file, accept)) {
      setRejected(false)
      onFile(file)
    } else {
      setRejected(true)
      onReject?.(file)
    }
  }

  if (status === "uploading") {
    const value = Math.max(0, Math.min(100, Math.round(progress)))
    return (
      <div
        data-slot="file-dropzone"
        data-status="uploading"
        aria-busy="true"
        className={cn(
          "flex items-start gap-3 rounded-(--radius-lg) border border-(--color-border-default) bg-(--color-background-subtle) p-4",
          "font-(family-name:--typography-font-sans)",
          className
        )}
        {...props}
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-(--radius-md) border border-(--color-border-default) bg-(--color-background-default) text-(--color-foreground-muted) [&_svg]:size-5">
          <FileTypeIcon name={fileName} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex min-w-0 flex-col">
              <span className="truncate typo-sans-sm-medium text-(--color-foreground-emphasis)">
                {fileName}
              </span>
              {statusText ? (
                <span aria-live="polite" className="typo-sans-xs-regular text-(--color-foreground-muted)">
                  {statusText}
                </span>
              ) : null}
            </div>
            <span className="shrink-0 typo-sans-sm-medium tabular-nums text-(--color-foreground-default)">
              {value}%
            </span>
          </div>
          <Progress value={value} aria-label={fileName ? `Progresso de ${fileName}` : "Progresso"} />
        </div>
      </div>
    )
  }

  const message = status === "error" && error ? error : rejected ? rejectText : null

  return (
    <div
      data-slot="file-dropzone"
      data-status={status}
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      role="group"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onDragOver={(event) => {
        if (disabled) return
        event.preventDefault()
        if (!dragging) setDragging(true)
      }}
      onDragLeave={(event) => {
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
        setDragging(false)
      }}
      onDrop={(event) => {
        if (disabled) return
        event.preventDefault()
        setDragging(false)
        handleFile(event.dataTransfer.files?.[0])
      }}
      className={cn(
        "flex flex-col items-center gap-3 rounded-(--radius-lg) border border-dashed px-6 py-8 text-center",
        "font-(family-name:--typography-font-sans) transition-[border-color,background-color] duration-150",
        "border-(--color-border-strong) bg-(--color-background-default)",
        dragging && "border-(--color-brand-filled) bg-(--color-brand-light)",
        status === "error" && !dragging && "border-(--color-feedback-danger-outline)",
        disabled && "cursor-not-allowed border-(--color-border-muted) bg-(--color-background-muted)",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-10 items-center justify-center rounded-full bg-(--color-background-subtle) [&_svg]:size-5",
          dragging ? "text-(--color-brand-foreground-default)" : "text-(--color-foreground-muted)",
          disabled && "text-(--color-foreground-subtle)"
        )}
      >
        <UploadSimpleIcon />
      </span>
      <div className="flex flex-col gap-1">
        <span
          id={titleId}
          className={cn(
            "typo-sans-sm-semibold",
            disabled ? "text-(--color-foreground-subtle)" : "text-(--color-foreground-emphasis)"
          )}
        >
          {title}
        </span>
        {description ? (
          <span
            id={descriptionId}
            className={cn(
              "typo-sans-xs-regular",
              disabled ? "text-(--color-foreground-subtle)" : "text-(--color-foreground-muted)"
            )}
          >
            {description}
          </span>
        ) : null}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        {buttonLabel}
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        disabled={disabled}
        tabIndex={-1}
        aria-label={buttonLabel}
        className="sr-only"
        onChange={(event) => {
          handleFile(event.currentTarget.files?.[0])
          event.currentTarget.value = ""
        }}
      />
      {message ? (
        <p
          role="alert"
          className="flex items-center gap-1.5 typo-sans-xs-medium text-(--color-feedback-danger-foreground-default) [&_svg]:size-4 [&_svg]:shrink-0"
        >
          <WarningCircleIcon aria-hidden="true" />
          {message}
        </p>
      ) : null}
    </div>
  )
}

export { FileDropzone }
export type { FileDropzoneProps }
