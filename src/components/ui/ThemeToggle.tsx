import { useTheme } from '../../theme/useTheme'

export function ThemeToggle() {
  const { themeName, toggle } = useTheme()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={themeName === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
    >
      {themeName === 'dark' ? '🌙' : '☀️'}
    </button>
  )
}
