import {
  ChartColumnIcon,
  ChartLineIcon,
  ClipboardListIcon,
  DollarCircleIcon,
  File02Icon,
  Folder01Icon,
  Home03Icon,
  LifebuoyIcon,
  Logout01Icon,
  MessageMultiple01Icon,
  Moon02Icon,
  PackageIcon,
  Settings01Icon,
  ShoppingCart01Icon,
  Sun03Icon,
  Tag01Icon,
  TruckIcon,
  UserGroupIcon,
  UserMultipleIcon,
  Wrench01Icon,
} from "@servi-ds/icons"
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
      icon: Home03Icon,
      groups: [
        {
          label: "Dia a dia",
          items: [
            { title: "Início", url: "/inicio", icon: Home03Icon },
            { title: "Clientes", url: "/clientes", icon: UserMultipleIcon },
            { title: "Ordens de serviço", url: "/ordens", icon: ClipboardListIcon, badge: 3 },
            { title: "Contratos", url: "/contratos", icon: File02Icon },
            { title: "Relatórios", url: "/relatorios", icon: ChartColumnIcon },
          ],
        },
        {
          label: "Cadastros",
          items: [
            { title: "Serviços", url: "/servicos", icon: Tag01Icon },
            { title: "Equipe", url: "/equipe", icon: UserGroupIcon, disabled: true },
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
          items: [
            { title: "Pedidos de compra", url: "/compras", icon: ShoppingCart01Icon },
            { title: "Fornecedores", url: "/fornecedores", icon: UserGroupIcon },
          ],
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

export const rodapeDoRail: AppModule[] = [{ title: "Configurações", icon: Settings01Icon }]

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
      {escuro ? <Moon02Icon /> : <Sun03Icon />}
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
        <Logout01Icon />
        <span>Sair da conta</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  </SidebarMenu>
)

export const aplicacoes: AppLauncherApp[] = [
  { name: "Conecta", url: "#", icon: MessageMultiple01Icon, current: true },
  { name: "Logística", url: "#", icon: LifebuoyIcon },
  { name: "Faturamento", url: "#", icon: DollarCircleIcon },
  { name: "Dossiê", url: "#", icon: Folder01Icon },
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
