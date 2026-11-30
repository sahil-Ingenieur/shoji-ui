import { useRef, useState, type ReactNode } from 'react'
import { FormProvider, useFormContext, type FieldValues, type UseFormReturn } from 'react-hook-form'
import classnames from 'classnames'
import { Button } from '../components'

export interface FormProps<T extends FieldValues> {
  form: UseFormReturn<T>
  onSubmit: (values: T) => void | Promise<void>
  children: ReactNode
  successMessage?: string
  resetOnSuccess?: boolean
  className?: string
  'aria-label'?: string
}

type Status = { kind: 'idle' } | { kind: 'success' } | { kind: 'error'; message: string }

export function Form<T extends FieldValues>({ form, onSubmit, children, successMessage = 'Saved.', resetOnSuccess = false, className, ...rest }: FormProps<T>) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const inFlight = useRef(false)

  const submit = form.handleSubmit(async (values) => {
    if (inFlight.current) return
    inFlight.current = true
    setStatus({ kind: 'idle' })
    try {
      await onSubmit(values)
      setStatus({ kind: 'success' })
      if (resetOnSuccess) form.reset()
    } catch (error) {
      setStatus({ kind: 'error', message: error instanceof Error ? error.message : 'Something went wrong. Please try again.' })
    } finally {
      inFlight.current = false
    }
  })

  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={submit} className={classnames('shoji-form', className)} {...rest}>
        {children}
        <p role="status" aria-live="polite" className="shoji-form-status" data-status={status.kind}>
          {status.kind === 'success' && successMessage}
          {status.kind === 'error' && status.message}
        </p>
      </form>
    </FormProvider>
  )
}

export interface SubmitButtonProps {
  children?: ReactNode
  pendingLabel?: string
  className?: string
}

export function SubmitButton({ children = 'Submit', pendingLabel = 'Working…', className }: SubmitButtonProps) {
  const { formState } = useFormContext()
  return (
    <Button type="submit" className={className} disabled={formState.isSubmitting} aria-busy={formState.isSubmitting}>
      {formState.isSubmitting ? pendingLabel : children}
    </Button>
  )
}
