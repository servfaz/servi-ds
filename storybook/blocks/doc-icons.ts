import type { ComponentType } from "react"
import type { IconVariant } from "@servi-ds/icons"
import {
  Atom02Icon,
  BookOpenTextIcon,
  CheckmarkCircle02Icon,
  ComputerPhoneSyncIcon,
  ComputerTerminal01Icon,
  ContrastIcon,
  CubeIcon,
  File02Icon,
  FlashIcon,
  GeometricShapes01Icon,
  GitPullRequestIcon,
  Layers01Icon,
  LeftToRightListBulletIcon,
  MessageCircleMoreIcon,
  RefreshCwIcon,
  Rocket01Icon,
  SourceCodeIcon,
  SwatchIcon,
  UniversalAccessCircleIcon,
  UserAdd01Icon,
} from "@servi-ds/icons"
import { FigmaLogo, NextLogo, NodeLogo, ShadcnLogo, TailwindLogo } from "./brand-icons"

type DocIcon = ComponentType<{ className?: string; variant?: IconVariant }>

/**
 * Ícones que os blocos visuais do markdown (icon-cards, flow) aceitam pelo
 * nome, no campo `icon`. Nome desconhecido não mostra ícone. As tecnologias
 * citadas (node, next, tailwind, shadcn, figma) usam o próprio logo.
 */
const DOC_ICONS: Record<string, DocIcon> = {
  acessibilidade: UniversalAccessCircleIcon,
  ajuda: MessageCircleMoreIcon,
  arquivo: File02Icon,
  cadastro: UserAdd01Icon,
  camadas: Layers01Icon,
  check: CheckmarkCircle02Icon,
  codigo: SourceCodeIcon,
  componente: CubeIcon,
  figma: FigmaLogo,
  icones: GeometricShapes01Icon,
  livro: BookOpenTextIcon,
  lista: LeftToRightListBulletIcon,
  next: NextLogo,
  node: NodeLogo,
  pr: GitPullRequestIcon,
  produto: ComputerPhoneSyncIcon,
  publicar: Rocket01Icon,
  react: Atom02Icon,
  shadcn: ShadcnLogo,
  sincronizar: RefreshCwIcon,
  tailwind: TailwindLogo,
  tema: ContrastIcon,
  terminal: ComputerTerminal01Icon,
  tokens: SwatchIcon,
  velocidade: FlashIcon,
}

export function docIcon(name?: string): DocIcon | null {
  return name ? DOC_ICONS[name] ?? null : null
}
