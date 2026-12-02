import styled from 'styled-components'

export const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  /* styled by tokens later */
`

Button.defaultProps = {
  $variant: 'primary',
}

Button.displayName = 'Button'
