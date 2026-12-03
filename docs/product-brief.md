# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Recrutador tech: confirmar aderência à vaga, baixar o CV e iniciar contato sem procurar links.
- Tech lead: avaliar organização de componentes, testes, acessibilidade e qualidade do código.
- Gerente de contratação: entender o perfil e o humor do candidato sem ler um texto longo.

## Product Purpose

Uma lista de tecnologias no currículo não mostra como o candidato pensa, organiza código e trata detalhes de interface. O portfólio existe para provar, em menos de um minuto, que o candidato domina React, TypeScript e styled-components, e deixar contato e currículo a um clique. Sucesso é o recrutador baixar o CV ou iniciar contato sem procurar links, e o tech lead abrir o código e encontrar componentes, testes e acessibilidade acima da média.

## Positioning

O portfólio prova domínio de front-end porque o próprio site é um desktop macOS funcional: janelas reais arrastáveis, dock e, nas próximas fases, terminal e chat, tudo em React 19, TypeScript e styled-components com testes de comportamento. Outro portfólio dev pode imitar a estética, não a mecânica entregue pelo próprio site.

## Operating Context

- O visitante usa o site no navegador, em desktop acima de 720 px ou em mobile de até 720 px.
- O site é estático, publicado na Vercel, sem backend, banco ou autenticação.
- O CV é baixado pelo visitante e o contato acontece por WhatsApp.
- O conteúdo pessoal fica em src/data/profile.ts; o deploy é feito a partir do repositório.

## Capabilities and Constraints

- Stack fixa: Vite 8, React 19, TypeScript 6.0.3, styled-components 6; Node.js 22.22.2 ou superior.
- Testes com Vitest, React Testing Library, jest-dom, user-event e jsdom.
- Dependências aprovadas além da stack: lucide-react para ícones (aprovado pelo usuário em 2026-12-02). Nenhuma outra sem aprovação.
- Todo texto de interface em pt-BR; o teor do mockup preserva humor seco; sem emoji.
- Conteúdo pessoal centralizado em src/data/profile.ts, com placeholders marcados.
- Download do CV controlado por flag; enquanto falsa, o botão fica desabilitado com explicação.
- Animações apenas em CSS, desligadas quando prefers-reduced-motion: reduce.
- Sem backend, sem requisição de rede e sem storage além da chave de tema portfolio:theme.
- Features F1 a F8 e o status de cada uma ficam em docs/product.md.

## Brand Commitments

- Sem logo; a identidade vem do desktop macOS e da precisão da interface.
- Voz em pt-BR, direta, com humor seco e sem exclamações.
- Nenhum texto, depoimento, métrica ou cliente pode ser inventado.

## Evidence on Hand

- src/data/profile.ts com o conteúdo pessoal e placeholders marcados.
- public/retrato.webp e public/fundo-2.webp como retrato e fundo reais.
- Código, testes e histórico em docs/history.md como prova de processo.
- Não existem depoimentos, cases, clientes, métricas ou prêmios: nada disso pode ser fabricado.

## Product Principles

1. O site é a prova: cada feature visível demonstra domínio de front-end.
2. Comportamento testado: todo componente tem teste de comportamento e o gate é lint, testes e build verdes.
3. Desktop de verdade: janelas, foco e teclado funcionam como no macOS, não são imagens.
4. Humor seco e pt-BR, sem emoji e sem texto genérico de template.
5. Tudo no cliente: sem rede, sem backend, sem promessa que o navegador não cumpre.

## Accessibility & Inclusion

- HTML semântico, navegação por teclado, foco visível e gestão de foco: ao fechar ou minimizar uma janela, o foco volta ao botão da dock que a abriu.
- Toda animação respeita prefers-reduced-motion: reduce.
- Alvos de toque e contraste seguem o padrão dos componentes existentes.
