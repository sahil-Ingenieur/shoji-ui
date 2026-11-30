import { forwardRef, useId, type ReactNode, type SelectHTMLAttributes } from 'react'
import { Select as CarbonSelect, SelectItem } from '@carbon/react'
import classnames from 'classnames'

export interface SelectOption {
  label: string
  value: string
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label: ReactNode
  options: SelectOption[]
  placeholder?: string
  helperText?: ReactNode
  error?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ label, options, placeholder, helperText, error, id, className, ...rest }, ref) {
  const autoId = useId()
  return (
    <CarbonSelect
      ref={ref}
      id={id ?? autoId}
      labelText={label}
      helperText={helperText}
      invalid={Boolean(error)}
      invalidText={error}
      className={classnames('shoji-select', className)}
      {...rest}
    >
      {placeholder !== undefined && <SelectItem value="" text={placeholder} />}
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value} text={option.label} />
      ))}
    </CarbonSelect>
  )
})
