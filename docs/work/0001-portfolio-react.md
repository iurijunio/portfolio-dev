# 0001 Portfólio React

## Goal
Entregar o portfólio do mockup `portfolio-astra/v2` como site Vite + React + TypeScript +
styled-components: shell macOS em tela larga, janelas iOS empilhadas com dock fixa no mobile,
terminal, mensagens, lixeira, tema claro/escuro persistido e as três chamadas para ação. Todo
componente tem teste de comportamento e o build estático fica pronto para a Vercel, com o conteúdo
placeholder em `src/data/profile.ts`.

## Decisions
- D1 A stack é fixa: Vite, React, TypeScript em modo strict e styled-components; testes com Vitest e React Testing Library; deploy estático na Vercel (C1, C15).
- D2 Dependências exatas, aprovadas de uma vez em T1 (C1, C2):
  - runtime: `react@19.3.1`, `react-dom@19.3.1`, `styled-components@6.7.0`;
  - dev: `vite@8.4.0`, `@vitejs/plugin-react@6.3.0`, `typescript@6.0.3`, `vitest@5.1.2`, `@testing-library/react@16.3.3`, `@testing-library/user-event@14.6.13`, `@testing-library/jest-dom@8.0.0`, `jsdom@31.0.1`, `eslint@10.16.0`, `typescript-eslint@8.74.0`, `prettier@3.10.1`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `@types/node@26.6.11`;
  - TypeScript fica em 6.0.3 porque `typescript-eslint@8.74.0` declara peer `<6.1.0`; o 7.0.2 quebra o lint. Node engine: `^22.22.2 || ^24.15.0 || >=26.0.0` (jsdom 31 + Vitest 5).
  - `@testing-library/dom` entra só como peer transitivo do RTL, não como dependência direta. Esta lista estende a allowlist curta de C2 com `typescript-eslint`, `prettier` e `@types/*`; a aprovação do plano é a emenda.
- D3 Layout por domínio (C4, C5, C13): `src/apps/hero`, `src/apps/profile`, `src/apps/terminal`, `src/apps/messages`, `src/apps/trash`; `src/components/ui` para Window, WindowBar, WindowControls, Sheet, Dock, DockItem, Icon, Button, SystemBar e ThemeToggle; `src/theme` para tokens/provider; `src/data/profile.ts` para conteúdo; `src/test` para setup. Sem barrel files. O `src/App.tsx` da raiz compõe os apps, porque um app não importa outro app.
- D4 Um componente por arquivo, export nomeado igual ao arquivo; hooks e helpers ficam em `.ts`; cada componente tem `<Nome>.test.tsx` ao lado e testa comportamento por role ou texto, nunca por classe (C4, C6).
- D5 Tema via `ThemeProvider` do styled-components, tokens tipados em `src/theme`, `data-theme` no `<html>`, chave `portfolio:theme` no `localStorage` e script inline no `index.html` aplicado antes da primeira pintura; sem escolha salva, segue `prefers-color-scheme` (C8, C9).
- D6 Acima de 720 px o layout é desktop macOS com janelas flutuantes; em 720 px ou menos a dock é `position: fixed` e as janelas viram cartões empilhados com sobreposição no fluxo, escolhidos por `useMediaQuery`; nenhuma janela é folha fullscreen no mobile (C7, F2).
- D7 O sprite do mockup vira um `Icon` tipado com os quinze símbolos existentes (terminal, user, folder, mail, code, chevron, enter, github, linkedin, grid, chat, replay, trash, globe, file); sem biblioteca de ícones (C1).
- D8 O CV é controlado por `cvAvailable` e `cvUrl` em `profile.ts`: flag falsa deixa o botão desabilitado com explicação em `title` e `aria-describedby`; flag verdadeira vira link. WhatsApp abre `wa.me` em nova aba com `rel="noopener noreferrer"`; Projetos abre o terminal e executa `projetos` (C7, C12).
- D9 Nome, links, textos, roteiro do chat, respostas do terminal, arquivos da lixeira e flags ficam em `src/data/profile.ts`, tipados, com `// TODO(profile)` em cada valor pessoal. Sem emoji fora das strings de conteúdo desse arquivo. Nenhum binário de imagem é copiado: foto vazia renderiza um bloco de iniciais (C10, C11, C12).
- D10 Animação é só CSS e a media query global de `prefers-reduced-motion` desliga transições; nenhuma biblioteca de animação (C14).
- D11 Acessibilidade: controles são `button`, `a` ou diálogo ARIA, foco visível, `Escape` fecha a janela do topo e o foco volta ao gatilho da dock; o transcript do terminal é `aria-live="polite"` (C7).
- D12 O site é estático, sem router, backend, SSR ou API; o `src/App.tsx` não usa rotas (C15).

