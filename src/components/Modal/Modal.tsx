import type { ReactNode } from 'react'
import { Modal as CarbonModal } from '@carbon/react'
import classnames from 'classnames'

export interface ModalProps {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
  onSubmit?: () => void
  primaryLabel?: string
  secondaryLabel?: string
  danger?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
}

export function Modal({ open, title, children, onClose, onSubmit, primaryLabel = 'Confirm', secondaryLabel = 'Cancel', danger, size = 'sm', className }: ModalProps) {
  const passive = !onSubmit
  return (
    <CarbonModal
      open={open}
      modalHeading={title}
      passiveModal={passive}
      primaryButtonText={primaryLabel}
      secondaryButtonText={secondaryLabel}
      danger={danger}
      size={size}
      onRequestClose={onClose}
      onRequestSubmit={onSubmit}
      className={classnames('shoji-modal', className)}
    >
      {children}
    </CarbonModal>
  )
}
