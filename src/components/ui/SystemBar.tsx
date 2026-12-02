import styled from 'styled-components'
import { ThemeToggle } from './ThemeToggle'
import { useClock } from './useClock'

const Bar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.text};
`

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`

const BrandName = styled.span`
  font-weight: 700;
`

const MenuList = styled.ul`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  list-style: none;
  margin: 0;
  padding: 0;
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
`

export function SystemBar() {
  const time = useClock()

  return (
    <Bar>
      <Brand>
        <BrandName>Portfólio</BrandName>
        <nav>
          <MenuList>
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
          </MenuList>
        </nav>
      </Brand>
      <Actions>
        <span>{time}</span>
        <ThemeToggle />
      </Actions>
    </Bar>
  )
}
