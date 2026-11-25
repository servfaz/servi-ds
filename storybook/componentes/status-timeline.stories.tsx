import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import { StatusTimeline } from "@/registry/servfaz/status-timeline"

const etapas = [
  { id: "andamento", label: "Em andamento", date: "18/11/2026, 9h15" },
  { id: "aguardando", label: "Aguardando entrega", date: "20/11/2026, 14h30" },
  { id: "separacao", label: "Em separação", description: "A logística separa os itens." },
  { id: "transito", label: "Em trânsito" },
  { id: "atendida", label: "Atendida totalmente" },
]

const meta = {
  title: "Componentes/Status Timeline",
  component: StatusTimeline,
  parameters: { layout: "padded" },
  args: {
    steps: etapas,
    current: 2,
    warning: false,
  },
  argTypes: {
    current: { control: { type: "number", min: -1, max: etapas.length } },
    steps: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatusTimeline>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

export const Inicio: Story = {
  name: "Primeira etapa",
  args: { current: 0 },
}

export const ComAlerta: Story = {
  name: "Etapa atual com alerta",
  args: { current: 3, warning: true, warningText: "Entrega prevista para 22/11/2026 atrasada." },
}

export const Concluida: Story = {
  name: "Todas concluídas",
  args: { current: etapas.length },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteEtapaAtual: Story = {
  name: "Teste: marcar a etapa atual",
  tags: ["!autodocs"],
  play: async ({ canvasElement }) => {
    const atual = canvasElement.querySelector('[aria-current="step"]')
    await expect(atual).toHaveTextContent("Em separação")
    await expect(canvasElement.querySelectorAll('[data-state="done"]')).toHaveLength(2)
  },
}
