"use client"

import * as React from "react"
import {
  Mail01Icon,
  ShieldKeyIcon,
  ViewIcon,
  ViewOffSlashIcon,
} from "@servi-ds/icons"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"

/*
 * Página de login dos colaboradores da Servfaz, instalada em /login.
 * Espelha o layout "Login" do Figma ([SDS] Components, página Login Page).
 * Não tem cadastro: o acesso é só para quem já tem conta.
 *
 * Desktop (lg ou mais): painel da marca à esquerda (logo, mensagem e círculos
 * de fundo) e formulário de 420px à direita, com Label acima de cada campo,
 * ícones nos campos, botões de 36px e ícone no "Entrar com ServAuth".
 * Mobile: faixa da marca no topo, campos floating de 56px, botões redondos de
 * 44px (platform mobile) e sem ícone no "Entrar com ServAuth".
 *
 * O envio é simulado: troque `entrar` pela chamada de autenticação do
 * sistema e, no sucesso, navegue para a página inicial. "Entrar com
 * ServAuth" também fica por conta do sistema. Os links de esqueci minha
 * senha, privacidade e termos apontam para "#": troque pelas rotas.
 * O logo vem de public/brand/servfaz-logo-branco.svg, entregue junto pelo
 * bloco.
 * Este arquivo é do sistema: pode editar ou apagar. Os componentes em
 * components/ui são do Servi DS e não devem ser editados.
 *
 * Valor sem variável semântica (pendente): o fundo do painel da marca usa o
 * primitivo green-pea/950, como no Figma.
 */

type Campo = "email" | "senha"
type Erros = Partial<Record<Campo, string>>

const MENSAGENS: Record<Campo, string> = {
  email: "Informe o e-mail da Servfaz.",
  senha: "Informe a senha.",
}

// Breakpoint lg do Tailwind. Abaixo dele a página usa o layout mobile.
const CONSULTA_DESKTOP = "(min-width: 64rem)"

function validar(email: string, senha: string): Erros {
  const erros: Erros = {}
  if (!email.trim()) erros.email = MENSAGENS.email
  if (!senha) erros.senha = MENSAGENS.senha
  return erros
}

/** Simula a chamada de autenticação. Troque pela do sistema. */
async function entrar(email: string, senha: string) {
  void email
  void senha
  await new Promise((resolve) => setTimeout(resolve, 800))
}

/**
 * Diz se a tela está no tamanho desktop. O Input e o Button mudam de formato
 * por propriedade (variant e platform), por isso o CSS sozinho não basta.
 * No servidor e na primeira renderização vale o layout mobile.
 */
function useDesktop() {
  return React.useSyncExternalStore(
    (avisar) => {
      const consulta = window.matchMedia(CONSULTA_DESKTOP)
      consulta.addEventListener("change", avisar)
      return () => consulta.removeEventListener("change", avisar)
    },
    () => window.matchMedia(CONSULTA_DESKTOP).matches,
    () => false
  )
}

function MensagemDeErro({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p
      id={id}
      role="alert"
      className="typo-sans-xs-regular text-(--color-feedback-danger-foreground-default)"
    >
      {children}
    </p>
  )
}

type CampoDeTextoProps = Omit<React.ComponentProps<typeof Input>, "variant" | "label"> & {
  id: string
  rotulo: string
  desktop: boolean
  erro?: string
}

/** Desktop: Label acima do campo. Mobile: campo floating com o label dentro. */
function CampoDeTexto({ id, rotulo, desktop, erro, rightIcon, ...props }: CampoDeTextoProps) {
  const idDoErro = `${id}-erro`

  return (
    <div className="flex flex-col gap-2">
      {desktop ? <Label htmlFor={id}>{rotulo}</Label> : null}
      <Input
        id={id}
        variant={desktop ? "default" : "floating"}
        label={rotulo}
        rightIcon={rightIcon}
        status={erro ? "invalid" : "default"}
        aria-describedby={erro ? idDoErro : undefined}
        {...props}
      />
      {erro ? <MensagemDeErro id={idDoErro}>{erro}</MensagemDeErro> : null}
    </div>
  )
}

