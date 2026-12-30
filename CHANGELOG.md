# Changelog — Servi DS

Histórico completo de mudanças do Servi DS (tokens e componentes publicados via registry), em ordem cronológica, mais recente primeiro.

Categorias fechadas: **Adicionado**, **Alterado**, **Depreciado**, **Removido**, **Corrigido**.

Mudança de token que não afeta nenhum componente diretamente aparece só aqui, com `Tokens` (ou o nome da escala) na coluna Item, sem link. Mudança de componente aparece aqui e também na seção "Changelog" da página do componente em `content/docs/componentes/<nome>.md`; o Item vira link para lá, em vez de duplicar o texto.

Enquanto um release não é cortado, a coluna Versão leva `Não lançado`, e o nível (MAJOR, MINOR ou PATCH) fica registrado num comentário HTML na linha seguinte de cada entrada, invisível na renderização. Ver as regras de changelog do repositório para os detalhes completos.

| Versão | Data | Categoria | Item | Descrição |
| --- | --- | --- | --- | --- |
| Não lançado | 30/12/2026 | Alterado | `Tokens` | Escala neutra Primitiva: `gray` (valores próprios do Servi DS) é removida e os tokens Semânticos passam a referenciar `neutral`, do tema padrão do Tailwind. `--color-gray-*` deixa de existir: quem usa direto precisa trocar por `--color-neutral-*`. |
<!-- nivel: MAJOR -->
| Não lançado | 30/12/2026 | Alterado | `Button` | O traço dos ícones em stroke passa de 1.5 para 1.75. |
<!-- nivel: PATCH -->
| Não lançado | 30/12/2026 | Alterado | `App Sidebar` | Ícones dos módulos (rail e rodapé do celular) e dos itens de navegação passam de `variant="solid"` para `variant="stroke"`, com `strokeWidth` 1.75. |
<!-- nivel: PATCH -->
| Não lançado | 30/12/2026 | Alterado | `Ícones` | Todos os itens com ícone trocam `@phosphor-icons/react` por `@servi-ds/icons` (Servi Icons). `weight="fill"` vira `variant="solid"`; os outros pesos viram traço. No `App Sidebar`, `App Panel Layout` e `App Launcher`, a prop `icon` passa a receber ícone do Servi Icons: o sistema precisa trocar os ícones que envia a eles. |
<!-- nivel: MAJOR -->
| Não lançado | 30/12/2026 | Adicionado | `Login (exemplo)` | Bloco `login-exemplo` publicado em `registry.json`: página de login dos colaboradores da Servfaz em `/login`, sem cadastro, com painel da marca, e-mail e senha com rótulo visível, mostrar senha, esqueci minha senha, Entrar com ServAuth e links de suporte, privacidade e termos. Depende de `button`, `input` e `link` e entrega o logo em `public/brand/servfaz-logo-branco.svg`. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Adicionado | `App Header` | O avatar abre o `Profile` em um `Popover`. Props novas: `accountActions` (ações da conta) e, em `user`, `email`, `avatarSrc` e `bannerSrc`. O `App Shell` repassa `accountActions`. Item `app-header` passa a depender de `popover` e `profile`. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Adicionado | `App Side Panel` | Largura entre 360px (mínimo) e 480px (máximo), expansível arrastando a borda esquerda, pelas setas do teclado ou voltando ao padrão com duplo clique. Prop `resizable` (padrão true). Variáveis novas `--side-panel-min-width` e `--side-panel-max-width` no `AppShell`; `--side-panel-width` passa de 352px para 360px. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Adicionado | `App Panel Layout` | Mesma largura e redimensionamento do `App Side Panel` (360px a 480px). Prop `resizable`. |
| Não lançado | 30/12/2026 | Adicionado | `Link` | Item `link` publicado em `registry.json`, com `dependencies` (`@radix-ui/react-slot`) e arquivo `registry/servfaz/link.tsx`. Texto Sans/sm/semibold em `brand/foreground/default`, sublinhado no hover e prop `asChild`. |
| Não lançado | 30/12/2026 | Alterado | `Input` | Hover igual ao default, sem a sombra maior de antes. No foco o placeholder some e fica só o cursor. No floating desabilitado só o label esmaece. |
| Não lançado | 30/12/2026 | Alterado | `App Panel Layout` | A coluna de ícones fica à esquerda e o painel abre à direita dela, na borda da tela. Antes o painel ficava entre o conteúdo e a coluna. A alça de redimensionar continua na borda esquerda do painel. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Alterado | `App Header` | O avatar usa o componente `Avatar` (40px). Item `app-header` passa a depender de `avatar`. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Removido | `App Sidebar` | Borda direita da sidebar aberta. As stories deixam de mostrar o rodapé Configurações (a prop `footer` continua disponível). |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Alterado | `App Shell` | Sem painel aberto, o conteúdo ganha 8px de respiro à direita, borda e canto superior direito arredondado, como a variante `side panel=none` do Figma. Prop nova `flush` para telas com `AppPanelLayout`. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Alterado | `App Shell` | Ao clicar num módulo do rail, o primeiro item disponível da sidebar já vem selecionado. `onModuleSelect` recebe o item como segundo argumento, para o sistema navegar. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Alterado | `App Header` | O logo e o nome do sistema levam à página inicial (`brand.url`, padrão `/`), com nome acessível `Ir para o início: <sistema>` (prop `homeLabel`) e `onBrandClick`. No `App Shell`, o clique também devolve a sidebar ao módulo da rota. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Alterado | `Search Bar` | Altura de 32px para 40px, padding de 10px à esquerda e 6px à direita, ícone da lupa de 20px. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Alterado | `App Header` | Altura de 44px para 56px (`--header-height` no `AppShell`), padding de 12px à esquerda, logo de 32px e nome em `Sans/md/semibold`. Botões de chat, notificações e busca no celular em Button ghost `icon-lg` (o do chat era outline `icon-sm`), avatar de 40px. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Alterado | `App Launcher` | Gatilho em Button ghost `icon-lg` (40px), antes `icon-sm`. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Adicionado | `Profile` | Item `profile` publicado em `registry.json`, com arquivo `registry/servfaz/profile.tsx`. Cartão da pessoa logada com banner, avatar, nome, e-mail e slot de ações, sem borda no grupo de ações. |
<!-- nivel: MINOR -->
| Não lançado | 30/12/2026 | Adicionado | `Avatar` | Tamanho `xl` (72px). |
<!-- nivel: MINOR -->
| Não lançado | 03/12/2026 | Adicionado | `Button` | Variante `light` (fundo e borda suaves da marca), com hover, pressed, foco e desabilitado. |
<!-- nivel: MINOR -->
| Não lançado | 03/12/2026 | Corrigido | `Button` | `buttonVariants` usado fora do `Button` passa pelo `cn` e mantém a borda da variante `outline`. |
<!-- nivel: PATCH -->
| Não lançado | 03/12/2026 | Adicionado | `Split Button` | Variante `light`. |
<!-- nivel: MINOR -->
| Não lançado | 03/12/2026 | Adicionado | `Combobox` | Props `renderOption` e `preview`; opção aceita `media` e `description`. |
<!-- nivel: MINOR -->
| Não lançado | 03/12/2026 | Adicionado | `Select` | Prop `description` no `SelectItem`: segunda linha só na lista. |
<!-- nivel: MINOR -->
| Não lançado | 03/12/2026 | Alterado | `Dialog` | `DialogTitle` passa de lg para md. A prop `size="lg"` mantém o tamanho anterior. |
<!-- nivel: MINOR -->
| Não lançado | 03/12/2026 | Adicionado | `Dialog` | Prop `anchor` no `DialogContent` (`center` ou `top`). |
<!-- nivel: MINOR -->
| Não lançado | 03/12/2026 | Corrigido | `Popover` | `PopoverContent` limita a altura ao espaço livre da tela e rola por dentro. |
<!-- nivel: PATCH -->
| Não lançado | 03/12/2026 | Adicionado | `Sonner` | `toast()` exportado junto do `Toaster`, com variantes `sucesso`, `erro`, `aviso` e `info`, ação `Desfazer` e duração de 6 s com ação. |
<!-- nivel: MINOR -->
| Não lançado | 27/11/2026 | Adicionado | `App Panel Layout` | Item `app-panel-layout` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/app-panel-layout.tsx`. Variação do App Shell com coluna de ícones que abre painéis laterais à direita do conteúdo. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Split Button` | Item `split-button` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/split-button.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Bulk Action Bar` | Item `bulk-action-bar` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/bulk-action-bar.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Page Header` | Item `page-header` publicado em `registry.json`, com arquivo `registry/servfaz/page-header.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Search Select Dialog` | Item `search-select-dialog` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/search-select-dialog.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Radio Card` | Item `radio-card` publicado em `registry.json`, com `dependencies` (`@radix-ui/react-radio-group`) e arquivo `registry/servfaz/radio-card.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Quantity Input` | Item `quantity-input` publicado em `registry.json`, com arquivo `registry/servfaz/quantity-input.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `File Dropzone` | Item `file-dropzone` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/file-dropzone.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Filter Card` | Item `filter-card` publicado em `registry.json`, com arquivo `registry/servfaz/filter-card.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Product Thumbnail` | Item `product-thumbnail` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/product-thumbnail.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Limit Meter` | Item `limit-meter` publicado em `registry.json`, com arquivo `registry/servfaz/limit-meter.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Status Timeline` | Item `status-timeline` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/status-timeline.tsx`. |
<!-- nivel: MINOR -->
| Não lançado | 25/11/2026 | Adicionado | `Activity Feed` | Item `activity-feed` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/activity-feed.tsx`. |
<!-- nivel: MINOR -->
| 0.3.0 | 08/11/2026 | Adicionado | `App Sidebar` | Item `app-sidebar` publicado em `registry.json`, com arquivo `registry/servfaz/app-sidebar.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `App Launcher` | Item `app-launcher` publicado em `registry.json`, com arquivo `registry/servfaz/app-launcher.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `App Side Panel` | Item `app-side-panel` publicado em `registry.json`, com arquivo `registry/servfaz/app-side-panel.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `App Header` | Item `app-header` publicado em `registry.json`, com arquivo `registry/servfaz/app-header.tsx`. |
| 0.3.0 | 08/11/2026 | Alterado | `App Shell` | Item `app-shell` deixa de ser bloco e vira componente (`registry:ui`) configurado por props, com `linkComponent` e `currentPath` para o menu. A página de exemplo passa ao bloco `app-shell-exemplo`. |
| 0.3.0 | 08/11/2026 | Adicionado | `Skeleton` | Item `skeleton` publicado em `registry.json` e arquivo `registry/servfaz/skeleton.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `Tooltip` | Item `tooltip` publicado em `registry.json`, com `dependencies` (`@radix-ui/react-tooltip`) e arquivo `registry/servfaz/tooltip.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `Sheet` | Item `sheet` publicado em `registry.json`, com `dependencies` (`@radix-ui/react-dialog`, `@phosphor-icons/react`) e arquivo `registry/servfaz/sheet.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `Search Bar` | Item `search-bar` publicado em `registry.json`, com `dependencies` (`@phosphor-icons/react`) e arquivo `registry/servfaz/search-bar.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `Sidebar` | Item `sidebar` publicado em `registry.json`, com `dependencies` (`@radix-ui/react-slot`, `class-variance-authority`, `@phosphor-icons/react`) e arquivo `registry/servfaz/sidebar.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `App Shell` | Bloco `app-shell` (`registry:block`) publicado em `registry.json`, com os componentes `app-header`, `app-launcher`, `app-side-panel` e `app-sidebar` e a página em `app/app-shell/page.tsx`. Fora da propagação automática, salvo para quem pede no cadastro. |
| 0.3.0 | 08/11/2026 | Corrigido | `Dependências` | Pacotes npm de todos os itens passam a levar a faixa de versão do `package.json` do Servi DS (ex. `@tanstack/react-table@^8.21.3`). |
| 0.3.0 | 08/11/2026 | Adicionado | `Popover` | Item `popover` publicado em `registry.json`, com `dependencies` (`@radix-ui/react-popover`) e arquivo `registry/servfaz/popover.tsx`. |
| 0.3.0 | 08/11/2026 | Adicionado | `Separator` | Item `separator` publicado em `registry.json`, com `dependencies` (`@radix-ui/react-separator`) e arquivo `registry/servfaz/separator.tsx`. |
| 0.3.0 | 08/11/2026 | Alterado | `Tokens` | `--typography-font-serif` (Primitivo): família serifada de `Instrument Serif` para `Libre Baskerville`. |
| 0.2.0 | 03/09/2026 | Adicionado | `Tokens` | Nova escala de cor primitiva `taupe` (`--color-taupe-50` a `--color-taupe-950`) em `tokens/tokens-primitives.css`. |
| 0.2.0 | 03/09/2026 | Corrigido | [`Button`](content/docs/componentes/button.md#changelog) | `registryDependencies` apontava para o nome puro `tokens`, que colide com um item oficial de mesmo nome no registry padrão do shadcn; o CLI resolvia a dependência errada quando o consumidor não tinha namespace `servfaz` configurado. Trocado para a URL completa `https://ds.servfaz.app/r/tokens.json`. |
| 0.2.0 | 03/09/2026 | Corrigido | [`Button`](content/docs/componentes/button.md#changelog) | Variantes `default` e `secondary` ficavam sem cor no consumidor porque `registry.json` não publicava os tokens que o Button referencia via `var(--button-*)`. Adicionado item `tokens` (`registry:theme`) com os `cssVars` das camadas Primitiva e Semântica (light/dark), e `cssVars` da camada Componente mais `registryDependencies: ["tokens"]` ao próprio item `button`. |
| 0.2.0 | 01/09/2026 | Adicionado | [`Button`](content/docs/componentes/button.md#changelog) | Item `button` publicado em `registry.json`, com `dependencies` (`@radix-ui/react-slot`, `class-variance-authority`) e arquivo `registry/servfaz/button.tsx`. |
| 0.2.0 | 27/08/2026 | Adicionado | `Tokens` | Criadas as camadas Primitiva e Semântica de tokens do Servi DS (`tokens/tokens-primitives.css`, `tokens/tokens-semantic.css`). |
| 0.2.0 | 27/08/2026 | Adicionado | [`Button`](content/docs/componentes/button.md#changelog) | Variantes `default` e `secondary` passam a usar tokens de componente (`--button-container-color-*`, `--button-content-color-*`, `--button-border-color-*`) em vez das classes genéricas do shadcn/ui; criada a camada de Componente de tokens (`tokens/tokens-component.css`). |
