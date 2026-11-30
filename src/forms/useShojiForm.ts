import { useForm, type DefaultValues, type Resolver, type UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import type { AnySchema } from './types'

/** One validation engine for both the config API (SchemaForm) and the JSX API (Form + FormField). */
export function useShojiForm<S extends AnySchema>(schema: S, defaultValues?: DefaultValues<z.infer<S>>): UseFormReturn<z.infer<S>> {
  return useForm<z.infer<S>>({
    resolver: zodResolver(schema) as unknown as Resolver<z.infer<S>>,
    defaultValues,
    mode: 'onTouched',
    shouldFocusError: true,
  })
}
