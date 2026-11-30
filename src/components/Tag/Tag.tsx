import type { ReactNode } from 'react'
import { Tag as CarbonTag } from '@carbon/react'
import classnames from 'classnames'

export type TagTone = 'neutral' | 'accent' | 'success' | 'danger' | 'outline'

const typeByTone: Record<TagTone, string> = {
  neutral: 'gray',
  accent: 'blue',
  success: 'green',
  danger: 'red',
  outline: 'outline',
}

export interface TagProps {
  children: ReactNode
  tone?: TagTone
  className?: string
}

export function Tag({ children, tone = 'neutral', className }: TagProps) {
  return (
    <CarbonTag type={typeByTone[tone]} className={classnames('shoji-tag', className)}>
      {children}
    </CarbonTag>
  )
}