## Acceptance
```gherkin
Feature: Portfólio desktop

  Scenario: Shell desktop
    Given uma viewport de 1280 px
    When a página carrega
    Then a barra de sistema, o hero, o perfil, a dock e a janela do terminal aparecem
    And o terminal flutua sobre o workspace e a dock fica na base
    And todos os controles são alcançáveis por Tab

  Scenario: Shell mobile
    Given uma viewport de 390 px
    When a página carrega e o visitante abre Mensagens e Lixeira
    Then a dock fica fixa na base durante a rolagem
    And as janelas ficam empilhadas com sobreposição no fluxo da página
    And nenhuma janela ocupa a viewport inteira como folha fullscreen
    And a rolagem alcança todas as janelas abertas

  Scenario: Comandos do terminal
    Given o terminal está aberto
    When o visitante executa whoami, stack, projetos, contato e help
    Then whoami mostra o cargo e o texto sobre
    And stack agrupa as tecnologias de profile.ts
    And projetos lista os projetos com link
    And contato lista os canais válidos
    And help lista whoami, stack, projetos, contato e clear
    When o visitante digita ls, sobre, ajuda e limpar
    Then cada alias executa o comando equivalente
    When o visitante digita um comando desconhecido e depois clear
    Then a saída sugere help e depois fica vazia
    When o visitante pressiona ArrowUp e Ctrl ou Cmd mais K
    Then o histórico devolve o último comando e o input recebe foco

  Scenario: Thread de mensagens
    Given o visitante abre Mensagens
    When a thread começa
    Then os três participantes aparecem
    And as onze etapas aparecem em ordem, com avisos de entrada e saída
    When o visitante clica em Repetir
    Then a thread reinicia da primeira mensagem
    When prefers-reduced-motion está ativo
    Then todas as mensagens aparecem de uma vez, sem timers pendentes

  Scenario: Previews da lixeira
    Given a Lixeira contém quatro arquivos piada
    When o visitante seleciona um arquivo
    Then o preview correspondente aparece e recebe foco
    And o arquivo fica com aria-pressed verdadeiro
    When o visitante clica em Esvaziar
    Then o estado "A Lixeira está vazia" aparece
    And a contagem fica 0 itens e o badge da dock some

  Scenario: Tema persistido
    Given o visitante tem preferência do sistema ou uma escolha anterior
    When o visitante alterna o tema
    Then html recebe data-theme com o tema escolhido
    And localStorage portfolio:theme guarda a escolha
    When a página recarrega
    Then o tema escolhido continua ativo antes da primeira pintura

  Scenario: Flag do CV
    Given cvAvailable é false em profile.ts
    When o visitante vê as chamadas para ação do perfil
    Then o botão de CV está desabilitado e explica que o arquivo está sendo preparado
    And nenhum link de download é renderizado
    When um teste ativa cvAvailable
    Then o botão vira link para cvUrl com rel noopener noreferrer

  Scenario: Chamadas para ação
    Given o perfil tem WhatsApp e projetos
    When o visitante clica em WhatsApp
    Then wa.me abre em nova aba com rel noopener noreferrer
    When o visitante clica em Projetos
    Then o terminal abre e mostra a saída de projetos
```

