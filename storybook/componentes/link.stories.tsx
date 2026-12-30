import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"

import { Link } from "@/registry/servfaz/link"

const meta = {
  title: "Componentes/Link",
  component: Link,
  parameters: { layout: "padded" },
  args: {
    href: "#",
    children: "Ver detalhes",
  },
  argTypes: {
    asChild: { control: false },
  },
} satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo editável pelos controles abaixo. O sublinhado aparece no hover. */
export const Playground: Story = {}

/** Dentro de um texto, o link acompanha o tamanho de fonte do parágrafo apenas na cor e no peso. */
export const NoTexto: Story = {
  name: "No texto",
  render: () => (
    <p className="typo-sans-sm-regular text-(--color-foreground-default)">
      Precisa de ajuda com o acesso? <Link href="#">Fale com o suporte</Link> ou consulte a{" "}
      <Link href="#">central de ajuda</Link>.
    </p>
  ),
}

/** Com asChild, o estilo vai para o link do roteador do sistema. */
export const ComoFilho: Story = {
  name: "Como filho",
  render: () => (
    <Link asChild>
      <a href="#">Link do roteador</a>
    </Link>
  ),
}

/** Sem destino disponível, use aria-disabled. */
export const Desabilitado: Story = {
  render: () => (
    <Link href="#" aria-disabled="true">
      Ver detalhes
    </Link>
  ),
}

export const TesteSublinhadoNoHover: Story = {
  name: "Teste: sublinhado no hover",
  tags: ["!autodocs"],
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Ver detalhes" })
    await expect(link).toHaveAttribute("href", "#")
    await userEvent.hover(link)
    await expect(getComputedStyle(link).textDecorationLine).toBe("underline")
  },
}
