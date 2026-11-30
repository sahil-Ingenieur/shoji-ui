import type { DefaultValues } from 'react-hook-form'
import type { z } from 'zod'
import { Form, SubmitButton } from './Form'
import { FormField } from './FormField'
import { useShojiForm } from './useShojiForm'
import type { AnySchema, FieldMeta } from './types'

export interface SchemaFormProps<S extends AnySchema> {
  schema: S
  fields: FieldMeta[]
  onSubmit: (values: z.infer<S>) => void | Promise<void>
  defaultValues?: DefaultValues<z.infer<S>>
  submitLabel?: string
  successMessage?: string
  resetOnSuccess?: boolean
  className?: string
}

/** Config API: a Zod schema plus field metadata renders a complete, validated form. */
export function SchemaForm<S extends AnySchema>({ schema, fields, onSubmit, defaultValues, submitLabel = 'Submit', successMessage, resetOnSuccess, className }: SchemaFormProps<S>) {
  const form = useShojiForm(schema, defaultValues)
  return (
    <Form form={form} onSubmit={onSubmit} successMessage={successMessage} resetOnSuccess={resetOnSuccess} className={className}>
      {fields.map((field) => (
        <FormField key={field.name} {...field} />
      ))}
      <div className="shoji-actions">
        <SubmitButton>{submitLabel}</SubmitButton>
      </div>
    </Form>
  )
}