## Tasks
- [x] T1 Instalar a lista exata de dependências aprovada — files: package.json, package-lock.json — tests: none (tooling) — closes: F1 (dependências)
  Runtime: `react@19.3.1`, `react-dom@19.3.1`, `styled-components@6.7.0`.
  Dev: `vite@8.4.0`, `@vitejs/plugin-react@6.3.0`, `typescript@6.0.3`, `vitest@5.1.2`, `@testing-library/react@16.3.3`, `@testing-library/user-event@14.6.13`, `@testing-library/jest-dom@8.0.0`, `jsdom@31.0.1`, `eslint@10.16.0`, `typescript-eslint@8.74.0`, `prettier@3.10.1`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `@types/node@26.6.11`.
  Comandos: `npm install --save-exact react@19.3.1 react-dom@19.3.1 styled-components@6.7.0` e `npm install --save-exact --save-dev vite@8.4.0 @vitejs/plugin-react@6.3.0 typescript@6.0.3 vitest@5.1.2 @testing-library/react@16.3.3 @testing-library/user-event@14.6.13 @testing-library/jest-dom@8.0.0 jsdom@31.0.1 eslint@10.16.0 typescript-eslint@8.74.0 prettier@3.10.1 @types/react@19.3.3 @types/react-dom@19.3.0 @types/node@26.6.11`.
  Done when: `npm ls --depth=0` lista cada versão acima sem erro de peer e o lockfile é gravado.
- [x] T2 Configurar Vite, TypeScript strict, ESLint/Prettier, Vitest, entrada e teste de fumaça — files: vite.config.ts, tsconfig.json, tsconfig.app.json, tsconfig.node.json, eslint.config.js, .prettierrc.json, index.html, src/main.tsx, src/App.tsx, src/App.test.tsx, src/vite-env.d.ts, src/test/setup.ts — tests: src/App.test.tsx — closes: F1
  Scripts: dev, build (`tsc -b && vite build`), preview, typecheck (`tsc --noEmit`), lint, format, format:check, test (`vitest run`).
  `index.html` declara `lang="pt-BR"`, meta description e o script module de `src/main.tsx`; `package.json` declara o engine de D2.
  Done when: `npm run typecheck`, `npm run lint`, `npm test -- src/App.test.tsx` e `npm run build` saem 0, com `dist/index.html` presente.
- [ ] T3 Criar o sistema de tema com tokens, GlobalStyle, provider, hook e persistência — files: src/theme/tokens.ts, src/theme/theme.ts, src/theme/GlobalStyle.ts, src/theme/ThemeProvider.tsx, src/theme/useTheme.ts, src/theme/ThemeProvider.test.tsx, index.html — tests: src/theme/ThemeProvider.test.tsx — closes: F1 (tema persistido)
  `GlobalStyle` inclui o reset e a media query `prefers-reduced-motion`. O script inline do `index.html` lê `portfolio:theme` e aplica `data-theme` antes da primeira pintura.
  Done when: `npm test -- src/theme/ThemeProvider.test.tsx` prova fallback do sistema, alternância, `data-theme`, escrita em `portfolio:theme` e restauração após reload, e `npm run typecheck` passa.
- [ ] T4 Definir o conteúdo tipado com placeholders — files: src/data/profile.ts, src/data/profile.test.ts — tests: src/data/profile.test.ts — closes: F1 (conteúdo placeholder)
  Inclui perfil, cargo, headline, about, foto, `cvAvailable: false`, `cvUrl`, WhatsApp, contatos, stack, projetos, ajuda e aliases do terminal, roteiro de onze etapas do chat e os quatro arquivos da lixeira, cada valor pessoal com `// TODO(profile)`.
  Done when: `npm test -- src/data/profile.test.ts` confirma 11 etapas, 4 arquivos, flag falsa e campos tipados; `npm run typecheck` passa; `node -e` confirma `TODO(profile)` no arquivo.
- [ ] T5 Criar as primitivas Icon e Button — files: src/components/ui/Icon.tsx, src/components/ui/Icon.test.tsx, src/components/ui/Button.tsx, src/components/ui/Button.test.tsx — tests: src/components/ui/Icon.test.tsx, src/components/ui/Button.test.tsx — closes: F1 (primitivas)
  Icon expõe o union `IconName` com os quinze símbolos do mockup e renderiza SVG decorativo (`aria-hidden`); Button cobre variantes, estado desabilitado e ativação por teclado.
  Done when: `npm test -- src/components/ui/Icon.test.tsx src/components/ui/Button.test.tsx` passa e nenhum literal de cor ou espaçamento aparece nos componentes.
