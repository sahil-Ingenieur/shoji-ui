import { forwardRef, useId, type ReactNode } from 'react'
import { Toggle } from '@carbon/react'
import classnames from 'classnames'

export interface SwitchProps {
  label: ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  onBlur?: () => void
  disabled?: boolean
  id?: string
  className?: string
  offLabel?: string
  onLabel?: string
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { label, checked, defaultChecked, onCheckedChange, id, className, offLabel = 'Off', onLabel = 'On', ...rest },
  ref,
) {
  const autoId = useId()
  return (
    <Toggle
      ref={ref}
      id={id ?? autoId}
      labelText={label}
      labelA={offLabel}
      labelB={onLabel}
      toggled={checked}
      defaultToggled={defaultChecked}
      onToggle={(next: boolean) => onCheckedChange?.(next)}
      className={classnames('shoji-switch', className)}
      {...rest}
    />
  )
})
