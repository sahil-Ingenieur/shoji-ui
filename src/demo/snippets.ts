export const lineCount = (code: string) => code.split('\n').length



export const withoutShojiCode = `import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Select, SelectItem, TextInput } from '@carbon/react'
import { z } from 'zod'

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email address'),
  role: z.string().min(1, 'Choose a role'),
})

function ContactForm({ onSave }) {
  const [status, setStatus] = useState('idle')
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', role: '' },
    mode: 'onTouched',
  })

  const submit = handleSubmit(async (values) => {
    try {
      await onSave(values)
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  })

  return (
    <form noValidate onSubmit={submit}>
      <Controller name="name" control={control} render={({ field }) => (
        <TextInput {...field} id="name" labelText="Name"
          invalid={!!errors.name} invalidText={errors.name?.message} />
      )} />
      <Controller name="email" control={control} render={({ field }) => (
        <TextInput {...field} id="email" type="email" labelText="Email"
          invalid={!!errors.email} invalidText={errors.email?.message} />
      )} />
      <Controller name="role" control={control} render={({ field }) => (
        <Select {...field} id="role" labelText="Role"
          invalid={!!errors.role} invalidText={errors.role?.message}>
          <SelectItem value="" text="Choose…" />
          <SelectItem value="designer" text="Designer" />
          <SelectItem value="engineer" text="Engineer" />
          <SelectItem value="product" text="Product" />
        </Select>
      )} />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Working…' : 'Join the list'}
      </Button>
      <p role="status">
        {status === 'ok' && 'You are on the list.'}
        {status === 'error' && 'Something went wrong.'}
      </p>
    </form>
  )
}`





export const themeSnippet = `<ThemeProvider tokens={{ accent: '#7a3b2e' }}>
  <Button className="my-cta" ref={ref}>Continue</Button>
</ThemeProvider>`

export const installCommand = 'npm install @ingenieur/shoji-ui @carbon/react @carbon/styles'

export const usageSnippet = `import '@carbon/styles/css/styles.css'
import '@ingenieur/shoji-ui/styles.css'
import { ThemeProvider, AppShell, SignIn } from '@ingenieur/shoji-ui'

<ThemeProvider>
  <AppShell brand="My app">
    <SignIn onSubmit={signIn} />
  </AppShell>
</ThemeProvider>`