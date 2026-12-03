import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"

import { PackageIcon } from "@phosphor-icons/react"

import { Combobox, type ComboboxOption } from "@/registry/servfaz/combobox"

const unidades: ComboboxOption[] = [
  { value: "centro", label: "Unidade Centro" },
  { value: "joquei", label: "Unidade Jóquei" },
  { value: "leste", label: "Unidade Leste" },
  { value: "norte", label: "Unidade Norte" },
  { value: "sul", label: "Unidade Sul" },
  { value: "picos", label: "Unidade Picos", disabled: true },
]

type Args = {
  placeholder: string
  searchPlaceholder: string
  disabled: boolean
  invalid: boolean
}

const meta: Meta<Args> = {
  title: "Componentes/Combobox",
  args: {
    placeholder: "Escolha uma unidade",
    searchPlaceholder: "Buscar unidade...",
    disabled: false,
    invalid: false,
  },
  render: ({ invalid, ...args }) => <Combobox {...args} options={unidades} aria-invalid={invalid} />,
  decorators: [(Story) => <div className="w-72"><Story /></div>],
}

export default meta
type Story = StoryObj<Args>

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {}

export const Multipla: Story = {
  name: "Escolha múltipla",
  render: ({ invalid, ...args }) => (
    <Combobox {...args} options={unidades} aria-invalid={invalid} multiple placeholder="Escolha as unidades" />
  ),
}

export const TesteBuscarEscolher: Story = {
  name: "Teste: buscar e escolher",
  tags: ["!autodocs"],
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"))
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.type(await body.findByPlaceholderText("Buscar unidade..."), "joq")
    await userEvent.click(body.getByRole("option", { name: /Unidade Jóquei/ }))
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Unidade Jóquei")
  },
}

const itens: ComboboxOption[] = [
  {
    value: "luva",
    label: "Luva de procedimento",
    description: "Caixa com 100 unidades",
    media: <PackageIcon aria-hidden className="size-5 text-(--color-foreground-muted)" />,
  },
  {
    value: "mascara",
    label: "Máscara descartável",
    description: "Caixa com 50 unidades",
    media: <PackageIcon aria-hidden className="size-5 text-(--color-foreground-muted)" />,
  },
  {
    value: "alcool",
    label: "Álcool em gel 70%",
    description: "Frasco de 500 ml",
    media: <PackageIcon aria-hidden className="size-5 text-(--color-foreground-muted)" />,
  },
]

/** `media` e `description` montam a opção com miniatura e segunda linha. */
export const OpcaoRica: Story = {
  name: "Opção rica",
  render: ({ invalid, ...args }) => (
    <Combobox {...args} options={itens} aria-invalid={invalid} placeholder="Escolha um item" searchPlaceholder="Buscar itens..." />
  ),
}

/** `renderOption` troca o conteúdo inteiro da opção. */
export const OpcaoPersonalizada: Story = {
  name: "Opção personalizada",
  render: ({ invalid, ...args }) => (
    <Combobox
      {...args}
      options={itens}
      aria-invalid={invalid}
      placeholder="Escolha um item"
      searchPlaceholder="Buscar itens..."
      renderOption={(option, { selected }) => (
        <div className="flex items-center justify-between gap-2">
          <span className="truncate">{option.label}</span>
          <span className="typo-sans-xs-regular text-(--color-foreground-muted)">
            {selected ? "Escolhido" : option.description}
          </span>
        </div>
      )}
    />
  ),
}

/** `preview` mostra um painel ao lado da lista com a opção em destaque. */
export const ComPreview: Story = {
  name: "Com preview",
  render: ({ invalid, ...args }) => (
    <Combobox
      {...args}
      options={itens}
      aria-invalid={invalid}
      placeholder="Escolha um item"
      searchPlaceholder="Buscar itens..."
      preview={(option) => (
        <div className="flex flex-col gap-1">
          <p className="typo-sans-sm-semibold text-(--color-foreground-emphasis)">{option.label}</p>
          <p className="typo-sans-sm-regular text-(--color-foreground-muted)">{option.description}</p>
        </div>
      )}
    />
  ),
}

export const TesteOpcaoRica: Story = {
  name: "Teste: opção rica",
  tags: ["!autodocs"],
  render: OpcaoRica.render,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"))
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByText("Caixa com 100 unidades")).toBeVisible()
    await userEvent.type(body.getByPlaceholderText("Buscar itens..."), "alcool")
    await userEvent.click(await body.findByRole("option", { name: /Álcool em gel/ }))
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Álcool em gel 70%")
  },
}

export const TestePreview: Story = {
  name: "Teste: preview da opção em destaque",
  tags: ["!autodocs"],
  render: ComPreview.render,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"))
    const body = within(canvasElement.ownerDocument.body)
    await body.findByRole("option", { name: /Luva de procedimento/ })
    await userEvent.hover(body.getByRole("option", { name: /Máscara descartável/ }))
    const preview = canvasElement.ownerDocument.querySelector('[data-slot="combobox-preview"]')
    await expect(preview).toHaveTextContent("Caixa com 50 unidades")
  },
}
