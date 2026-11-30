import type { ReactNode } from 'react'
import { Tooltip as CarbonTooltip } from '@carbon/react'
import classnames from 'classnames'

export interface TooltipProps {
  label: ReactNode
  /** Must be a single focusable element so keyboard users can trigger the tooltip. */
  children: ReactNode
  align?: 'top' | 'bottom' | 'left' | 'right'
  className?: string
}

export function Tooltip({ label, children, align = 'top', className }: TooltipProps) {
  return (
    <CarbonTooltip label={label} align={align} className={classnames('shoji-tooltip', className)}>
      {children}
    </CarbonTooltip>
  )
}
