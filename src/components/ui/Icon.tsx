import type { SVGProps } from 'react'
import {
  Copy,
  MessageCircle,
  Minus,
  Moon,
  Square,
  Sun,
  Terminal,
  Trash2,
  User,
  X,
} from 'lucide-react'

const ICONS = {
  minimize: Minus,
  maximize: Square,
  restore: Copy,
  close: X,
  user: User,
  terminal: Terminal,
  chat: MessageCircle,
  trash: Trash2,
  sun: Sun,
  moon: Moon,
} as const

export type IconName = keyof typeof ICONS

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  size?: number
}

export function Icon({ name, size = 20, className, ...props }: IconProps) {
  const Glyph = ICONS[name]

  return (
    <Glyph
      width={size}
      height={size}
      strokeWidth={2}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  )
}
