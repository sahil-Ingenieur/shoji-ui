import { ToastNotification } from '@carbon/react'
import classnames from 'classnames'

export interface ToastProps {
  title: string
  description?: string
  kind?: 'info' | 'success' | 'warning' | 'error'
  onClose?: () => void
  /** Auto-dismiss after this many milliseconds. 0 keeps it open. */
  timeout?: number
  className?: string
}

export function Toast({ title, description, kind = 'info', onClose, timeout = 0, className }: ToastProps) {
  return (
    <ToastNotification
      kind={kind}
      title={title}
      subtitle={description}
      timeout={timeout}
      onClose={() => {
        onClose?.()
        return true
      }}
      className={classnames('shoji-toast', className)}
    />
  )
}
