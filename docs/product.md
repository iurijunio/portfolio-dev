# Portfólio Desktop

## Problem
Recrutadores e tech leads decidem em poucos minutos se um candidato frontend merece entrevista.
Uma página estática genérica não prova domínio da stack da empresa-alvo nem fica na memória.
Este portfólio entrega a prova técnica dentro de uma interface de sistema operacional, onde cada
app é uma peça real de React, TypeScript e styled-components.

## Users
- Recrutador: confirma em menos de um minuto quem é o candidato, o cargo e como falar com ele.
- Tech lead: avalia componentização, testes e acessibilidade antes de chamar para a entrevista.
- Candidato (dono do site): atualiza nome, links e textos em um único arquivo, sem tocar em componentes.

## Goals
- Abrir em tela larga como um desktop estilo macOS: barra de sistema, hero, perfil e dock.
- Abrir em tela pequena como janelas iOS empilhadas sobrepostas, com dock fixa e sem folhas fullscreen.
- Oferecer três chamadas para ação: WhatsApp, download do CV e ver projetos.
- Provar a stack alvo com componentes modulares, TypeScript e testes de comportamento.
- Manter o humor do mockup na copy em pt-BR.

## Non-goals
- Backend, CMS ou área administrativa.
- Internacionalização.
- Server-side rendering.
- Blog.

## Constraints
- Stack fixa: Vite, React, TypeScript, styled-components; testes com Vitest e React Testing Library.
- Deploy estático na Vercel, sem servidor próprio.
- Conteúdo em `src/data/profile.ts`, com placeholders marcados; download do CV atrás de feature flag.
- Copy em pt-BR; referência visual em `portfolio-astra/index.html`.
- Animação só em CSS, respeitando `prefers-reduced-motion`.
- Tema claro e escuro, com a escolha persistida em `localStorage`.

## Features
- F1 Fundação do projeto: Vite, React, TypeScript, styled-components, Vitest, RTL e estrutura de pastas — status: todo — work: none
- F2 Shell responsivo: desktop macOS em tela larga e janelas iOS empilhadas com dock fixa no mobile — status: todo — work: none
- F3 Barra de sistema: marca, menu e relógio ao vivo — status: todo — work: none
- F4 Hero e perfil: linha de cargo, headline humorada, foto e menu lateral — status: todo — work: none
- F5 Dock: ícones dos apps e badge da lixeira — status: todo — work: none
- F6 App Terminal: comandos whoami, stack, projetos, contato, help, clear, histórico, atalhos e controles de janela — status: todo — work: none
- F7 App Mensagens: thread iMessage de 3 participantes sobre vaga, com replay — status: todo — work: none
- F8 App Lixeira: quatro arquivos piada, previews e ação esvaziar — status: todo — work: none
- F9 Tema claro e escuro com toggle persistido — status: todo — work: none
- F10 Chamadas para ação: WhatsApp, CV atrás de feature flag e projetos — status: todo — work: none
- F11 Conteúdo final em src/data/profile.ts e deploy na Vercel — status: todo — work: none
