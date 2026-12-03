import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, screen } from "storybook/test"
import {
  ArrowCounterClockwiseIcon,
  CalculatorIcon,
  FileArrowUpIcon,
  FilePlusIcon,
  PencilSimpleIcon,
  PlusIcon,
  StackIcon,
  TrashIcon,
} from "@phosphor-icons/react"

import { SplitButton, type SplitButtonItem } from "@/registry/servfaz/split-button"

const criarItems: SplitButtonItem[] = [
  { type: "label", label: "Criar a partir de" },
  { label: "Solicitação padrão", icon: <StackIcon /> },
  { label: "Solicitação anterior", icon: <ArrowCounterClockwiseIcon /> },
  { label: "Contagem do posto", icon: <CalculatorIcon /> },
  { label: "Em branco", icon: <FilePlusIcon /> },
]

const meta = {
  title: "Componentes/Split Button",
  component: SplitButton,
  args: {
    label: "Criar solicitação",
    variant: "default",
    size: "default",
    menuLabel: "Mais opções de criar",
    disabled: false,
    items: criarItems,
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "outline", "secondary"] },
    size: { control: "inline-radio", options: ["default", "sm"] },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
    items: { control: false },
    icon: { control: false },
  },
} satisfies Meta<typeof SplitButton>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <SplitButton {...args} variant="default" />
      <SplitButton {...args} variant="outline" />
      <SplitButton {...args} variant="secondary" />
    </div>
  ),
}

export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <SplitButton {...args} size="default" />
      <SplitButton {...args} size="sm" />
    </div>
  ),
}

export const ComIconeEGrupos: Story = {
  name: "Com ícone e grupos",
  args: {
    label: "Adicionar itens",
    variant: "outline",
    size: "sm",
    icon: <PlusIcon />,
    menuLabel: "Mais opções de adicionar itens",
    items: [
      { label: "Importar planilha", icon: <FileArrowUpIcon /> },
      { type: "separator" },
      { type: "label", label: "Solicitação padrão" },
      { label: "Editar solicitação padrão", icon: <PencilSimpleIcon /> },
      { label: "Salvar quantidades como padrão", icon: <StackIcon /> },
      { type: "separator" },
      { label: "Excluir rascunho", icon: <TrashIcon />, variant: "destructive" },
    ],
  },
}

export const Desativado: Story = {
  args: { disabled: true },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

const onSelect = fn()

export const TesteAcaoEMenu: Story = {
  name: "Teste: ação principal e menu",
  tags: ["!autodocs"],
  args: {
    items: [
      { label: "Solicitação padrão", icon: <StackIcon />, onSelect },
      { label: "Em branco", icon: <FilePlusIcon /> },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Criar solicitação" }))
    await expect(args.onClick).toHaveBeenCalledTimes(1)

    await userEvent.click(canvas.getByRole("button", { name: "Mais opções de criar" }))
    const item = await screen.findByRole("menuitem", { name: "Solicitação padrão" })
    await userEvent.click(item)
    await expect(onSelect).toHaveBeenCalledTimes(1)
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}
