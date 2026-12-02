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
- Stack fixa: Vite 8, React 19, TypeScript 6.0.3 e styled-components 6; Node.js 22.22.2 ou superior.
- Testes com Vitest, React Testing Library, jest-dom, user-event e jsdom.
- Nenhuma dependência além da lista aprovada no arquivo de trabalho 0001.
- Todo texto de interface em pt-BR, preservando o humor do mockup.
- Conteúdo pessoal centralizado em `src/data/profile.ts`, com placeholders marcados.
- Download do CV controlado por flag; enquanto falsa, o botão fica desabilitado com explicação.
- Animações apenas em CSS e desligadas quando `prefers-reduced-motion: reduce`.
- Acessibilidade: HTML semântico, navegação por teclado, foco visível e gestão de foco.
- Deploy estático na Vercel, sem servidor.

## Features
- F1 Página no ar com barra de sistema (relógio), hero, perfil e dock fixa — status: active — work: 0002-desktop-page-shell.md
- F2 Janelas flutuantes no desktop e pilha no mobile, com foco e teclado — status: todo — work: none
- F3 Terminal com seis comandos e histórico com atalho — status: todo — work: none
- F4 Chat de três participantes com replay — status: todo — work: none
- F5 Lixeira com quatro arquivos, prévias, esvaziar e badge na dock — status: todo — work: none
- F6 Botões WhatsApp e Projetos; botão de CV desabilitado pela flag — status: todo — work: none
- F7 Alternância de tema claro e escuro, persistida no navegador — status: todo — work: none
- F8 Conteúdo real do perfil e arquivo do CV para download — status: todo — work: none
