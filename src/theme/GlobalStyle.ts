import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    min-width: 280px;
    color-scheme: ${({ theme }) => (theme.name === 'dark' ? 'dark' : 'light')};
  }

  body {
    margin: 0;
    min-height: 100vh;
    min-height: 100dvh;
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.desktop};
    font: 100%/1.5 ${({ theme }) => theme.fonts.body};
    isolation: isolate;
  }

  body::before {
    position: fixed;
    inset: 0;
    z-index: -1;
    content: '';
    background:
      linear-gradient(180deg, ${({ theme }) => theme.colors.highlight}, transparent 58%),
      radial-gradient(ellipse at 85% 90%, ${({ theme }) => theme.colors.accentWash}, transparent 70%);
  }

  button,
  input {
    border: 0;
    font: inherit;
  }

  button {
    color: inherit;
    cursor: pointer;
    touch-action: manipulation;
  }

  h1,
  h2,
  h3,
  h4,
  p {
    margin: 0;
  }

  a {
    color: inherit;
  }

  svg {
    display: block;
    width: 1.125rem;
    height: 1.125rem;
    flex: none;
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 3px;
  }

  [hidden] {
    display: none !important;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition: none !important;
      animation: none !important;
    }
  }
`
