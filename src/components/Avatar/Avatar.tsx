import type { HTMLAttributes } from 'react'
import classnames from 'classnames'

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  name: string
  src?: string
  size?: number
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : ''
  return (first + last).toUpperCase()
}

/** Carbon has no avatar, so this one is built on the same tokens. */
export function Avatar({ name, src, size = 32, className, style, ...rest }: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={classnames('shoji-avatar', className)}
      style={{ width: size, height: size, ...style }}
      {...rest}
    >
      {src ? <img src={src} alt="" /> : initials(name)}
    </span>
  )
}
