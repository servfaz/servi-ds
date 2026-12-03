import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, screen } from "storybook/test"
import { ArrowsClockwiseIcon, FilePlusIcon, PencilSimpleIcon, StackIcon } from "@phosphor-icons/react"

import { ActivityFeed, type ActivityFeedItem } from "@/registry/servfaz/activity-feed"
import { Badge } from "@/registry/servfaz/badge"

const eventos: ActivityFeedItem[] = [
  {
    id: "1",
    icon: <FilePlusIcon />,
    action: "criou a solicitação",
    detail: "a partir da solicitação padrão",
    author: "Você",
    date: "18/11/2026, 9h15",
    dateTime: "2026-11-18T09:15",
  },
  {
    id: "2",
    icon: <PencilSimpleIcon />,
    action: "alterou a quantidade",
    detail: "de Luva de vaqueta M de 16 para 20",
    author: "Você",
    date: "18/11/2026, 9h22",
    dateTime: "2026-11-18T09:22",
  },
  {
    id: "3",
    icon: <ArrowsClockwiseIcon />,
    action: "alterou o status para",
    badge: (
      <Badge variant="light" color="indigo">
        Aguardando entrega
      </Badge>
    ),
    author: "Você",
    date: "20/11/2026, 14h30",
    dateTime: "2026-11-20T14:30",
  },
  {
    id: "4",
    icon: <ArrowsClockwiseIcon />,
    action: "alterou o status para",
    badge: (
      <Badge variant="light" color="blue">
        Em separação
      </Badge>
    ),
    author: "Ana Souza",
    role: "Logística",
    date: "21/11/2026, 8h05",
    dateTime: "2026-11-21T08:05",
  },
  {
    id: "5",
    icon: <StackIcon />,
    action: "alterou a solicitação padrão:",
    detail: "Luva de vaqueta M de 20 para 24",
    author: "Ana Souza",
    role: "Logística",
    date: "há 5 minutos",
  },
]

const filtros = [
  { value: "todas", label: "Todas as atividades" },
  { value: "status", label: "Mudanças de status" },
  { value: "itens", label: "Itens e quantidades" },
]

const meta = {
  title: "Componentes/Activity Feed",
  component: ActivityFeed,
  parameters: { layout: "padded" },
  args: { items: eventos },
  argTypes: { items: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActivityFeed>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

function ComFiltroDemo(args: React.ComponentProps<typeof ActivityFeed>) {
  const [filtro, setFiltro] = React.useState("todas")
  const itens =
    filtro === "status"
      ? eventos.filter((e) => e.badge)
      : filtro === "itens"
        ? eventos.filter((e) => !e.badge && e.id !== "1")
        : eventos
  return (
    <ActivityFeed
      {...args}
      items={itens}
      filters={filtros}
      filter={filtro}
      onFilterChange={(valor) => {
        setFiltro(valor)
        args.onFilterChange?.(valor)
      }}
    />
  )
}

export const ComFiltro: Story = {
  name: "Com filtro",
  render: (args) => <ComFiltroDemo {...args} />,
}

export const Vazio: Story = {
  args: { items: [] },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteFiltrar: Story = {
  name: "Teste: filtrar atividade",
  tags: ["!autodocs"],
  args: { onFilterChange: fn() },
  render: (args) => <ComFiltroDemo {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filtrar atividade" }))
    await userEvent.click(await screen.findByRole("menuitemradio", { name: "Mudanças de status" }))
    await expect(args.onFilterChange).toHaveBeenCalledWith("status")
    await expect(canvas.queryByText("criou a solicitação")).toBeNull()
  },
}
