import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { TextInput } from '@carbon/react'
import classnames from 'classnames'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: ReactNode
  helperText?: ReactNode
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, helperText, error, id, className, ...rest }, ref) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const describedBy = error ? [rest['aria-describedby'], `${fieldId}-error-msg`].filter(Boolean).join(' ') : rest['aria-describedby']
  return (
    <TextInput
      ref={ref}
      id={fieldId}
      labelText={label}
      helperText={helperText}
      invalid={Boolean(error)}
      invalidText={error}
      className={classnames('shoji-input', className)}
      {...rest}
      aria-describedby={describedBy}
    />
  )
})