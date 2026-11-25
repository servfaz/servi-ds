import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"
import { ClipboardTextIcon, ClockCounterClockwiseIcon, FileIcon, StackIcon } from "@phosphor-icons/react"

import { RadioCard, RadioCardGroup } from "@/registry/servfaz/radio-card"

const meta = {
  title: "Componentes/Radio Card",
  component: RadioCardGroup,
  parameters: { layout: "padded" },
  args: {
    columns: 2,
    defaultValue: "padrao",
    "aria-label": "Montar a partir de",
    onValueChange: fn(),
  },
  argTypes: {
    columns: { control: "inline-radio", options: [1, 2, 3] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RadioCardGroup>

export default meta
type Story = StoryObj<typeof meta>

function Opcoes() {
  return (
    <>
      <RadioCard
        value="padrao"
        icon={<StackIcon />}
        title="Solicitação padrão"
        description="Itens e quantidades do padrão do posto."
      />
      <RadioCard
        value="anterior"
        icon={<ClockCounterClockwiseIcon />}
        title="Solicitação anterior"
        description="Repete a SOL-0142, de outubro."
      />
      <RadioCard
        value="contagem"
        icon={<ClipboardTextIcon />}
        title="Contagem do posto"
        description="Contagem de 12/11/2026."
      />
      <RadioCard
        value="branco"
        icon={<FileIcon />}
        title="Em branco"
        description="Itens do contrato com quantidade zerada."
      />
    </>
  )
}

/** Exemplo editável pelos controles abaixo. */
export const Playground: Story = {
  render: (args) => (
    <RadioCardGroup {...args}>
      <Opcoes />
    </RadioCardGroup>
  ),
}

export const ComOpcaoDesabilitada: Story = {
  name: "Com opção desabilitada",
  render: (args) => (
    <RadioCardGroup {...args}>
      <RadioCard
        value="padrao"
        icon={<StackIcon />}
        title="Solicitação padrão"
        description="Itens e quantidades do padrão do posto."
      />
      <RadioCard
        value="contagem"
        icon={<ClipboardTextIcon />}
        title="Contagem do posto"
        description="Contagem de 12/11/2026."
        disabled
        disabledReason="Sem contagem no período."
      />
    </RadioCardGroup>
  ),
}

export const SemIcone: Story = {
  name: "Sem ícone",
  args: { defaultValue: "mensal" },
  render: (args) => (
    <RadioCardGroup {...args} aria-label="Periodicidade">
      <RadioCard value="mensal" title="Mensal" description="Uma solicitação por mês." />
      <RadioCard value="bimestral" title="Bimestral" description="Uma solicitação a cada dois meses." />
    </RadioCardGroup>
  ),
}

export const UmaColuna: Story = {
  name: "Uma coluna",
  args: { columns: 1 },
  render: (args) => (
    <RadioCardGroup {...args}>
      <Opcoes />
    </RadioCardGroup>
  ),
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteEscolher: Story = {
  name: "Teste: escolher opção",
  tags: ["!autodocs"],
  render: (args) => (
    <RadioCardGroup {...args}>
      <RadioCard value="padrao" title="Solicitação padrão" />
      <RadioCard value="anterior" title="Solicitação anterior" />
      <RadioCard
        value="contagem"
        title="Contagem do posto"
        disabled
        disabledReason="Sem contagem no período."
      />
    </RadioCardGroup>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const anterior = canvas.getByRole("radio", { name: "Solicitação anterior" })
    await userEvent.click(anterior)
    await expect(anterior).toBeChecked()
    await expect(args.onValueChange).toHaveBeenCalledWith("anterior")

    const contagem = canvas.getByRole("radio", { name: "Contagem do posto" })
    await expect(contagem).toBeDisabled()
    await userEvent.click(contagem)
    await expect(contagem).not.toBeChecked()
    await expect(anterior).toBeChecked()
  },
}
