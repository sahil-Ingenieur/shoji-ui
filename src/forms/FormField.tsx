import { Controller, useFormContext, type FieldValues } from 'react-hook-form'
import { Checkbox, Dropdown, Input, Radio, Select, Switch, Textarea } from '../components'
import type { FieldMeta } from './types'

export function FormField({ name, label, type = 'text', placeholder, helpText, options = [], autoComplete }: FieldMeta) {
  const { control, formState } = useFormContext<FieldValues>()
  const error = formState.errors[name]?.message as string | undefined

  return (
    <div className="shoji-field">
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          switch (type) {
            case 'textarea':
              return <Textarea {...field} value={field.value ?? ''} label={label} placeholder={placeholder} helperText={helpText} error={error} />
            case 'select':
              return <Select {...field} value={field.value ?? ''} label={label} options={options} placeholder={placeholder ?? 'Select…'} helperText={helpText} error={error} />
            case 'dropdown':
              return <Dropdown label={label} items={options} value={field.value ?? null} onValueChange={field.onChange} placeholder={placeholder} error={error} />
            case 'checkbox':
              return <Checkbox ref={field.ref} label={label} checked={Boolean(field.value)} onCheckedChange={field.onChange} onBlur={field.onBlur} error={error} />
            case 'switch':
              return (
                <>
                  <Switch ref={field.ref as never} label={label} checked={Boolean(field.value)} onCheckedChange={field.onChange} onBlur={field.onBlur} />
                  {error && <span role="alert" className="shoji-field-error">{error}</span>}
                </>
              )
            case 'radio':
              return <Radio legend={label} name={name} options={options} value={field.value ?? ''} onValueChange={field.onChange} error={error} />
            default:
              return (
                <Input
                  {...field}
                  value={field.value ?? ''}
                  type={type}
                  label={label}
                  placeholder={placeholder}
                  helperText={helpText}
                  error={error}
                  autoComplete={autoComplete}
                  inputMode={type === 'number' ? 'decimal' : undefined}
                />
              )
          }
        }}
      />
    </div>
  )
}
