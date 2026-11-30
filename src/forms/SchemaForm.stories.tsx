import type { Meta, StoryObj } from '@storybook/react-vite'
import { z } from 'zod'
import { Form, SubmitButton } from './Form'
import { FormField } from './FormField'
import { SchemaForm } from './SchemaForm'
import { useShojiForm } from './useShojiForm'
import type { FieldMeta } from './types'

const schema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email address'),
  topic: z.string().min(1, 'Choose a topic'),
  message: z.string().min(10, 'Tell us a little more'),
  subscribe: z.boolean(),
})
const fields: FieldMeta[] = [
  { name: 'name', label: 'Name' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'topic', label: 'Topic', type: 'select', placeholder: 'Choose…', options: [{ label: 'Support', value: 'support' }, { label: 'Sales', value: 'sales' }] },
  { name: 'message', label: 'Message', type: 'textarea' },
  { name: 'subscribe', label: 'Send me updates', type: 'switch' },
]
const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 600))

const meta = { title: 'Forms/SchemaForm', component: SchemaForm, tags: ['autodocs'] } satisfies Meta<typeof SchemaForm>
export default meta
type Story = StoryObj<typeof meta>

export const ConfigAPI: Story = {
  args: { schema, fields, onSubmit: wait, submitLabel: 'Send', successMessage: 'Thanks, we will reply soon.', defaultValues: { name: '', email: '', topic: '', message: '', subscribe: false } },
}

export const SubmitFailure: Story = {
  args: { ...ConfigAPI.args, schema, fields, onSubmit: async () => { await wait(); throw new Error('The server is resting. Try again shortly.') } },
}

function JsxExample() {
  const form = useShojiForm(z.object({ name: z.string().min(2, 'Name is required'), email: z.string().email('Enter a valid email address') }), { name: '', email: '' })
  return (
    <Form form={form} onSubmit={wait} successMessage="Saved.">
      <FormField name="name" label="Name" />
      <FormField name="email" label="Email" type="email" />
      <SubmitButton>Save</SubmitButton>
    </Form>
  )
}

export const JsxAPI: Story = {
  args: { schema, fields, onSubmit: wait },
  render: () => <JsxExample />,
}
