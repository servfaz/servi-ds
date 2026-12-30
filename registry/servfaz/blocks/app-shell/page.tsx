"use client"

import {
  ChartColumnIcon,
  ChartLineIcon,
  ClipboardListIcon,
  DollarCircleIcon,
  File02Icon,
  Folder01Icon,
  Home03Icon,
  LifebuoyIcon,
  MessageMultiple01Icon,
  PackageIcon,
  Settings01Icon,
  ShoppingCart01Icon,
  Tag01Icon,
  TruckIcon,
  UserGroupIcon,
  UserMultipleIcon,
  Wrench01Icon,
} from "@servi-ds/icons"

import {
  AppShell,
  type AppLauncherApp,
  type AppModule,
} from "@/components/ui/app-shell"

/*
 * Exemplo de uso do AppShell, instalado como página em /app-shell.
 * Mostra a configuração completa com dados fictícios: troque pelos módulos,
 * menus, rotas e usuário do sistema. Para todas as telas logadas, use o
 * AppShell no layout (ex.: src/app/(sistema)/layout.tsx), com o `Link` do
 * Next.js em `linkComponent` e `usePathname()` em `currentPath`.
 * Este arquivo é do sistema: pode editar ou apagar. O AppShell em
 * components/ui é do Servi DS e não deve ser editado.
 */

const modulos: AppModule[][] = [
  [
    {
      title: "Inventário",
      icon: Home03Icon,
      groups: [
        {
          label: "Dia a dia",
          items: [
            { title: "Início", url: "/app-shell", icon: Home03Icon },
            { title: "Clientes", url: "/app-shell/clientes", icon: UserMultipleIcon },
            { title: "Ordens de serviço", url: "/app-shell/ordens", icon: ClipboardListIcon, badge: 3 },
            { title: "Contratos", url: "/app-shell/contratos", icon: File02Icon },
            { title: "Relatórios", url: "/app-shell/relatorios", icon: ChartColumnIcon },
          ],
        },
        {
          label: "Cadastros",
          items: [
            { title: "Serviços", url: "/app-shell/servicos", icon: Tag01Icon },
            { title: "Equipe", url: "/app-shell/equipe", icon: UserGroupIcon, disabled: true },
          ],
        },
      ],
    },
    {
      title: "Compras",
      icon: ShoppingCart01Icon,
      groups: [
        {
          label: "Pedidos",
          items: [{ title: "Pedidos de compra", url: "/app-shell/compras", icon: ShoppingCart01Icon }],
        },
      ],
    },
    { title: "Frota", icon: TruckIcon },
    { title: "Estoque", icon: PackageIcon },
  ],
  [
    { title: "Manutenção", icon: Wrench01Icon },
    { title: "Pessoas", icon: UserGroupIcon, disabled: true },
  ],
]

const rodapeDoRail: AppModule[] = [{ title: "Configurações", icon: Settings01Icon }]

const aplicacoes: AppLauncherApp[] = [
  { name: "Conecta", url: "#", icon: MessageMultiple01Icon, current: true },
  { name: "Logística", url: "#", icon: LifebuoyIcon },
  { name: "Faturamento", url: "#", icon: DollarCircleIcon },
  { name: "Dossiê", url: "#", icon: Folder01Icon },
  { name: "Cotação", url: "#", icon: ChartLineIcon },
]

function Vazio({ texto }: { texto: string }) {
  return (
    <div className="flex flex-1 items-center justify-center rounded-(--radius-lg) border border-dashed border-(--color-border-default) p-4 text-center typo-sans-sm-regular text-(--color-foreground-muted)">
      {texto}
    </div>
  )
}

export default function AppShellExemplo() {
  return (
    <AppShell
      brand={{ name: "Conecta", url: "/app-shell" }}
      user={{ name: "Nome Sobrenome" }}
      modules={modulos}
      railFooter={rodapeDoRail}
      currentPath="/app-shell"
      apps={aplicacoes}
      search={{ placeholder: "Busca" }}
      notifications={4}
      aiPanel={{ description: "Converse com a assistente de IA.", content: <Vazio texto="Conteúdo do chat com a IA." /> }}
      notificationsPanel={{ description: "Avisos e pendências do sistema.", content: <Vazio texto="Lista de notificações." /> }}
    >
      <div className="flex w-full min-w-0 flex-1 flex-col gap-4 p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="aspect-video rounded-(--radius-xl) bg-(--color-background-subtle)" />
          <div className="aspect-video rounded-(--radius-xl) bg-(--color-background-subtle)" />
          <div className="aspect-video rounded-(--radius-xl) bg-(--color-background-subtle)" />
        </div>
        <div className="min-h-[50vh] flex-1 rounded-(--radius-xl) bg-(--color-background-subtle)" />
      </div>
    </AppShell>
  )
}
