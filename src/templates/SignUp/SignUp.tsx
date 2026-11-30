import { z } from 'zod'
import { SchemaForm } from '../../forms'
import type { FieldMeta } from '../../forms'
import { sleep } from '../shared'

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, 'Tell us your name'),
    email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
    password: z.string().min(8, 'Use at least 8 characters'),
    confirm: z.string().min(1, 'Confirm your password'),
    terms: z.boolean().refine((value) => value, 'Accept the terms to continue'),
  })
  .refine((data) => data.password === data.confirm, { path: ['confirm'], message: 'Passwords do not match' })
export type SignUpValues = z.infer<typeof signUpSchema>

const fields: FieldMeta[] = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password', helpText: 'At least 8 characters.' },
  { name: 'confirm', label: 'Confirm password', type: 'password', autoComplete: 'new-password' },
  { name: 'terms', label: 'I accept the terms of use', type: 'checkbox' },
]

export interface SignUpProps {
  onSubmit?: (values: SignUpValues) => void | Promise<void>
  title?: string
}

export function SignUp({ onSubmit = () => sleep(700), title = 'Create your account' }: SignUpProps) {
  return (
    <section className="shoji-auth" aria-labelledby="shoji-signup-title">
      <div className="shoji-card">
        <h1 id="shoji-signup-title">{title}</h1>
        <SchemaForm
          schema={signUpSchema}
          fields={fields}
          onSubmit={onSubmit}
          submitLabel="Create account"
          successMessage="Account created."
          defaultValues={{ name: '', email: '', password: '', confirm: '', terms: false }}
        />
      </div>
    </section>
  )
}
