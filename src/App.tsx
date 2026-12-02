import { ThemeProvider } from './theme/ThemeProvider'
import { SystemBar } from './components/ui/SystemBar'
import { Window } from './components/ui/Window'

export function App() {
  return (
    <ThemeProvider>
      <Window
        title="Portfólio · Frontend Sênior"
        icon={null}
        onMinimize={() => {}}
        onExpand={() => {}}
        onClose={() => {}}
      >
        <SystemBar />
        <main>
          <h1>Portfólio · Frontend Sênior</h1>
          <p>O desktop está sendo montado. Volte em instantes.</p>
        </main>
      </Window>
    </ThemeProvider>
  )
}
