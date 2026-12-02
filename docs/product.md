# Portfólio Frontend Interativo

## Problem
Uma lista de tecnologias no currículo não mostra como o candidato pensa, organiza código e trata
detalhes de interface. O portfólio precisa provar, em menos de um minuto, que o candidato domina
React, TypeScript e styled-components, e deixar o contato e o currículo a um clique.

## Users
- Recrutador tech: confirmar aderência à vaga, baixar o CV e iniciar contato sem procurar links.
- Tech lead: avaliar organização de componentes, testes, acessibilidade e qualidade do código.
- Gerente de contratação: entender o perfil e o humor do candidato sem ler um texto longo.

## Goals
- Em telas largas (acima de 720 px), mostrar uma área de trabalho estilo macOS com barra de
  sistema, hero, perfil, dock e terminal.
- Em telas de até 720 px, mostrar dock fixo e janelas empilhadas com sobreposição, sem folha
  fullscreen.
- Manter funcionais: barra de sistema, hero, perfil, dock com badge da lixeira, terminal com seis
  comandos, histórico e atalho, chat de três participantes com replay, e lixeira com quatro
  arquivos, prévias e ação de esvaziar.
- Oferecer três chamadas para ação: WhatsApp, download do CV e visualização de projetos.
- Alternar tema claro e escuro com a escolha persistida no navegador.
- Entregar todo componente com teste de comportamento e o build passando.
- Publicar o site na Vercel a partir do repositório.

## Non-goals
- Backend, banco de dados, autenticação, CMS ou painel administrativo.
- Chat real, formulário de contato com envio ou qualquer requisição de rede.
- Internacionalização, SSR, blog, roteamento com múltiplas páginas ou analytics.
- Biblioteca de animação; as animações são CSS.
- Aplicativo nativo ou PWA instalável.

## Constraints
- Stack fixa: Vite 8, React 19, TypeScript 5.9 e styled-components 6; Node.js 22.22.2 ou superior.
- Testes com Vitest, React Testing Library, jest-dom, user-event e jsdom.
- Nenhuma dependência além da lista aprovada no arquivo de trabalho 0001.
- Todo texto de interface em pt-BR, preservando o humor do mockup.
- Conteúdo pessoal centralizado em `src/data/profile.ts`, com placeholders marcados.
- Download do CV controlado por flag; enquanto falsa, o botão fica desabilitado com explicação.
- Animações apenas em CSS e desligadas quando `prefers-reduced-motion: reduce`.
- Acessibilidade: HTML semântico, navegação por teclado, foco visível e gestão de foco.
- Deploy estático na Vercel, sem servidor.

## Features
- F1 Área de trabalho interativa: shell macOS com janelas flutuantes no desktop e pilha com dock
  fixa no mobile, barra de sistema com relógio, hero, perfil, dock, terminal, chat, lixeira e
  alternância de tema persistida; CTAs de WhatsApp e Projetos com o botão de CV desabilitado pela
  flag; conteúdo placeholder com `TODO(profile)` em `src/data/profile.ts`; e a config da Vercel no
  repositório (`vercel.json` e README) — status: active — work: 0001-portfolio-react.md
- F2 Conteúdo real do perfil e arquivo do CV para download — status: todo — work: none — fora do
  escopo de 0001-portfolio-react.md, que entrega apenas placeholders e o botão de CV desabilitado
- F3 Publicação em produção na Vercel com domínio próprio — status: todo — work:
  0001-portfolio-react.md (só o `vercel.json` do repositório, tarefa T18; publicação e domínio
  ficam para outro trabalho)
- F4 Prévia social, metadados e imagem de compartilhamento — status: todo — work: none — fora do
  escopo de 0001-portfolio-react.md
