import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"
import { ArchiveIcon, ArrowCounterClockwiseIcon, TrashIcon } from "@phosphor-icons/react"

import { BulkActionBar } from "@/registry/servfaz/bulk-action-bar"
import { Button } from "@/registry/servfaz/button"

const acoes = (
  <>
    <Button variant="outline" size="sm">
      <ArrowCounterClockwiseIcon />
      Zerar quantidades
    </Button>
    <Button variant="outline" size="sm">
      <TrashIcon />
      Remover
    </Button>
  </>
)

const meta = {
  title: "Componentes/Bulk Action Bar",
  component: BulkActionBar,
  parameters: { layout: "padded" },
  args: {
    count: 3,
    clearLabel: "Limpar seleção",
    onClear: fn(),
    actions: acoes,
  },
  argTypes: {
    count: { control: { type: "number", min: 0 } },
    actions: { control: false },
    label: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BulkActionBar>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. Com 0 a barra não aparece. */
export const Playground: Story = {}

export const UmItem: Story = {
  name: "Um item selecionado",
  args: { count: 1 },
}

export const ContagemPropria: Story = {
  name: "Com contagem própria",
  args: {
    count: 12,
    label: (count: number) => `${count} tarefas selecionadas`,
    actions: (
      <Button variant="outline" size="sm">
        <ArchiveIcon />
        Arquivar
      </Button>
    ),
  },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteLimpar: Story = {
  name: "Teste: limpar seleção",
  tags: ["!autodocs"],
  play: async ({ args, canvas, userEvent }) => {
    const barra = canvas.getByRole("toolbar", { name: "Ações em lote" })
    await expect(barra).toHaveTextContent("3 itens selecionados")
    await userEvent.click(canvas.getByRole("button", { name: "Limpar seleção" }))
    await expect(args.onClear).toHaveBeenCalledTimes(1)
  },
}

export const TesteSemSelecao: Story = {
  name: "Teste: some sem seleção",
  tags: ["!autodocs"],
  args: { count: 0 },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("toolbar")).toBeNull()
  },
}
