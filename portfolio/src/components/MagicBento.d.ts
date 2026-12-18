import type { CSSProperties, MouseEvent, ReactNode } from 'react'

export interface MagicBentoVisualProps {
  value?: string
  note?: string
  interactive?: boolean
  trigger?: string
  hash?: string
  steps?: Array<{ label: string; time: string }>
  labels?: string[]
}

export interface MagicBentoItem {
  id?: string | number
  title?: string
  description?: string
  label?: string
  icon?: ReactNode
  visual?: ReactNode | string
  visualProps?: MagicBentoVisualProps
  visualIsInteractive?: boolean
  content?: ReactNode
  image?: string
  href?: string
  target?: string
  rel?: string
  onClick?: (event: MouseEvent<HTMLElement>) => void
  colSpan?: number
  rowSpan?: number
}

export interface MagicBentoProps {
  items?: MagicBentoItem[]
  columns?: number
  rowHeight?: number
  gap?: number
  radius?: number
  theme?: 'dark' | 'light'
  glowColor?: string
  textAutoHide?: boolean
  enableBorderGlow?: boolean
  enableSpotlight?: boolean
  spotlightRadius?: number
  enableStars?: boolean
  particleCount?: number
  enableTilt?: boolean
  enableMagnetism?: boolean
  clickEffect?: boolean
  intro?: boolean
  disableAnimations?: boolean
  onItemClick?: (item: MagicBentoItem, index: number) => void
  className?: string
  style?: CSSProperties
}

declare function MagicBento(props: MagicBentoProps): ReactNode

export default MagicBento
