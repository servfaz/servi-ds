import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, screen, waitFor } from "storybook/test"
import { PackageIcon } from "@phosphor-icons/react"

import { Button } from "@/registry/servfaz/button"
import { SearchSelectDialog, type SearchSelectItem } from "@/registry/servfaz/search-select-dialog"

type ItemCatalogo = SearchSelectItem & {
  nome: string
  sku: string
  preco: string
}

const catalogo: ItemCatalogo[] = [
  { value: "luva-vaqueta-m", nome: "Luva de vaqueta M", sku: "EPI-0142", preco: "R$ 12,50/un", keywords: ["Luva de vaqueta M", "EPI-0142"] },
  { value: "papel-toalha", nome: "Papel toalha interfolhado", sku: "LIM-2210", preco: "R$ 18,90/un", keywords: ["Papel toalha interfolhado", "LIM-2210"] },
  { value: "detergente-5l", nome: "Detergente neutro 5 L", sku: "LIM-0831", preco: "R$ 24,00/un", keywords: ["Detergente neutro 5 L", "LIM-0831"], present: true },
  { value: "saco-lixo-100", nome: "Saco de lixo preto 100 L reforçado", sku: "LIM-1007", preco: "R$ 0,85/un", keywords: ["Saco de lixo preto 100 L reforçado", "LIM-1007"] },
  { value: "agua-sanitaria", nome: "Água sanitária 1 L", sku: "LIM-0310", preco: "R$ 4,20/un", keywords: ["Água sanitária 1 L", "LIM-0310"] },
  { value: "bota-pvc-40", nome: "Bota de PVC 40", sku: "EPI-0420", preco: "R$ 39,90/un", keywords: ["Bota de PVC 40", "EPI-0420"] },
]

function Midia() {
  return (
    <span className="flex size-12 items-center justify-center rounded-(--radius-md) border border-(--color-border-default) bg-(--color-background-subtle) text-(--color-foreground-muted)">
      <PackageIcon className="size-5" aria-hidden />
    </span>
  )
}

function renderItem(item: ItemCatalogo) {
  return {
    media: <Midia />,
    content: (
      <>
        <span className="text-(--color-foreground-emphasis)">{item.nome}</span>
        <span className="typo-sans-xs-regular text-(--color-foreground-muted)">{item.sku}</span>
      </>
    ),
    end: <span className="typo-sans-sm-regular text-(--color-foreground-muted) tabular-nums">{item.preco}</span>,
  }
}

type CatalogoDialogProps = React.ComponentProps<typeof SearchSelectDialog<ItemCatalogo>>

/** Botão que abre o modal; o resto vem dos controles da story. */
function ComGatilho({ onConfirm, ...args }: CatalogoDialogProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Buscar no catálogo
      </Button>
      <SearchSelectDialog<ItemCatalogo>
        {...args}
        open={open}
        onOpenChange={setOpen}
        onConfirm={(values) => {
          onConfirm(values)
          setOpen(false)
        }}
      />
    </>
  )
}

const meta = {
  title: "Componentes/Search Select Dialog",
  component: SearchSelectDialog<ItemCatalogo>,
  args: {
    title: "Adicionar itens",
    description: "Só itens do contrato. Itens que já estão na solicitação ficam no fim.",
    items: catalogo,
    renderItem,
    searchPlaceholder: "Buscar por nome ou código...",
    searchLabel: "Buscar no catálogo",
    cancelLabel: "Cancelar",
    onConfirm: fn(),
  },
  argTypes: {
    items: { control: false },
    renderItem: { control: false },
    presentBadge: { control: false },
    empty: { control: false },
  },
  render: (args) => <ComGatilho {...args} />,
} satisfies Meta<typeof SearchSelectDialog<ItemCatalogo>>

export default meta
type Story = StoryObj<typeof meta>

/** Abra o modal pelo botão. Itens que já estão no destino ficam no fim. */
export const Playground: Story = {}

export const ComRotulosProprios: Story = {
  name: "Com rótulos próprios",
  args: {
    title: "Editar solicitação padrão",
    confirmLabel: (count: number) => (count === 1 ? "Adicionar 1 item ao padrão" : `Adicionar ${count} itens ao padrão`),
    empty: "Nenhum item do contrato encontrado. Item fora do contrato não pode ser pedido.",
  },
}

// Testes de interação: rodam no Run tests e no Vitest. Ficam fora da página
// de docs (tag !autodocs) e aparecem só no Storybook local.

export const TesteBuscarEConfirmar: Story = {
  name: "Teste: buscar, marcar e confirmar",
  tags: ["!autodocs"],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Buscar no catálogo" }))
    const dialog = await screen.findByRole("dialog")
    const busca = screen.getByRole("searchbox", { name: "Buscar no catálogo" })

    await userEvent.type(busca, "lim")
    await waitFor(() => expect(screen.queryByText("Luva de vaqueta M")).toBeNull())
    await expect(screen.getByText("Papel toalha interfolhado")).toBeInTheDocument()

    await userEvent.clear(busca)
    await userEvent.click(screen.getByRole("checkbox", { name: /Luva de vaqueta M/ }))
    await userEvent.click(screen.getByText("Bota de PVC 40"))
    await expect(dialog).toHaveTextContent("2 itens selecionados")

    await expect(screen.getByRole("checkbox", { name: /Detergente neutro 5 L/ })).toBeDisabled()

    await userEvent.click(screen.getByRole("button", { name: "Adicionar 2 itens" }))
    await expect(args.onConfirm).toHaveBeenCalledWith(["luva-vaqueta-m", "bota-pvc-40"])
  },
}
