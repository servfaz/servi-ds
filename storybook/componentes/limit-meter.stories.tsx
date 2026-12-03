import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import { LimitMeter } from "@/registry/servfaz/limit-meter"

const meta = {
  title: "Componentes/Limit Meter",
  component: LimitMeter,
  parameters: { layout: "padded" },
  args: {
    used: 1200,
    current: 850.5,
    limit: 3000,
    variant: "full",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["full", "mini"] },
    formatValue: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LimitMeter>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

export const PertoDoLimite: Story = {
  name: "Perto do limite",
  args: { used: 1800, current: 1050 },
}

export const AcimaDoLimite: Story = {
  name: "Acima do limite",
  args: { used: 1800, current: 1650.75 },
}

export const SemLimite: Story = {
  name: "Sem limite",
  args: { limit: undefined },
}

export const Mini: Story = {
  args: { variant: "mini", used: 1800, current: 1650.75 },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
}

/** Textos da Solicitação de material: teto do período do posto. */
export const ComRotulos: Story = {
  name: "Com rótulos próprios",
  args: {
    used: 1800,
    current: 1650.75,
    labels: {
      used: "Já usado",
      current: "Esta solicitação",
      limit: "Teto",
      total: "Total no período",
      limitMark: "Teto",
    },
  },
}

export const Quantidade: Story = {
  name: "Outro formato de valor",
  args: {
    used: 40,
    current: 25,
    limit: 80,
    formatValue: (n: number) => `${n.toLocaleString("pt-BR")} un`,
    labels: { current: "Este pedido", limit: "Cota mensal", limitMark: "Cota" },
  },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteExcesso: Story = {
  name: "Teste: mostrar excesso só acima do limite",
  tags: ["!autodocs"],
  args: { used: 1800, current: 1650.75 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Ultrapassado")).toBeInTheDocument()
    await expect(canvas.getByText("R$ 450,75")).toBeInTheDocument()
    await expect(canvas.getByRole("img")).toHaveAccessibleName(
      "Total R$ 3.450,75 de R$ 3.000,00, ultrapassado R$ 450,75"
    )
  },
}
