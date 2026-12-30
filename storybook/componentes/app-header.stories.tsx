import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, screen, waitFor } from "storybook/test"
import { AppHeader } from "@/registry/servfaz/app-header"
import { SidebarProvider } from "@/registry/servfaz/sidebar"
import { acoesDaConta, aplicacoes } from "./app-shell.dados"

const meta = {
  title: "Componentes/App Header",
  component: AppHeader,
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="[--header-height:calc(var(--spacing)*14)]">
        <SidebarProvider className="min-h-0">
          <Story />
        </SidebarProvider>
      </div>
    ),
  ],
  args: {
    brand: { name: "Conecta", url: "#" },
    user: { name: "Nome Sobrenome", email: "voce@exemplo.com" },
    accountActions: acoesDaConta,
    apps: aplicacoes,
    search: { placeholder: "Busca" },
    notifications: 4,
  },
  argTypes: {
    apps: { control: false },
    accountActions: { control: false },
    linkComponent: { control: false },
  },
} satisfies Meta<typeof AppHeader>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

/** Botões do chat e das notificações pressionados, com o painel aberto. */
export const PaineisAbertos: Story = {
  name: "Chat e notificações pressionados",
  args: { aiActive: true, notificationsActive: true },
}

/** Só marca, notificações e conta. */
export const Minimo: Story = {
  name: "Mínimo",
  args: { showSearch: false, showAi: false, apps: undefined, notifications: 0 },
}

export const TesteAbrirProfile: Story = {
  name: "Teste: abrir o Profile pelo avatar",
  tags: ["!autodocs"],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /^Abrir menu da conta/ }))
    await waitFor(() => expect(screen.getByText("voce@exemplo.com")).toBeVisible())
    await expect(screen.getByRole("button", { name: "Sair da conta" })).toBeVisible()
  },
}
