---
name: Portfólio Frontend Interativo
description: Desktop macOS violeta com janelas de vidro, ícones de traço e humor seco.
colors:
  accent-dark: '#dcc7ff'
  accent-light: '#6b3fae'
  mint-dark: '#b2efd9'
  mint-light: '#1f7a63'
  desktop-dark: '#0e081a'
  desktop-light: '#f4f0fb'
  panel-dark: '#1b1428'
  panel-light: '#fbf8ff'
  chrome-dark: '#2b213b'
  chrome-light: '#ece5f8'
  glass-dark: '#251a39'
  glass-light: '#ffffff'
  text-dark: '#f7f4ff'
  text-light: '#241a33'
  muted-dark: '#cbc3dc'
  muted-light: '#5f5373'
  accent-ink-dark: '#24123f'
  accent-ink-light: '#ffffff'
typography:
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
  mono:
    fontFamily: "'SFMono-Regular', 'Cascadia Code', Consolas, monospace"
rounded:
  sm: '0.5rem'
  md: '0.65rem'
  lg: '1rem'
  xl: '1.35rem'
  window: '1.15rem'
  pill: '999px'
  circle: '50%'
spacing:
  xxs: '0.25rem'
  xs: '0.5rem'
  sm: '0.75rem'
  md: '1rem'
  lg: '1.5rem'
  xl: '2rem'
  xxl: '3rem'
components:
  button-icon:
    backgroundColor: '{colors.chrome-dark}'
    textColor: '{colors.text-dark}'
    rounded: '{rounded.circle}'
    size: '2.75rem'
    padding: '0'
  window:
    backgroundColor: '{colors.panel-dark}'
    textColor: '{colors.text-dark}'
    rounded: '{rounded.window}'
    padding: '{spacing.md}'
  window-control:
    backgroundColor: 'transparent'
    textColor: '{colors.muted-dark}'
    rounded: '{rounded.circle}'
    size: '1rem'
    padding: '0'
  dock:
    backgroundColor: '{colors.glass-dark}'
    textColor: '{colors.text-dark}'
    rounded: '{rounded.xl}'
    padding: '{spacing.xs} {spacing.md}'
  button-primary:
    backgroundColor: '{colors.accent-dark}'
    textColor: '{colors.accent-ink-dark}'
    rounded: '{rounded.pill}'
    padding: '{spacing.sm} {spacing.lg}'
---

# Design System: Portfólio Frontend Interativo

## Overview

**Creative North Star: "Macintosh de Madrugada"**

O portfólio se comporta como uma área de trabalho violeta às duas da manhã: fundo profundo, janelas de vidro flutuando com sombra longa e uma dock discreta ao pé da tela. A referência é o Macintosh clássico reinterpretado com humor seco — nada de gradiente chamativo, brilho colorido ou borda decorativa. A luz vem da sombra, nunca do contorno.

A personalidade é lúdica e retrô sem virar caricatura: a paleta é quase toda violeta e lavanda, com dois verdes de menta reservados para sinal e confirmação. O movimento é curto e contido — 160ms ease-out, elevação de 1px no hover — e some por completo para quem pede movimento reduzido. O acento lavanda é raro de propósito: foco, ícone ativo e chamada principal, nunca pano de fundo.

**Key Characteristics:**

- Área de trabalho violeta com janelas de vidro flutuantes e dock fixa.
- Profundidade só por sombra: nenhuma superfície tem borda de 1px.
- Acento lavanda em no máximo 10% da tela.
- Ícones lucide com traço de 2px: 20px na dock e 14px nos controles de janela.
- Hover expressivo com transição de 160ms, desligada em prefers-reduced-motion.

## Colors

Paleta noturna de violeta e lavanda, com menta como sinal; cada papel existe em par escuro e claro, e o tema troca os dois conjuntos sem mudar a hierarquia.

