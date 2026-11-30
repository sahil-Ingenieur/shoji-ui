import { z } from 'zod'
import { SchemaForm } from '../../forms'
import type { FieldMeta } from '../../forms'
import { sleep } from '../shared'

export const signInSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(8, 'Use at least 8 characters'),
  remember: z.boolean().optional(),
})
export type SignInValues = z.infer<typeof signInSchema>

const fields: FieldMeta[] = [
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
  { name: 'remember', label: 'Keep me signed in', type: 'checkbox' },
]

export interface SignInProps {
  onSubmit?: (values: SignInValues) => void | Promise<void>
  title?: string
}

export function SignIn({ onSubmit = () => sleep(600), title = 'Welcome back' }: SignInProps) {
  return (
    <section className="shoji-auth" aria-labelledby="shoji-signin-title">
      <div className="shoji-card">
        <h1 id="shoji-signin-title">{title}</h1>
        <SchemaForm
          schema={signInSchema}
          fields={fields}
          onSubmit={onSubmit}
          submitLabel="Sign in"
          successMessage="Signed in."
          defaultValues={{ email: '', password: '', remember: false }}
        />
      </div>
    </section>
  )
}
