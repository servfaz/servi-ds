import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { QuantityInput } from "@/registry/servfaz/quantity-input"

const meta = {
  title: "Componentes/Quantity Input",
  component: QuantityInput,
  args: {
    "aria-label": "Quantidade solicitada",
    defaultValue: 16,
    min: 0,
    size: "default",
    disabled: false,
    onValueChange: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["default", "sm"] },
    status: { control: "inline-radio", options: ["default", "invalid", "success"] },
    max: { control: { type: "number" } },
  },
} satisfies Meta<typeof QuantityInput>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <QuantityInput {...args} size="default" aria-label="Quantidade, tamanho default" />
      <QuantityInput {...args} size="sm" aria-label="Quantidade, tamanho sm" />
    </div>
  ),
}

export const Vazio: Story = {
  args: { defaultValue: null, placeholder: "0" },
}

export const Invalido: Story = {
  name: "Inválido",
  args: { defaultValue: 0, status: "invalid" },
}

export const Desabilitado: Story = {
  args: { disabled: true },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteSoDigitos: Story = {
  name: "Teste: só aceita dígitos",
  tags: ["!autodocs"],
  args: { defaultValue: null },
  play: async ({ args, canvas, userEvent }) => {
    const campo = canvas.getByRole("textbox", { name: "Quantidade solicitada" })
    await userEvent.type(campo, "ab")
    await expect(campo).toHaveValue("")
    await userEvent.type(campo, "1x2")
    await expect(campo).toHaveValue("12")
    await expect(args.onValueChange).toHaveBeenLastCalledWith(12)
    await userEvent.clear(campo)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
  },
}

export const TesteLimites: Story = {
  name: "Teste: limites e setas",
  tags: ["!autodocs"],
  args: { defaultValue: null, min: 1, max: 50 },
  play: async ({ args, canvas, userEvent }) => {
    const campo = canvas.getByRole("textbox", { name: "Quantidade solicitada" })
    await userEvent.type(campo, "80")
    await userEvent.tab()
    await expect(campo).toHaveValue("50")
    await expect(args.onValueChange).toHaveBeenLastCalledWith(50)
    await userEvent.click(campo)
    await userEvent.keyboard("{ArrowUp}")
    await expect(campo).toHaveValue("50")
    await userEvent.keyboard("{ArrowDown}")
    await expect(campo).toHaveValue("49")
  },
}
