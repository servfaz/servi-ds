"use client"

import * as React from "react"
import { EyeIcon, EyeSlashIcon, ShieldCheckIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Link } from "@/components/ui/link"

/*
 * Página de login dos colaboradores da Servfaz, instalada em /login.
 * Espelha a proposta "Login" do Figma ([SDS] Components, página Login Page).
 * Não tem cadastro: o acesso é só para quem já tem conta.
 *
 * Desktop: painel da marca à esquerda (logo, mensagem e círculos de fundo) e
 * formulário de 320px à direita. Telas abaixo de lg: faixa da marca no topo,
 * com o logo, e o mesmo formulário abaixo.
 *
 * O envio é simulado: troque `entrar` pela chamada de autenticação do
 * sistema e, no sucesso, navegue para a página inicial. "Entrar com
 * ServAuth" também fica por conta do sistema. Os links de esqueci minha
 * senha, suporte, privacidade e termos apontam para "#": troque pelas rotas.
 * O logo vem de public/brand/servfaz-logo-branco.svg, entregue junto pelo
 * bloco.
 * Este arquivo é do sistema: pode editar ou apagar. Os componentes em
 * components/ui são do Servi DS e não devem ser editados.
 */

type Campo = "email" | "senha"
type Erros = Partial<Record<Campo, string>>

const MENSAGENS: Record<Campo, string> = {
  email: "Informe o e-mail da Servfaz.",
  senha: "Informe a senha.",
}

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

function PainelDaMarca() {
  return (
    <aside
      data-slot="login-brand"
      className="relative flex shrink-0 flex-col justify-between overflow-hidden rounded-b-(--radius-4xl) bg-(--color-brand-filled) px-6 pt-12 pb-10 lg:rounded-none lg:p-16"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-56 left-95 hidden size-160 rounded-full bg-(--color-brand-filled-hover) lg:block"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-40 hidden size-115 rounded-full bg-(--color-brand-filled-pressed) lg:block"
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

  return (
    <main
      data-slot="login"
      className="flex min-h-svh flex-col bg-(--color-background-default) lg:grid lg:grid-cols-2"
    >
      <PainelDaMarca />

      <section className="flex flex-1 items-center justify-center px-6 py-10 lg:p-16">
        <div className="flex w-full max-w-80 flex-col gap-8">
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
              <div className="flex flex-col gap-1.5">
                <Input
                  variant="floating"
                  label="E-mail"
                  name="email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  status={erros.email ? "invalid" : "default"}
                  aria-describedby={erros.email ? "login-erro-email" : undefined}
                />
                {erros.email ? (
                  <MensagemDeErro id="login-erro-email">{erros.email}</MensagemDeErro>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Input
                  variant="floating"
                  label="Senha"
                  name="senha"
                  type={mostrarSenha ? "text" : "password"}
                  autoComplete="current-password"
                  value={senha}
                  onChange={(event) => setSenha(event.target.value)}
                  status={erros.senha ? "invalid" : "default"}
                  aria-describedby={erros.senha ? "login-erro-senha" : undefined}
                  rightIcon={
                    <button
                      type="button"
                      aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                      aria-pressed={mostrarSenha}
                      onClick={() => setMostrarSenha((atual) => !atual)}
                      className="flex rounded-(--radius-xs) outline-none hover:text-(--color-foreground-emphasis) focus-visible:shadow-[0_0_0_1px_var(--color-brand-border-focus),0_0_0_4px_var(--color-brand-light-pressed)]"
                    >
                      {mostrarSenha ? <EyeSlashIcon aria-hidden /> : <EyeIcon aria-hidden />}
                    </button>
                  }
                />
                {erros.senha ? (
                  <MensagemDeErro id="login-erro-senha">{erros.senha}</MensagemDeErro>
                ) : null}
              </div>

              <Link href="#" className="self-start">
                Esqueci minha senha
              </Link>
            </div>

            <Button type="submit" disabled={enviando} className="w-full">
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
            <Button type="button" variant="outline" className="w-full">
              <ShieldCheckIcon aria-hidden />
              Entrar com ServAuth
            </Button>
          </div>

          <p className="flex flex-wrap items-center justify-center gap-1 typo-sans-sm-regular text-(--color-foreground-muted)">
            Precisa de ajuda?
            <Link href="#">Fale com o suporte</Link>
          </p>

          <nav
            aria-label="Informações legais"
            className="flex items-center justify-center gap-2 typo-sans-xs-medium text-(--color-foreground-subtle)"
          >
            <a href="#" className="hover:underline">
              Política de privacidade
            </a>
            <span aria-hidden>·</span>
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
