import * as React from 'react'

export const ICON_SYMBOLS = {
  terminal: 'i-terminal',
  user: 'i-user',
  folder: 'i-folder',
  mail: 'i-mail',
  code: 'i-code',
  chevron: 'i-chevron',
  enter: 'i-enter',
  github: 'i-github',
  linkedin: 'i-linkedin',
  grid: 'i-grid',
  chat: 'i-chat',
  replay: 'i-replay',
  trash: 'i-trash',
  globe: 'i-globe',
  file: 'i-file',
  sun: 'i-sun',
  moon: 'i-moon',
} as const satisfies Record<string, string>

export type IconName = keyof typeof ICON_SYMBOLS

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName
  size?: number
  title?: string
}

export const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ name, size = 24, title, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      aria-hidden={!title}
      role={title ? 'img' : undefined}
      {...props}
    >
      {title && <title>{title}</title>}
      <use href={`#${ICON_SYMBOLS[name]}`} />
    </svg>
  ),
)

Icon.displayName = 'Icon'
