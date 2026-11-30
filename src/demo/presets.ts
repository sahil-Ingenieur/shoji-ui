import { z } from 'zod'
import type { AnySchema, FieldMeta } from '../forms'

export interface DemoPreset {
  id: string
  label: string
  code: string
  schema: AnySchema
  fields: FieldMeta[]
  defaultValues: Record<string, unknown>
  submitLabel: string
  successMessage: string
}

const roleOptions = [
  { label: 'Designer', value: 'designer' },
  { label: 'Engineer', value: 'engineer' },
  { label: 'Product', value: 'product' },
]

const ratingOptions = [
  { label: 'Great', value: 'great' },
  { label: 'Fine', value: 'fine' },
  { label: 'Needs work', value: 'poor' },
]

export const waitlistPreset: DemoPreset = {
  id: 'waitlist',
  label: 'Waitlist',
  code: `const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email address'),
  role: z.string().min(1, 'Choose a role'),
})

const fields = [
  { name: 'name', label: 'Name' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'role', label: 'Role', type: 'select', options },
]

<SchemaForm schema={schema} fields={fields} onSubmit={save} />`,
  schema: z.object({
    name: z.string().trim().min(2, 'Enter your name'),
    email: z.string().email('Enter a valid email address'),
    role: z.string().min(1, 'Choose a role'),
  }),
  fields: [
    { name: 'name', label: 'Name' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'role', label: 'Role', type: 'select', options: roleOptions, placeholder: 'Choose…' },
  ],
  defaultValues: { name: '', email: '', role: '' },
  submitLabel: 'Join the list',
  successMessage: 'You are on the list.',
}

const signupPreset: DemoPreset = {
  id: 'signup',
  label: 'Sign up',
  code: `const schema = z
  .object({
    email: z.string().email('Enter a valid email address'),
    password: z.string().min(8, 'Use at least 8 characters'),
    confirm: z.string(),
    terms: z.boolean().refine((v) => v, 'Accept the terms to continue'),
  })
  .refine((v) => v.password === v.confirm, {
    path: ['confirm'],
    message: 'Passwords do not match',
  })

const fields = [
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'password', label: 'Password', type: 'password' },
  { name: 'confirm', label: 'Confirm password', type: 'password' },
  { name: 'terms', label: 'I accept the terms', type: 'checkbox' },
]

<SchemaForm schema={schema} fields={fields} onSubmit={save} />`,
  schema: z
    .object({
      email: z.string().email('Enter a valid email address'),
      password: z.string().min(8, 'Use at least 8 characters'),
      confirm: z.string(),
      terms: z.boolean().refine((v) => v, 'Accept the terms to continue'),
    })
    .refine((v) => v.password === v.confirm, {
      path: ['confirm'],
      message: 'Passwords do not match',
    }),
  fields: [
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'password', label: 'Password', type: 'password' },
    { name: 'confirm', label: 'Confirm password', type: 'password' },
    { name: 'terms', label: 'I accept the terms', type: 'checkbox' },
  ],
  defaultValues: { email: '', password: '', confirm: '', terms: false },
  submitLabel: 'Create account',
  successMessage: 'Account created.',
}

const feedbackPreset: DemoPreset = {
  id: 'feedback',
  label: 'Feedback',
  code: `const schema = z.object({
  rating: z.string().min(1, 'Pick a rating'),
  message: z.string().min(10, 'Tell us a little more'),
  followUp: z.boolean(),
})

const fields = [
  { name: 'rating', label: 'How was it?', type: 'radio', options: ratings },
  { name: 'message', label: 'Your feedback', type: 'textarea' },
  { name: 'followUp', label: 'You may contact me', type: 'switch' },
]

<SchemaForm schema={schema} fields={fields} onSubmit={save} />`,
  schema: z.object({
    rating: z.string().min(1, 'Pick a rating'),
    message: z.string().min(10, 'Tell us a little more'),
    followUp: z.boolean(),
  }),
  fields: [
    { name: 'rating', label: 'How was it?', type: 'radio', options: ratingOptions },
    { name: 'message', label: 'Your feedback', type: 'textarea' },
    { name: 'followUp', label: 'You may contact me', type: 'switch' },
  ],
  defaultValues: { rating: '', message: '', followUp: false },
  submitLabel: 'Send feedback',
  successMessage: 'Thank you.',
}

export const presets: DemoPreset[] = [waitlistPreset, signupPreset, feedbackPreset]