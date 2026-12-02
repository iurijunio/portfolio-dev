import { ThemeToggle } from './ThemeToggle'
import { useClock } from './useClock'

export function SystemBar() {
  const time = useClock()

  return (
    <div className="flex justify-between items-center p-2">
      <div className="flex items-center gap-4">
        <span className="font-bold">Portfólio</span>
        <nav>
          <ul className="flex gap-4">
            <li>
              <a href="#sobre">Sobre</a>
            </li>
            <li>
              <a href="#projetos">Projetos</a>
            </li>
            <li>
              <a href="#mensagens">Mensagens</a>
            </li>
            <li>
              <a href="#contato">Contato</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <span>{time}</span>
        <ThemeToggle />
      </div>
    </div>
  )
}