- **Lavanda Elétrica** (#dcc7ff): o acento do tema escuro. Aparece no anel de foco, no ícone ativo da dock e no botão primário; é a única cor que pede atenção.
- **Lavanda Profunda** (#6b3fae): o mesmo acento no tema claro, escurecido para manter contraste sobre papel lavanda.
- **Menta Sinal** (#b2efd9): confirmação e estado positivo no escuro, como o indicador de janela aberta na dock.
- **Menta Confirmada** (#1f7a63): a menta no tema claro, mais densa para não sumir no fundo.
- **Violeta Núcleo** (#0e081a): o fundo da área de trabalho no escuro. É a cor que dá a sensação de madrugada.
- **Papel Lavanda** (#f4f0fb): o fundo da área de trabalho no claro, um branco levemente violeta.
- **Vidro Noturno** (#1b1428): a superfície opaca das janelas no escuro, um degrau acima do fundo.
- **Vidro Diurno** (#fbf8ff): a superfície das janelas no claro.
- **Cromo Noturno** (#2b213b): o corpo dos botões da dock e dos controles de janela no escuro.
- **Cromo Diurno** (#ece5f8): o mesmo cromo no claro.
- **Vidro Fumê** (#251a39): a lâmina translúcida da dock no escuro; no código entra com alfa para deixar o fundo atravessar.
- **Vidro Leitoso** (#ffffff): a lâmina da dock no claro, também aplicada com alfa.
- **Tinta Lunar** (#f7f4ff): texto principal no escuro.
- **Tinta Ameixa** (#241a33): texto principal no claro.
- **Lavanda Fraca** (#cbc3dc): texto secundário, legendas e o papel do cargo no Hero no escuro.
- **Ameixa Fumada** (#5f5373): texto secundário no claro.
- **Tinta de Lavanda** (#24123f): texto sobre o acento no escuro; substitui o branco para o botão primário não vibrar.
- **Tinta de Lavanda** (#ffffff): a mesma função no claro, onde o acento é escuro.

**A Regra do Acento Raro.** O acento lavanda ocupa no máximo 10% de qualquer tela. Ele marca foco, seleção e a ação principal; quando vira fundo de seção ou decoração, perde o poder de sinalizar.

## Typography

**Body Font:** system-ui (com -apple-system, 'Segoe UI', sans-serif)
**Mono Font:** 'SFMono-Regular' (com 'Cascadia Code', Consolas, monospace)

**Character:** a pilha do sistema entrega a sensação de aplicativo nativo, sem download de fonte e sem ruído de época; a mono entra só onde a interface finge ser terminal, como o relógio da barra superior.

- **Corpo** (400, 100%/1.5, system-ui): todo texto de leitura, com o ritmo de linha do `body`.
- **Título** (700 no `<em>`, tamanho herdado do navegador, 1.2): o `h1` do Hero, com a primeira parte do headline em `<em>` de peso 600.
- **Rótulo** (400, 0.875rem, cor secundária): o papel do cargo acima do headline.
- **Mono** (400, herdada): relógio do sistema e futuros textos de terminal.

## Layout

Acima de 720px o produto é uma área de trabalho: o fundo ocupa o viewport inteiro e a dock fica presa ao rodapé. A janela Perfil é uma moldura fixa de 20rem por 22rem que nasce em `x: 24px` e `y: 40px`; arrastar a barra de título a move e a mantém dentro do viewport, presa por uma margem de 16px em cada lado e por um recuo inferior de 80px para a dock. O conteúdo do Hero fica numa coluna de até 480px com padding de 2rem por 1rem, para o texto não competir com a janela.

Até 720px a mesma dock continua fixa, mas as janelas viram cartões empilhados e sobrepostos: cada cartão ocupa até 26rem de largura e invade 1.5rem o cartão anterior. O mais recente fica na frente, tocar ou focar um cartão atrás o traz para a frente, e não existe arrasto nem maximizar.

O espaçamento segue uma escala única de 0.25rem a 3rem (`xxs` a `xxl`). A dock usa `sm` entre os ícones e `xs` por `md` de respiro interno; a barra de título usa `xs`; o corpo das janelas usa `md`. A barra do sistema fica no topo com `xs` de padding e separa marca, menu, relógio e alternador de tema por `md` e `xs`.

## Elevation & Depth

A profundidade é só sombra. Janelas, dock e cartões não levam borda de 1px; a separação entre superfícies vem de sombras longas e difusas sobre o violeta. Os tokens `colors.line` existem apenas para divisores internos — uma linha entre linhas de uma lista, nunca o contorno de uma superfície. No hover a sombra cresce e o elemento sobe 1px, o que reforça a leitura de objeto físico.

- **Janela** (`box-shadow: 0 24px 62px #08051085, 0 6px 14px #08051045`): a sombra principal, longa e macia, que separa a janela do fundo.
- **Dock** (`box-shadow: 0 14px 45px #08051290, inset 0 1px 0 #f5eaff12`): sombra de flutuação com um brilho interno no topo que sugere vidro.
- **Ícone** (`box-shadow: 0 5px 12px #11082176, inset 0 1px 0 #ffffff33`): cada botão da dock e cada controle parece uma pastilha apoiada.
- **Retrato** (`box-shadow: 0 4px 12px #11082080`): a foto de perfil ganha peso sem borda.
- **Selo** (`box-shadow: 0 2px 6px #08051189`): indicadores pequenos, como o ponto de janela aberta na dock.
- **Reentrância** (`box-shadow: inset 0 2px 7px #08051163`): campos e áreas afundadas, onde a luz entra em vez de sair.

O tema claro repete o mesmo vocabulário com sombras violeta mais fracas (`theme.shadows` já entrega o conjunto certo para cada tema). Use o token, nunca um valor solto.

**A Regra do Vidro sem Borda.** Nenhuma janela, dock ou cartão recebe borda de 1px. Se uma superfície precisa se separar de outra, a resposta é sombra, não contorno; `colors.line` só aparece em divisores internos.

## Shapes

O vocabulário é de cantos arredondados generosos: `0.5rem` para peças pequenas, `0.65rem` para médio, `1rem` para blocos, `1.35rem` para a bandeja da dock e `1.15rem` para a moldura da janela. Botões de ícone e controles de janela são círculos (`50%`); a ação principal é uma pílula (`999px`).

Nada ganha contorno: a moldura só corta o próprio conteúdo no raio (`overflow: hidden`), e a silhueta retrô vem do raio, do vidro e da sombra, não de bordas, chanfros ou molduras.

## Components

- **Botão de ícone da dock** (`button-icon`): círculo de 2.75rem com fundo cromado e ícone lucide de 20px. Recebe `aria-label` com o nome do aplicativo; o ícone em si é `aria-hidden`. Desabilitado, cai para 40% de opacidade. No hover sobe 1px e a sombra cresce em 160ms, desligado em `prefers-reduced-motion`; no foco, anel de 2px na cor de acento com 2px de afastamento.
- **Janela** (`window`): superfície `panel` com raio de `1.15rem`, sombra `window` e padding `md`, sem borda. A barra de título tem padding `xs`, ícone e título à esquerda, controles à direita. Com a janela focada, as setas a movem 12px e com Shift 48px; Escape fecha. Abrir, fechar e maximizar animam opacidade e escala em 160ms.
- **Controle de janela** (`window-control`): círculo transparente de 1rem com ícone lucide de 14px na cor secundária — `Minus` para minimizar, `Square` para maximizar/restaurar e `X` para fechar. Cada controle é um botão com rótulo próprio; o verde carrega `aria-pressed` e o rótulo alterna entre Expandir e Restaurar, e some quando a janela vira cartão no mobile. O foco visível mostra o anel de 2px na cor de acento.
- **Dock** (`dock`): bandeja fixa no rodapé, centrada, com fundo `glass` translúcido, raio `xl`, sombra `dock` e padding `xs` por `md`. Os ícones ficam separados por `sm`, e o aplicativo aberto recebe um indicador: um ponto menta de 4px no centro da base do ícone, que fica secundário quando a janela está minimizada.
- **Botão primário** (`button-primary`): fundo de acento, texto na tinta de lavanda, raio de pílula e padding `sm` por `lg`. No hover sobe 1px e a sombra cresce; no foco mostra o anel de acento com 2px de afastamento.

Todo elemento interativo transiciona em 160ms ease-out. Ícone decorativo é `aria-hidden`; ícone que carrega significado vem com título ou `aria-label`.

**A Regra do Foco Lavanda.** Todo elemento focável mostra anel de 2px na cor de acento, com 2px de afastamento. O foco nunca é removido nem substituído por mudança sutil de cor.

**A Regra do Movimento Reduzido.** Toda transição e animação desliga em `prefers-reduced-motion: reduce`. O elemento aparece no estado final, sem movimento.

## Do's and Don'ts

**Faça:**

- Profundidade com as sombras do tema; a janela sobe 1px no hover e a sombra cresce.
- Anel de foco de 2px na cor de acento em todo elemento focável.
- Acento lavanda em no máximo 10% da tela, reservado a foco, seleção e ação principal.
- Ícones lucide com traço de 2px: 20px na dock, 14px nos controles de janela.
- Texto de interface em pt-BR, direto e com humor seco, sem exclamação.

**Não faça:**

- Não use borda de 1px como contorno de janela, dock ou cartão; `colors.line` é só divisor interno.
- Não use gradiente chamativo nem brilho colorido como decoração.
- Não troque ícones por emoji ou glifo de texto.
- Não crie cor fora do tema: toda superfície, texto e acento vêm dos tokens.
- Não anime sem a saída de `prefers-reduced-motion`.