function PainelDaMarca() {
  return (
    <aside
      data-slot="login-brand"
      className="relative flex shrink-0 flex-col justify-between overflow-hidden rounded-b-(--radius-4xl) bg-(--color-green-pea-950) px-6 pt-12 pb-10 lg:rounded-none lg:p-16"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-55 left-95 hidden size-160 rounded-full bg-(--color-brand-filled-hover) lg:block"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-160 -left-40 hidden size-115 rounded-full bg-(--color-brand-filled-pressed) lg:block"
      />

      <img
        src="/brand/servfaz-logo-branco.svg"
        alt="Servfaz"
        className="relative w-30 lg:w-42"
      />

      <div className="relative hidden max-w-130 flex-col gap-4 lg:flex">
        <p className="typo-sans-4xl-semibold text-(--color-brand-foreground-on-filled)">
          Seus aplicativos da Servfaz em um só lugar
        </p>
        <p className="max-w-110 typo-sans-md-regular text-(--color-brand-foreground-on-filled)/85">
          Entre com sua conta de colaborador para acessar os sistemas da empresa.
        </p>
      </div>
    </aside>
  )
}

function LoginPage() {
  const desktop = useDesktop()
  const [email, setEmail] = React.useState("")
  const [senha, setSenha] = React.useState("")
  const [mostrarSenha, setMostrarSenha] = React.useState(false)
  const [erros, setErros] = React.useState<Erros>({})
  const [enviando, setEnviando] = React.useState(false)

  async function aoEnviar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const encontrados = validar(email, senha)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return

    setEnviando(true)
    try {
      await entrar(email, senha)
    } finally {
      setEnviando(false)
    }
  }

  const platform = desktop ? "desktop" : "mobile"

  return (
    <main
      data-slot="login"
      className="flex min-h-svh flex-col bg-(--color-background-default) lg:grid lg:grid-cols-2"
    >
      <PainelDaMarca />

      <section className="flex flex-1 items-center justify-center px-5 pt-10 pb-8 lg:p-16">
        <div className="flex w-full max-w-105 flex-col gap-8">
          <header className="flex flex-col gap-2">
            <h1 className="typo-sans-3xl-semibold text-(--color-foreground-emphasis)">
              Boas-vindas
            </h1>
            <p className="typo-sans-sm-regular text-(--color-foreground-muted)">
              Acesse com seu e-mail da Servfaz.
            </p>
          </header>

          <form noValidate onSubmit={aoEnviar} className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <CampoDeTexto
                id="login-email"
                rotulo="E-mail"
                desktop={desktop}
                name="email"
                type="email"
                autoComplete="username"
                placeholder={desktop ? "voce@exemplo.com" : undefined}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                erro={erros.email}
                rightIcon={desktop ? <Mail01Icon aria-hidden /> : undefined}
              />

              <CampoDeTexto
                id="login-senha"
                rotulo="Senha"
                desktop={desktop}
                name="senha"
                type={mostrarSenha ? "text" : "password"}
                autoComplete="current-password"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                erro={erros.senha}
                rightIcon={
                  <button
                    type="button"
                    aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                    aria-pressed={mostrarSenha}
                    onClick={() => setMostrarSenha((atual) => !atual)}
                    className="flex rounded-(--radius-xs) outline-none hover:text-(--color-foreground-emphasis) focus-visible:shadow-[0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]"
                  >
                    {mostrarSenha ? <ViewOffSlashIcon aria-hidden /> : <ViewIcon aria-hidden />}
                  </button>
                }
              />

              <Link href="#" className="self-start">
                Esqueci minha senha
              </Link>
            </div>

            <Button type="submit" platform={platform} disabled={enviando} className="w-full">
              {enviando ? "Entrando..." : "Entrar"}
            </Button>
          </form>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span aria-hidden className="h-px flex-1 bg-(--color-border-default)" />
              <span className="typo-sans-sm-regular text-(--color-foreground-muted)">
                Ou continue com
              </span>
              <span aria-hidden className="h-px flex-1 bg-(--color-border-default)" />
            </div>
            <Button type="button" variant="outline" platform={platform} className="w-full">
              {desktop ? <ShieldKeyIcon aria-hidden /> : null}
              Entrar com ServAuth
            </Button>
          </div>

          <nav
            aria-label="Informações legais"
            className="flex items-center justify-center gap-2 typo-sans-xs-medium text-(--color-foreground-subtle)"
          >
            <a href="#" className="hover:underline">
              Política de privacidade
            </a>
            <span aria-hidden className="size-0.5 rounded-full bg-(--color-foreground-subtle)" />
            <a href="#" className="hover:underline">
              Termos de uso
            </a>
          </nav>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
