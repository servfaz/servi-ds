import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { FileDropzone } from "@/registry/servfaz/file-dropzone"

const meta = {
  title: "Componentes/File Dropzone",
  component: FileDropzone,
  parameters: { layout: "padded" },
  args: {
    accept: ".xlsx,.csv",
    description: "Arquivo .xlsx ou .csv, com nome no contrato e quantidade.",
    status: "idle",
    disabled: false,
    onFile: fn(),
    onReject: fn(),
  },
  argTypes: {
    status: { control: "inline-radio", options: ["idle", "uploading", "error"] },
    progress: { control: { type: "range", min: 0, max: 100, step: 1 } },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileDropzone>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

export const Enviando: Story = {
  args: {
    status: "uploading",
    fileName: "itens-do-contrato.xlsx",
    statusText: "Procurando os itens no catálogo...",
    progress: 64,
  },
}

export const Erro: Story = {
  args: {
    status: "error",
    error: "Não foi possível ler a planilha. Confira se ela segue o modelo e tente de novo.",
  },
}

export const Desabilitado: Story = {
  args: { disabled: true },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteEscolherArquivo: Story = {
  name: "Teste: escolher arquivo",
  tags: ["!autodocs"],
  play: async ({ args, canvas, userEvent }) => {
    const arquivo = new File(["nome;quantidade"], "itens.csv", { type: "text/csv" })
    const campo = canvas.getByLabelText("Escolher arquivo", { selector: "input" })
    await userEvent.upload(campo, arquivo)
    await expect(args.onFile).toHaveBeenCalledWith(arquivo)
  },
}
