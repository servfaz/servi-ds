import {
  ChartBarIcon,
  ChartLineIcon,
  ChatsCircleIcon,
  ClipboardTextIcon,
  CurrencyCircleDollarIcon,
  FileTextIcon,
  FolderIcon,
  GearIcon,
  HouseIcon,
  LifebuoyIcon,
  PackageIcon,
  ShoppingCartIcon,
  MoonIcon,
  SignOutIcon,
  SunIcon,
  TagIcon,
  TruckIcon,
  UsersIcon,
  UsersThreeIcon,
  WrenchIcon,
} from "@phosphor-icons/react"
import * as React from "react"
import { addons } from "storybook/preview-api"
import { UPDATE_GLOBALS } from "storybook/internal/core-events"
import { DARK_THEME, LIGHT_THEME, THEME_GLOBAL } from "../frame/docs-themes"
import { trocarTemaEmGota } from "./tema-em-gota"
import type { AppLauncherApp } from "@/registry/servfaz/app-launcher"
import type { AppModule, AppSidebarItem } from "@/registry/servfaz/app-sidebar"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/registry/servfaz/sidebar"

/*
 * Dados fictícios das stories do App Shell e das partes dele. Ficam só no
 * Storybook: os componentes publicados não trazem dado de exemplo.
 */

export const modulos: AppModule[][] = [
  [
    {
      title: "Inventário",
      icon: HouseIcon,
      groups: [
        {
          label: "Dia a dia",
          items: [
            { title: "Início", url: "/inicio", icon: HouseIcon },
            { title: "Clientes", url: "/clientes", icon: UsersIcon },
            { title: "Ordens de serviço", url: "/ordens", icon: ClipboardTextIcon, badge: 3 },
            { title: "Contratos", url: "/contratos", icon: FileTextIcon },
            { title: "Relatórios", url: "/relatorios", icon: ChartBarIcon },
          ],
        },
        {
          label: "Cadastros",
          items: [
            { title: "Serviços", url: "/servicos", icon: TagIcon },
            { title: "Equipe", url: "/equipe", icon: UsersThreeIcon, disabled: true },
          ],
        },
      ],
    },
    {
      title: "Compras",
      icon: ShoppingCartIcon,
      groups: [
        {
          label: "Pedidos",
          items: [
            { title: "Pedidos de compra", url: "/compras", icon: ShoppingCartIcon },
            { title: "Fornecedores", url: "/fornecedores", icon: UsersThreeIcon },
          ],
        },
      ],
    },
    { title: "Frota", icon: TruckIcon },
    { title: "Estoque", icon: PackageIcon },
  ],
  [
    { title: "Manutenção", icon: WrenchIcon },
    { title: "Pessoas", icon: UsersThreeIcon, disabled: true },
  ],
]

export const rodapeDoRail: AppModule[] = [{ title: "Configurações", icon: GearIcon }]

/*
 * Botão de tema das ações da conta. Mostra o tema atual (Tema claro com o sol,
 * Tema escuro com a lua) e, ao clicar, troca. Em um sistema real, a troca
 * fica a cargo do tema do próprio sistema; aqui alterna a classe .dark no
 * <html>, como o DS espera, em gota a partir do clique, e avisa o seletor de
 * tema do Storybook.
 */
function useModoEscuro() {
  const [escuro, setEscuro] = React.useState(() =>
    document.documentElement.classList.contains("dark")
  )
  React.useEffect(() => {
    const raiz = document.documentElement
    const observador = new MutationObserver(() => setEscuro(raiz.classList.contains("dark")))
    observador.observe(raiz, { attributes: true, attributeFilter: ["class"] })
    return () => observador.disconnect()
  }, [])
  return escuro
}

function BotaoTema() {
  const escuro = useModoEscuro()
  const trocar = (evento: React.MouseEvent<HTMLElement>) => {
    const proximo = !escuro
    // A troca aparece em gota, a partir do ponto do clique.
    trocarTemaEmGota(evento, () => {
      document.documentElement.classList.toggle("dark", proximo)
    })
    addons
      .getChannel()
      .emit(UPDATE_GLOBALS, { globals: { [THEME_GLOBAL]: proximo ? DARK_THEME : LIGHT_THEME } })
  }
  return (
    <SidebarMenuButton onClick={trocar}>
      {escuro ? <MoonIcon /> : <SunIcon />}
      <span>{escuro ? "Tema escuro" : "Tema claro"}</span>
    </SidebarMenuButton>
  )
}

/** Ações da conta no Profile aberto pelo avatar do cabeçalho. */
export const acoesDaConta = (
  <SidebarMenu>
    <SidebarMenuItem>
      <BotaoTema />
    </SidebarMenuItem>
    <SidebarMenuItem>
      <SidebarMenuButton>
        <SignOutIcon />
        <span>Sair da conta</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  </SidebarMenu>
)

export const aplicacoes: AppLauncherApp[] = [
  { name: "Conecta", url: "#", icon: ChatsCircleIcon, current: true },
  { name: "Logística", url: "#", icon: LifebuoyIcon },
  { name: "Faturamento", url: "#", icon: CurrencyCircleDollarIcon },
  { name: "Dossiê", url: "#", icon: FolderIcon },
  { name: "Cotação", url: "#", icon: ChartLineIcon },
]

export function Vazio({ texto }: { texto: string }) {
  return (
    <div className="flex flex-1 items-center justify-center rounded-(--radius-lg) border border-dashed border-(--color-border-default) p-4 text-center typo-sans-sm-regular text-(--color-foreground-muted)">
      {texto}
    </div>
  )
}

export function ConteudoDeExemplo() {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-4 p-4">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="aspect-video rounded-(--radius-xl) bg-(--color-background-subtle)" />
        <div className="aspect-video rounded-(--radius-xl) bg-(--color-background-subtle)" />
        <div className="aspect-video rounded-(--radius-xl) bg-(--color-background-subtle)" />
      </div>
      <div className="min-h-[50vh] flex-1 rounded-(--radius-xl) bg-(--color-background-subtle)" />
    </div>
  )
}
