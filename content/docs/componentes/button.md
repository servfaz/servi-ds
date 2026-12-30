---
title: Button
name: button
description: Botão com a identidade visual da Servfaz.
updated: "2026-12-15"
---

# Documentação

## Instalação

```bash
npx shadcn@latest add https://ds.servfaz.app/r/button.json
```

O comando instala junto:

- Pacotes: `@radix-ui/react-slot`, `class-variance-authority`
- Registry: [`tokens`](https://ds.servfaz.app/r/tokens.json), com as camadas Primitiva e Semântica de tokens

## Uso

O Button renderiza um `<button>` nativo e aceita todas as props dele. Use os controles abaixo do exemplo para testar variante, tamanho e estado desabilitado.

```tsx demo=Playground controls
import { Button } from "@/components/ui/button"

export function Demo() {
  return <Button>Button</Button>
}
```

## Variantes

A prop `variant` define o estilo visual. O padrão é `default`.

- `default`: fundo preenchido na cor escolhida. É a ação principal da tela.
- `outline`: fundo e borda de controle neutro, para ações de apoio.
- `ghost`: sem fundo e sem borda; ganha fundo suave no hover.

A prop `color` define a cor: `brand` (padrão) ou `danger`, para ações que excluem ou não têm volta. No `outline` danger, só o texto fica na cor de perigo; fundo e borda continuam neutros.

```tsx demo=Variantes
import { Button } from "@/components/ui/button"

export function Demo() {
  return (
    <>
      <Button variant="default">default</Button>
      <Button variant="outline">outline</Button>
      <Button variant="ghost">ghost</Button>
      <Button color="danger" variant="default">default</Button>
      <Button color="danger" variant="outline">outline</Button>
      <Button color="danger" variant="ghost">ghost</Button>
    </>
  )
}
```

As variantes `secondary`, `destructive`, `light` e `link` continuam funcionando, mas estão descontinuadas: `destructive` vira `color="danger"`, e o link passa a ser um componente próprio.

## Plataforma

A prop `platform` aceita `desktop` (padrão) e `mobile`. No `mobile` o botão fica redondo e mais alto (44px no tamanho `default`), para facilitar o toque.

```tsx demo=Plataformas
import { Button } from "@/components/ui/button"

export function Demo() {
  return <Button platform="mobile">Button</Button>
}
```

## Tamanhos

A prop `size` aceita `xs`, `sm`, `default` e `lg`. Os tamanhos `icon-xs`, `icon-sm`, `icon` e `icon-lg` geram um botão quadrado para conter só um ícone, nas mesmas alturas. Nesse caso, passe `aria-label` para que leitores de tela anunciem a ação.

```tsx demo=Tamanhos
import { Add01Icon } from "@servi-ds/icons"
import { Button } from "@/components/ui/button"

export function Demo() {
  return (
    <>
      <Button size="xs">xs</Button>
      <Button size="sm">sm</Button>
      <Button size="default">default</Button>
      <Button size="lg">lg</Button>
      <Button size="icon-xs" aria-label="Adicionar">
        <Add01Icon />
      </Button>
      <Button size="icon-sm" aria-label="Adicionar">
        <Add01Icon />
      </Button>
      <Button size="icon" aria-label="Adicionar">
        <Add01Icon />
      </Button>
      <Button size="icon-lg" aria-label="Adicionar">
        <Add01Icon />
      </Button>
    </>
  )
}
```

## Com ícone

Ícones do Servi Icons entram como filhos, antes ou depois do texto. O Button aplica o tamanho de ícone de cada tamanho de botão (`size-4` no padrão, `size-3` no `xs`) quando o ícone não define um tamanho próprio, e mantém um espaço fixo entre ícone e texto. O traço dos ícones em stroke fica em 1.75.

```tsx demo=ComIcone
import { Add01Icon, ArrowRight02Icon } from "@servi-ds/icons"
import { Button } from "@/components/ui/button"

export function Demo() {
  return (
    <>
      <Button>
        <Add01Icon />
        Novo pedido
      </Button>
      <Button variant="outline">
        Continuar
        <ArrowRight02Icon />
      </Button>
    </>
  )
}
```

## Desabilitado

Com `disabled`, o botão deixa de receber clique e foco. Em `default` e `outline`, fundo, borda e texto passam para os tokens neutros de desabilitado e a sombra some. Em `ghost`, só o texto muda.

```tsx demo=Desabilitado
import { Button } from "@/components/ui/button"

export function Demo() {
  return (
    <>
      <Button variant="default" disabled>default</Button>
      <Button variant="outline" disabled>outline</Button>
      <Button variant="ghost" disabled>ghost</Button>
    </>
  )
}
```

## Como link (asChild)

Com `asChild`, o Button não renderiza o próprio `<button>`. Ele repassa os estilos e as props para o elemento filho, usando o `Slot` do Radix. Use para links de navegação com aparência de botão.

```tsx demo=ComoLink
import { Button } from "@/components/ui/button"

export function Demo() {
  return (
    <Button asChild>
      <a href="/pedidos">Ver pedidos</a>
    </Button>
  )
}
```

Para aplicar os estilos do botão em um componente que não aceita filhos dessa forma, use a função `buttonVariants`, descrita na aba Props.

## Estados

| Estado | Como acontece |
| --- | --- |
| Default | Estado inicial |
| Hover | Ponteiro sobre o botão (`:hover`) |
| Pressed | Botão sendo pressionado (`:active`) |
| Focus | Foco por teclado (`:focus-visible`) |
| Disabled | Prop `disabled` |

# Props

## Button

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `variant` | `"default"` \| `"outline"` \| `"ghost"` | `"default"` | Estilo visual do botão. Aceita também `secondary`, `destructive`, `light` e `link`, descontinuadas. |
| `color` | `"brand"` \| `"danger"` | `"brand"` | Cor do botão. |
| `platform` | `"desktop"` \| `"mobile"` | `"desktop"` | No `mobile`, botão redondo e mais alto. |
| `size` | `"default"` \| `"xs"` \| `"sm"` \| `"lg"` \| `"icon"` \| `"icon-xs"` \| `"icon-sm"` \| `"icon-lg"` | `"default"` | Tamanho. Os tamanhos `icon*` geram um botão quadrado para conter só um ícone. |
| `asChild` | `boolean` | `false` | Repassa estilos e props para o elemento filho em vez de renderizar um `<button>`. |
| `className` | `string` | | Classes extras, mescladas às classes da variante. |

Todas as props nativas de `<button>` também são aceitas (`React.ComponentProps<"button">`), como `type`, `disabled`, `onClick` e `aria-label`.

## buttonVariants

Além do componente, o arquivo exporta `buttonVariants`, a função que gera as classes do botão. Recebe `variant`, `color`, `platform`, `size` e `className`, com os mesmos valores e padrões da tabela acima, e devolve uma string de classes.

```tsx
import { buttonVariants } from "@/components/ui/button"

export function Demo() {
  return (
    <a href="/pedidos" className={buttonVariants({ variant: "outline" })}>
      Ver pedidos
    </a>
  )
}
```

# Tokens

Pontos onde o visual do Button pode ser lido ou ajustado sem mexer no código do componente: seletor, atributos e tokens semânticos que ele usa.

## Seletor

| Seletor | Elemento |
| --- | --- |
| `[data-slot="button"]` | Elemento raiz: o `<button>` ou, com `asChild`, o elemento filho |

## Atributos de estado

| Atributo | Quando aparece | Efeito |
| --- | --- | --- |
| `data-variant` | Sempre, com o valor da prop `variant` (padrão `default`) | Permite estilizar por variante a partir do seletor |
| `data-color` | Sempre, com o valor da prop `color` (padrão `brand`) | Permite estilizar por cor a partir do seletor |
| `data-platform` | Sempre, com o valor da prop `platform` (padrão `desktop`) | Permite estilizar por plataforma a partir do seletor |
| `data-size` | Sempre, com o valor da prop `size` (padrão `default`) | Permite estilizar por tamanho a partir do seletor |
| `disabled` | Prop `disabled` | Tokens neutros de desabilitado em `default` e `outline`; só o texto muda em `ghost` |

## Tokens usados

O Button usa direto os tokens semânticos de cor, sem camada própria de componente. O tema claro e o escuro já vêm resolvidos neles.

| Token | Parte | Variante | Estado |
| --- | --- | --- | --- |
| `--color-brand-filled` | Fundo | `default` brand | Repouso, focus |
| `--color-brand-filled` | Fim do degradê da borda | `default` brand | Repouso |
| `--color-green-pea-600` | Início do degradê da borda (primitivo, sem token semântico) | `default` brand | Repouso |
| `--color-brand-filled-hover` | Fundo | `default` brand | Hover |
| `--color-brand-filled-pressed` | Borda | `default` brand | Hover |
| `--color-brand-filled-pressed` | Fundo | `default` brand | Pressed |
| `--color-brand-foreground-on-filled` | Texto e ícone | `default` brand | Todos |
| `--color-feedback-danger-filled` | Fundo | `default` danger | Repouso, focus |
| `--color-feedback-danger-filled-hover` | Fundo | `default` danger | Hover |
| `--color-feedback-danger-filled-hover` | Borda | `default` danger | Todos |
| `--color-feedback-danger-filled-pressed` | Fundo | `default` danger | Pressed |
| `--color-feedback-danger-foreground-on-filled` | Texto e ícone | `default` danger | Todos |
| `--color-control-subtle` | Fundo | `outline` | Repouso, focus |
| `--color-control-subtle-hover` | Fundo | `outline` | Hover |
| `--color-control-subtle-pressed` | Fundo | `outline` | Pressed |
| `--color-control-outline` | Borda | `outline` | Repouso, focus |
| `--color-control-outline-hover` | Borda | `outline` | Hover |
| `--color-control-outline-pressed` | Borda | `outline` | Pressed |
| `--color-control-foreground-default` | Texto e ícone | `outline` brand | Todos |
| `--color-feedback-danger-foreground-default` | Texto e ícone | `outline` e `ghost` danger | Todos |
| `--color-brand-foreground-default` | Texto e ícone | `ghost` brand | Todos |
| `--color-brand-light` | Fundo | `ghost` brand | Hover |
| `--color-brand-light-pressed` | Fundo | `ghost` brand | Pressed |
| `--color-background-subtle` | Fundo | `ghost` danger | Hover |
| `--color-background-muted` | Fundo | `ghost` danger | Pressed |
| `--color-brand-border-focus` | Anel de foco | Todas | Focus |
| `--color-brand-light-pressed` | Halo do anel de foco | `default`, `outline` | Focus |
| `--color-background-muted` | Fundo | `default`, `outline` | Disabled |
| `--color-border-muted` | Borda | `default`, `outline` | Disabled |
| `--color-foreground-subtle` | Texto e ícone | Todas | Disabled |
