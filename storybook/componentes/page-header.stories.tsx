import type { Meta, StoryObj } from "@storybook/react-vite"
import { DotsThreeIcon, FileArrowUpIcon, PlusIcon, StackIcon } from "@phosphor-icons/react"

import { Badge } from "@/registry/servfaz/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/servfaz/breadcrumb"
import { Button } from "@/registry/servfaz/button"
import { PageHeader } from "@/registry/servfaz/page-header"
import { SplitButton } from "@/registry/servfaz/split-button"

const trilha = (
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Solicitações</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Posto Central · Janeiro de 2027</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
)

const meta = {
  title: "Componentes/Page Header",
  component: PageHeader,
  parameters: { layout: "padded" },
  args: {
    title: "Posto Central · Janeiro de 2027",
    description: "Prazo de envio: 20/12/2026",
  },
  argTypes: {
    breadcrumb: { control: false },
    status: { control: false },
    actions: { control: false },
    primaryAction: { control: false },
  },
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

/** Exemplo completo, editável pelos controles abaixo. */
export const Playground: Story = {
  args: {
    breadcrumb: trilha,
    status: (
      <Badge variant="light" color="neutral">
        Em andamento
      </Badge>
    ),
    actions: (
      <>
        <SplitButton
          variant="outline"
          label="Adicionar itens"
          icon={<PlusIcon />}
          menuLabel="Mais opções de adicionar itens"
          items={[
            { label: "Importar planilha", icon: <FileArrowUpIcon /> },
            { type: "separator" },
            { label: "Editar solicitação padrão", icon: <StackIcon /> },
          ]}
        />
        <Button variant="ghost" size="icon" aria-label="Mais ações">
          <DotsThreeIcon />
        </Button>
      </>
    ),
  },
}

export const SoTitulo: Story = {
  name: "Só título",
  args: { title: "Solicitações", description: undefined },
}

export const ComAcaoPrincipal: Story = {
  name: "Com ação principal",
  args: {
    title: "Solicitações",
    description: undefined,
    primaryAction: (
      <Button>
        <PlusIcon />
        Criar solicitação
      </Button>
    ),
  },
}

export const ComHierarquiaDeAcoes: Story = {
  name: "Com hierarquia de ações",
  args: {
    breadcrumb: trilha,
    actions: <Button variant="outline">Exportar</Button>,
    primaryAction: <Button>Enviar solicitação</Button>,
  },
}

export const TelaEstreita: Story = {
  name: "Tela estreita",
  args: ComHierarquiaDeAcoes.args,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
}
