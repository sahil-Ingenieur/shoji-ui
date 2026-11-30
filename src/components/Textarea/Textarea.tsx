import { forwardRef, useId, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { TextArea } from '@carbon/react'
import classnames from 'classnames'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: ReactNode
  helperText?: ReactNode
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ label, helperText, error, id, className, rows = 4, ...rest }, ref) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const describedBy = error ? [rest['aria-describedby'], `${fieldId}-error-msg`].filter(Boolean).join(' ') : rest['aria-describedby']
  return (
    <TextArea
      ref={ref}
      id={fieldId}
      labelText={label}
      helperText={helperText}
      invalid={Boolean(error)}
      invalidText={error}
      rows={rows}
      className={classnames('shoji-textarea', className)}
      {...rest}
      aria-describedby={describedBy}
    />
  )
})