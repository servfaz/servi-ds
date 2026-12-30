import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"
import { ClockCounterClockwiseIcon, FileTextIcon, ListChecksIcon } from "@phosphor-icons/react"

import { AppPanelLayout } from "@/registry/servfaz/app-panel-layout"
import { SidebarProvider } from "@/registry/servfaz/sidebar"

function Conteudo() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="h-24 rounded-(--radius-xl) bg-(--color-background-subtle)" />
      <div className="min-h-[50vh] flex-1 rounded-(--radius-xl) bg-(--color-background-subtle)" />
    </div>
  )
}

function Texto({ children }: { children: React.ReactNode }) {
  return (
    <p className="typo-sans-sm-regular text-(--color-foreground-muted)">{children}</p>
  )
}

const paineis = [
  { id: "resumo", title: "Resumo", icon: FileTextIcon, content: <Texto>Conteúdo do resumo.</Texto> },
  { id: "atividade", title: "Atividade", icon: ClockCounterClockwiseIcon, content: <Texto>Conteúdo da atividade.</Texto> },
  { id: "tarefas", title: "Tarefas", icon: ListChecksIcon },
]

const meta = {
  title: "Componentes/App Panel Layout",
  component: AppPanelLayout,
  parameters: { layout: "fullscreen" },
  args: {
    panels: paineis,
    onPanelChange: fn(),
    children: <Conteudo />,
  },
  argTypes: {
    panels: { control: false },
    children: { control: false },
    panel: { control: false },
    defaultPanel: { control: "select", options: [null, "resumo", "atividade", "tarefas"] },
  },
  decorators: [
    (Story) => (
      <SidebarProvider className="[--header-height:calc(var(--spacing)*0)] [--side-panel-width:calc(var(--spacing)*90)] [--side-panel-min-width:calc(var(--spacing)*90)] [--side-panel-max-width:calc(var(--spacing)*120)]">
        <Story />
      </SidebarProvider>
    ),
  ],
} satisfies Meta<typeof AppPanelLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const PainelAberto: Story = {
  args: { defaultPanel: "resumo" },
}

export const PainelVazio: Story = {
  name: "Painel vazio",
  args: { defaultPanel: "tarefas" },
}

export const TesteAbrirETrocar: Story = {
  name: "Teste: abrir e trocar de painel",
  tags: ["!autodocs"],
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByRole("complementary")).toBeNull()
    await userEvent.click(canvas.getByRole("button", { name: "Resumo" }))
    await expect(canvas.getByRole("complementary", { name: "Resumo" })).toBeVisible()
    await expect(args.onPanelChange).toHaveBeenLastCalledWith("resumo")
    await userEvent.click(canvas.getByRole("button", { name: "Atividade" }))
    await expect(canvas.getByRole("complementary", { name: "Atividade" })).toBeVisible()
    await expect(canvas.queryByRole("complementary", { name: "Resumo" })).toBeNull()
  },
}

export const TesteFechar: Story = {
  name: "Teste: fechar pelo X, pelo ícone e por Esc",
  tags: ["!autodocs"],
  args: { defaultPanel: "resumo" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Fechar painel" }))
    await expect(canvas.queryByRole("complementary")).toBeNull()
    await userEvent.click(canvas.getByRole("button", { name: "Atividade" }))
    await userEvent.click(canvas.getByRole("button", { name: "Atividade" }))
    await expect(canvas.queryByRole("complementary")).toBeNull()
    await userEvent.click(canvas.getByRole("button", { name: "Tarefas" }))
    await expect(canvas.getByRole("complementary", { name: "Tarefas" })).toBeVisible()
    await userEvent.keyboard("{Escape}")
    await expect(canvas.queryByRole("complementary")).toBeNull()
  },
}
