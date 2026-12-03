import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, screen, waitFor } from "storybook/test"

import { ProductThumbnail } from "@/registry/servfaz/product-thumbnail"

// Imagem de exemplo embutida (SVG), sem depender de endereço externo.
const luva =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#e8e4da"/><path d="M30 78V44c0-4 6-4 6 0v-14c0-4 6-4 6 0v-6c0-4 6-4 6 0v6c0-4 6-4 6 0v14c0-4 6-4 6 0v12l6-6c3-3 7 1 5 4L60 78z" fill="#b5835a"/></svg>`
  )

const meta = {
  title: "Componentes/Product Thumbnail",
  component: ProductThumbnail,
  args: {
    src: luva,
    alt: "Luva de vaqueta M",
    size: 48,
  },
  argTypes: {
    size: { control: "inline-radio", options: [32, 48, 96] },
    previewable: { control: "boolean" },
  },
} satisfies Meta<typeof ProductThumbnail>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. Clique para ampliar. */
export const Playground: Story = {}

export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex items-end gap-4">
      <ProductThumbnail {...args} size={32} />
      <ProductThumbnail {...args} size={48} />
      <ProductThumbnail {...args} size={96} />
    </div>
  ),
}

export const SemImagem: Story = {
  name: "Sem imagem",
  args: { src: undefined, alt: "Saco de lixo preto 100 L" },
  render: (args) => (
    <div className="flex items-end gap-4">
      <ProductThumbnail {...args} size={32} />
      <ProductThumbnail {...args} size={48} />
      <ProductThumbnail {...args} size={96} />
    </div>
  ),
}

export const SemPrevia: Story = {
  name: "Sem prévia",
  args: { previewable: false },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteAmpliar: Story = {
  name: "Teste: ampliar imagem",
  tags: ["!autodocs"],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ampliar imagem: Luva de vaqueta M" }))
    const dialogo = await screen.findByRole("dialog")
    await expect(dialogo).toHaveAccessibleName("Luva de vaqueta M")
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  },
}
