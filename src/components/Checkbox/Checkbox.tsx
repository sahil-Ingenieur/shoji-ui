import { forwardRef, useId, type ReactNode } from 'react'
import { Checkbox as CarbonCheckbox } from '@carbon/react'
import classnames from 'classnames'

export interface CheckboxProps {
  label: ReactNode
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  name?: string
  id?: string
  className?: string
  helperText?: ReactNode
  error?: string
  onCheckedChange?: (checked: boolean) => void
  onBlur?: () => void
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, id, className, error, onCheckedChange, ...rest },
  ref,
) {
  const autoId = useId()
  return (
    <CarbonCheckbox
      ref={ref}
      id={id ?? autoId}
      labelText={label}
      invalid={Boolean(error)}
      invalidText={error}
      className={classnames('shoji-checkbox', className)}
      onChange={(_event: unknown, state: { checked: boolean }) => onCheckedChange?.(state.checked)}
      {...rest}
    />
  )
})