- [ ] T6 Criar Window, WindowBar e WindowControls acessíveis — files: src/components/ui/Window.tsx, src/components/ui/Window.test.tsx, src/components/ui/WindowBar.tsx, src/components/ui/WindowBar.test.tsx, src/components/ui/WindowControls.tsx, src/components/ui/WindowControls.test.tsx — tests: src/components/ui/Window.test.tsx, src/components/ui/WindowBar.test.tsx, src/components/ui/WindowControls.test.tsx — closes: F1 (chrome)
  Window recebe `title`, `icon`, `children`, callbacks de fechar/minimizar/expandir, `expanded` e o rótulo dos controles; WindowControls usa nomes pt-BR e `aria-pressed` no expandir.
  Done when: `npm test -- src/components/ui/Window.test.tsx src/components/ui/WindowBar.test.tsx src/components/ui/WindowControls.test.tsx` encontra a janela pelo título, cada controle pelo nome e dispara os callbacks.
- [ ] T7 Criar Sheet e useMediaQuery para o layout empilhado — files: src/components/ui/Sheet.tsx, src/components/ui/Sheet.test.tsx, src/components/ui/useMediaQuery.ts, src/components/ui/useMediaQuery.test.ts — tests: src/components/ui/Sheet.test.tsx, src/components/ui/useMediaQuery.test.ts — closes: F1 (mobile)
  Sheet reusa WindowBar/WindowControls, tem `data-layout="stack"` e não usa `position: fixed`; useMediaQuery escuta `(max-width: 720px)` com `addEventListener` e limpa no unmount.
  Done when: `npm test -- src/components/ui/Sheet.test.tsx src/components/ui/useMediaQuery.test.ts` passa com matchMedia mockado.
- [ ] T8 Criar SystemBar, Clock via hook e ThemeToggle — files: src/components/ui/SystemBar.tsx, src/components/ui/SystemBar.test.tsx, src/components/ui/ThemeToggle.tsx, src/components/ui/ThemeToggle.test.tsx, src/components/ui/useClock.ts — tests: src/components/ui/SystemBar.test.tsx, src/components/ui/ThemeToggle.test.tsx — closes: F1 (barra de sistema e tema)
  SystemBar tem marca, menu Sobre/Projetos/Mensagens/Contato, `<time>` em pt-BR e ThemeToggle; useClock atualiza a cada segundo e limpa o intervalo.
  Done when: `npm test -- src/components/ui/SystemBar.test.tsx src/components/ui/ThemeToggle.test.tsx` prova horário com fake timers, comandos do menu e alternância do tema.
- [ ] T9 Criar o Hero — files: src/apps/hero/Hero.tsx, src/apps/hero/Hero.test.tsx — tests: src/apps/hero/Hero.test.tsx — closes: F1 (hero)
  Renderiza a linha de cargo, o h1 com `<div>` em ênfase e a descrição humorada vinda de `profile.ts`.
  Done when: `npm test -- src/apps/hero/Hero.test.tsx` encontra role, heading e texto do mockup.
- [ ] T10 Criar o Profile com identidade e menu lateral — files: src/apps/profile/Profile.tsx, src/apps/profile/Profile.test.tsx — tests: src/apps/profile/Profile.test.tsx — closes: F1 (perfil)
  Mostra nome, cargo e foto (ou iniciais quando `photo` está vazio), além dos três botões Sobre mim, Projetos e Contato que emitem o comando recebido.
  Done when: `npm test -- src/apps/profile/Profile.test.tsx` encontra nome, menu e cada comando.
- [ ] T11 Criar Dock e DockItem com badge e estado ativo — files: src/components/ui/Dock.tsx, src/components/ui/Dock.test.tsx, src/components/ui/DockItem.tsx, src/components/ui/DockItem.test.tsx — tests: src/components/ui/Dock.test.tsx, src/components/ui/DockItem.test.tsx — closes: F1 (dock)
  Dock é uma navegação com seis itens, `aria-current` no ativo, badge `999+` na Lixeira e um callback de launch por item.
  Done when: `npm test -- src/components/ui/Dock.test.tsx src/components/ui/DockItem.test.tsx` encontra a navegação, os seis botões e o badge no nome acessível.
- [ ] T12 Criar o app Terminal com motor de comandos, histórico e atalhos — files: src/apps/terminal/commands.ts, src/apps/terminal/commands.test.ts, src/apps/terminal/useTerminal.ts, src/apps/terminal/Terminal.tsx, src/apps/terminal/Terminal.test.tsx — tests: src/apps/terminal/commands.test.ts, src/apps/terminal/Terminal.test.tsx — closes: F1 (terminal)
  `commands.ts` cobre whoami, stack, projetos, contato, help, clear, aliases ls/sobre/ajuda/limpar, comando desconhecido e histórico de 50; `useTerminal` trata ArrowUp/ArrowDown com rascunho; Terminal renderiza Window ou Sheet conforme o layout, quick commands, `aria-live="polite"`, kbd do atalho e Ctrl/Cmd+K.
  Done when: `npm test -- src/apps/terminal` passa e `npm run typecheck` confirma o union dos comandos.
