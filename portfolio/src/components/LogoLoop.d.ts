import type { CSSProperties, ReactNode } from 'react'

export type LogoLoopItem =
  | {
      src: string
      alt?: string
      title?: string
      href?: string
      ariaLabel?: string
      hoverColor?: string
      srcSet?: string
      sizes?: string
      width?: number
      height?: number
    }
  | {
      node: ReactNode
      alt?: string
      title?: string
      href?: string
      ariaLabel?: string
      hoverColor?: string
    }

export interface LogoLoopProps {
  logos: LogoLoopItem[]
  speed?: number
  direction?: 'left' | 'right' | 'up' | 'down'
  width?: number | string
  logoHeight?: number
  gap?: number
  pauseOnHover?: boolean
  hoverSpeed?: number
  fadeOut?: boolean
  fadeOutWidth?: number
  scaleOnHover?: boolean
  layout?: 'line' | 'wave' | 'arc' | 'orbit'
  bend?: number
  focus?: number
  magnify?: number
  tiltX?: number
  tiltY?: number
  step?: boolean
  muted?: number
  labels?: 'none' | 'hover' | 'inline' | 'below'
  draggable?: boolean
  scrollBoost?: number
  intro?: boolean
  renderItem?: (item: LogoLoopItem, key: string) => ReactNode
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

declare function LogoLoop(props: LogoLoopProps): ReactNode

export { LogoLoop }
export default LogoLoop
