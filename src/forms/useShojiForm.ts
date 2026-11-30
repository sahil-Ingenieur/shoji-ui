import { useForm, type DefaultValues, type Resolver, type UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { AnySchema, FormValues } from './types'

/** One validation engine for both the config API (SchemaForm) and the JSX API (Form + FormField). */
export function useShojiForm<S extends AnySchema>(schema: S, defaultValues?: DefaultValues<FormValues<S>>): UseFormReturn<FormValues<S>> {
  return useForm<FormValues<S>>({
    resolver: zodResolver(schema) as unknown as Resolver<FormValues<S>>,
    defaultValues,
    mode: 'onTouched',
    shouldFocusError: true,
  })
}