import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"
import { ArrowUUpLeftIcon, PackageIcon, PaperPlaneTiltIcon, TruckIcon } from "@phosphor-icons/react"

import { FilterCard } from "@/registry/servfaz/filter-card"

const meta = {
  title: "Componentes/Filter Card",
  component: FilterCard,
  parameters: { layout: "padded" },
  args: {
    label: "A enviar",
    value: "3",
    hint: "Prazo de envio: 25/11/2026",
    icon: <PaperPlaneTiltIcon />,
    disabled: false,
  },
  argTypes: {
    icon: { control: false },
    pressed: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FilterCard>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

export const Pressionado: Story = {
  name: "Filtro ativo",
  args: { defaultPressed: true },
}

export const SemIcone: Story = {
  name: "Sem ícone e sem apoio",
  args: { icon: undefined, hint: undefined, label: "Devolvidas", value: "0" },
}

export const Desabilitado: Story = {
  args: { disabled: true },
}

const cards = [
  { id: "enviar", label: "A enviar", value: "3", hint: "Prazo de envio: 25/11/2026", icon: <PaperPlaneTiltIcon /> },
  { id: "devolvidas", label: "Devolvidas", value: "1", hint: "Corrija e envie de novo", icon: <ArrowUUpLeftIcon /> },
  { id: "parcial", label: "Entregues em parte", value: "2", hint: "Próxima entrega: 02/12/2026", icon: <TruckIcon /> },
  { id: "recebimento", label: "Aguardando recebimento", value: "4", hint: "Confirme ao receber", icon: <PackageIcon /> },
]

function GradeDeFiltros() {
  const [ativo, setAtivo] = React.useState<string | null>(null)
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <FilterCard
          key={card.id}
          label={card.label}
          value={card.value}
          hint={card.hint}
          icon={card.icon}
          pressed={ativo === card.id}
          onPressedChange={(pressed) => setAtivo(pressed ? card.id : null)}
        />
      ))}
    </div>
  )
}

/** Cards acima de uma lista: um filtro por vez, 4 → 2 → 1 colunas. */
export const Grade: Story = {
  name: "Grade de filtros",
  decorators: [
    (Story) => (
      <div className="w-full max-w-5xl">
        <Story />
      </div>
    ),
  ],
  render: () => <GradeDeFiltros />,
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteAlternar: Story = {
  name: "Teste: alternar filtro",
  tags: ["!autodocs"],
  args: { onPressedChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const card = canvas.getByRole("button", { name: /A enviar/ })
    await expect(card).toHaveAttribute("aria-pressed", "false")
    await userEvent.click(card)
    await expect(card).toHaveAttribute("aria-pressed", "true")
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(true)
    await userEvent.click(card)
    await expect(card).toHaveAttribute("aria-pressed", "false")
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(false)
  },
}
