import type { Meta, StoryObj } from "@storybook/react-vite"
import { Profile } from "@/registry/servfaz/profile"
import { SidebarProvider } from "@/registry/servfaz/sidebar"
import { acoesDaConta } from "./app-shell.dados"

const meta = {
  title: "Componentes/Profile",
  component: Profile,
  parameters: { layout: "centered" },
  // O SidebarMenuButton das ações precisa do contexto da sidebar.
  decorators: [
    (Story) => (
      <SidebarProvider className="min-h-0 w-auto">
        <Story />
      </SidebarProvider>
    ),
  ],
  args: {
    name: "Nome Sobrenome",
    email: "voce@exemplo.com",
    showBadge: true,
    actions: acoesDaConta,
  },
  argTypes: {
    actions: { control: false },
    avatarSrc: { control: "text" },
    bannerSrc: { control: "text" },
  },
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

/** Sem o slot de ações, o rodapé não aparece. */
export const SemAcoes: Story = { name: "Sem ações", args: { actions: undefined } }

/** Sem o indicador de status no avatar. */
export const SemIndicador: Story = { name: "Sem indicador", args: { showBadge: false } }
