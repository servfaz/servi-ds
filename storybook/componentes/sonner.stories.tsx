import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"

import { Button } from "@/registry/servfaz/button"
import { Toaster, toast } from "@/registry/servfaz/sonner"

const meta = {
  title: "Componentes/Sonner",
  component: Toaster,
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

/** Clique para ver cada tipo. */
export const Playground: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast("Cliente cadastrado", {
            description: "Ana Ribeiro já pode entrar no sistema.",
            action: { onClick: () => {} },
          })
        }
      >
        Padrão
      </Button>
      <Button variant="outline" onClick={() => toast("Alterações salvas", { variant: "sucesso" })}>
        Sucesso
      </Button>
      <Button variant="outline" onClick={() => toast("Nova versão disponível", { variant: "info" })}>
        Informação
      </Button>
      <Button variant="outline" onClick={() => toast("Sua sessão expira em 5 minutos", { variant: "aviso" })}>
        Aviso
      </Button>
      <Button variant="outline" onClick={() => toast("Não foi possível salvar", { variant: "erro" })}>
        Erro
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
            loading: "Enviando...",
            success: "Enviado",
            error: "Falhou",
          })
        }
      >
        Carregando
      </Button>
    </div>
  ),
}

export const TesteMostrar: Story = {
  name: "Teste: mostrar notificação",
  tags: ["!autodocs"],
  render: Playground.render,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Sucesso" }))
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByText("Alterações salvas")).toBeVisible()
  },
}

export const TesteAcaoDesfazer: Story = {
  name: "Teste: ação Desfazer",
  tags: ["!autodocs"],
  render: Playground.render,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Padrão" }))
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByRole("button", { name: "Desfazer" })).toBeVisible()
  },
}