- [ ] T13 Criar o app Mensagens com playback, participantes, avisos e replay — files: src/apps/messages/useChatPlayback.ts, src/apps/messages/useChatPlayback.test.ts, src/apps/messages/Messages.tsx, src/apps/messages/Messages.test.tsx — tests: src/apps/messages/useChatPlayback.test.ts, src/apps/messages/Messages.test.tsx — closes: F1 (mensagens)
  O hook usa timers, limpa no unmount e no replay e mostra tudo de uma vez com `prefers-reduced-motion: reduce`; Messages exibe os três participantes, as onze etapas, avisos de entrada/saída, botão Repetir e a ação de contato.
  Done when: `npm test -- src/apps/messages` passa com fake timers e sem timer pendente após unmount.
- [ ] T14 Criar o app Lixeira com quatro arquivos, previews e Esvaziar — files: src/apps/trash/Trash.tsx, src/apps/trash/Trash.test.tsx — tests: src/apps/trash/Trash.test.tsx — closes: F1 (lixeira)
  Selecionar arquivo mostra o preview, move o foco e marca `aria-pressed`; Esvaziar mostra o estado vazio, zera a contagem e chama `onEmptied` para a dock esconder o badge.
  Done when: `npm test -- src/apps/trash/Trash.test.tsx` cobre cada preview, o foco, a contagem 0 e o callback.
- [ ] T15 Criar as chamadas para ação com WhatsApp, CV atrás da flag e Projetos — files: src/apps/profile/Actions.tsx, src/apps/profile/Actions.test.tsx, src/apps/profile/Profile.tsx — tests: src/apps/profile/Actions.test.tsx — closes: F1 (CTAs com CV desabilitado)
  WhatsApp é `<a target="_blank" rel="noopener noreferrer">`; CV desabilitado com explicação quando `cvAvailable` é false e link quando true; Projetos chama `onCommand('projetos')`.
  Done when: `npm test -- src/apps/profile/Actions.test.tsx` prova os dois estados da flag, o rel do WhatsApp e o callback de Projetos.
- [ ] T16 Compor o App: providers, shell responsivo, estado das janelas, foco e badge — files: src/App.tsx, src/App.test.tsx — tests: src/App.test.tsx — closes: F1 (integração)
  App envolve o ThemeProvider, escolhe Window ou Sheet com useMediaQuery, controla abertura/minimização/expansão, roteia comandos para o terminal, fecha com Escape devolvendo o foco ao botão da dock e esconde o badge após esvaziar.
  Done when: `npm test -- src/App.test.tsx` prova as cinco regiões no desktop, `data-layout="stack"` com 390 px mockado, abertura/fechamento com foco, WhatsApp e Projetos; `npm run typecheck` e `npm run build` passam.
- [ ] T17 Escrever o README com stack, comandos e passos de deploy — files: README.md — tests: none — closes: F1 (documentação e placeholders)
  Documenta stack, engine Node, `npm install`, `npm run dev`, `test`, `typecheck`, `lint`, `format`, `build`, a chave `portfolio:theme`, os placeholders `TODO(profile)` e o deploy na Vercel.
  Done when: `npx prettier --check README.md` sai 0 e o README contém as seções Instalação, Scripts, Conteúdo e Deploy.
- [ ] T18 Criar a configuração estática da Vercel — files: vercel.json — tests: none — closes: F3 (config no repositório)
  Define `framework: "vite"`, `buildCommand: "npm run build"` e `outputDirectory: "dist"`, sem rewrite porque não há router.
  Done when: `node -e` valida o JSON e os três campos, e `npm run build` gera `dist/index.html`.

## Ledger
- 2026-12-02 created.
- 2026-12-02 T1 done: deps instaladas, typecheck/lint/build exit 0
- 2026-12-02 typecheck, lint, build, format:check exit 0; smoke test 1/1 passed via verifier
