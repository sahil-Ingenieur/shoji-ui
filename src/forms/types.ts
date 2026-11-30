import type { FieldValues } from 'react-hook-form'
import type { z, ZodType } from 'zod'

export type FieldType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'textarea' | 'select' | 'dropdown' | 'checkbox' | 'switch' | 'radio'

export interface FieldOption {
  label: string
  value: string
}

export interface FieldMeta {
  name: string
  label: string
  type?: FieldType
  placeholder?: string
  helpText?: string
  options?: FieldOption[]
  autoComplete?: string
}

export type AnySchema = ZodType<FieldValues, FieldValues>

/** The values a schema produces, narrowed so react-hook-form accepts the generic. */
export type FormValues<S extends AnySchema> = Extract<z.infer<S>, FieldValues>