/*
 * Troca de tema em gota: o tema novo nasce no ponto do clique e se espalha em
 * círculo até cobrir a tela, como uma gota. Usa a View Transitions API; sem
 * suporte do navegador, ou com movimento reduzido nas preferências do sistema,
 * a troca é imediata.
 * Fica só no Storybook: o DS não decide como o sistema troca de tema.
 */

type ViewTransitionLike = {
  ready: Promise<void>
  finished: Promise<void>
  skipTransition: () => void
}
type DocumentComTransicao = Document & {
  startViewTransition?: (atualizar: () => void) => ViewTransitionLike
}

const ESTILO_ID = "servi-tema-em-gota"
const DURACAO_MS = 500

// A transição padrão é um fade entre as duas imagens da tela. Aqui a imagem
// nova fica por cima da antiga e só o círculo (clip-path) é animado.
function garantirEstilo() {
  if (document.getElementById(ESTILO_ID)) return
  const estilo = document.createElement("style")
  estilo.id = ESTILO_ID
  estilo.textContent = `
    ::view-transition-old(root),
    ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
    ::view-transition-old(root) { z-index: 1; }
    ::view-transition-new(root) { z-index: 2; }
  `
  document.head.appendChild(estilo)
}

function pontoDoClique(evento: React.MouseEvent<HTMLElement>) {
  // Ativado pelo teclado: o clique não tem posição, então sai do centro do botão.
  if (evento.detail === 0) {
    const caixa = evento.currentTarget.getBoundingClientRect()
    return { x: caixa.left + caixa.width / 2, y: caixa.top + caixa.height / 2 }
  }
  return { x: evento.clientX, y: evento.clientY }
}

/*
 * Durante a transição o navegador cobre a página com a imagem da troca, e o
 * clique cai no <html> e não no botão. Sem tratar isso, cliques seguidos ficam
 * presos até a animação acabar. Aqui o clique durante a animação encerra a
 * transição na hora e repete o clique no botão que está sob o cursor.
 */
function liberarCliquesDuranteTransicao(transicao: ViewTransitionLike) {
  const aoClicar = (evento: MouseEvent) => {
    const { clientX: x, clientY: y } = evento
    evento.preventDefault()
    evento.stopPropagation()
    transicao.skipTransition()
    requestAnimationFrame(() => {
      const botao = document.elementFromPoint(x, y)?.closest("button")
      botao?.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true, clientX: x, clientY: y, detail: 1 })
      )
    })
  }
  document.addEventListener("click", aoClicar, true)
  const remover = () => document.removeEventListener("click", aoClicar, true)
  transicao.finished.then(remover, remover)
}

export function trocarTemaEmGota(evento: React.MouseEvent<HTMLElement>, aplicar: () => void) {
  const doc = document as DocumentComTransicao
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!doc.startViewTransition || semMovimento) {
    aplicar()
    return
  }

  const { x, y } = pontoDoClique(evento)
  // Raio até o canto mais distante da tela, para o círculo cobrir tudo.
  const raio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

  garantirEstilo()
  const transicao = doc.startViewTransition(aplicar)
  liberarCliquesDuranteTransicao(transicao)
  transicao.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
      { duration: DURACAO_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
    )
  }, () => {})
}
