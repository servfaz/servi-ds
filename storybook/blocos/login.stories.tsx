import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"

import Page from "@/registry/servfaz/blocks/login/page"

/*
 * Bloco Login (exemplo): a página que o sistema recebe ao instalar o bloco
 * login-exemplo. Login dos colaboradores da Servfaz, sem cadastro. Usa os
 * componentes Input, Button e Link, com envio simulado.
 */

const meta = {
  title: "Patterns/Login",
  component: Page,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>

/** Painel da marca à esquerda e formulário à direita. Abaixo de lg, a marca vira uma faixa no topo. */
export const Exemplo: Story = {}

export const TesteCamposVazios: Story = {
  name: "Teste: campos vazios",
  tags: ["!autodocs"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "Entrar" }))
    await expect(canvas.getByText("Informe o e-mail da Servfaz.")).toBeVisible()
    await expect(canvas.getByText("Informe a senha.")).toBeVisible()
  },
}

export const TesteMostrarSenha: Story = {
  name: "Teste: mostrar senha",
  tags: ["!autodocs"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const campo = canvas.getByLabelText("Senha", { selector: "input" })
    await expect(campo).toHaveAttribute("type", "password")
    await userEvent.click(canvas.getByRole("button", { name: "Mostrar senha" }))
    await expect(campo).toHaveAttribute("type", "text")
    await userEvent.click(canvas.getByRole("button", { name: "Ocultar senha" }))
    await expect(campo).toHaveAttribute("type", "password")
  },
}
