import { useState } from 'react'
import { z } from 'zod'
import { Form, FormField, SchemaForm, SubmitButton, useShojiForm, type FieldMeta, type FieldOption } from '../forms'
import { CodeBlock } from './CodeBlock'
import { composeCode, configCode, lineCount } from './snippets'

type ApiId = 'config' | 'compose'

const schema = z.object({
  first: z.string().trim().min(1, 'Enter a first name'),
  last: z.string().trim().min(1, 'Enter a last name'),
  email: z.string().email('Enter a valid email address'),
  role: z.string().min(1, 'Choose a role'),
})

const empty = { first: '', last: '', email: '', role: '' }

const roleOptions: FieldOption[] = [
  { label: 'Designer', value: 'designer' },
  { label: 'Engineer', value: 'engineer' },
  { label: 'Product', value: 'product' },
]

const fields: FieldMeta[] = [
  { name: 'first', label: 'First name', autoComplete: 'given-name' },
  { name: 'last', label: 'Last name', autoComplete: 'family-name' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'role', label: 'Role', type: 'select', options: roleOptions, placeholder: 'Choose…' },
]

const invite = () => new Promise<void>((resolve) => setTimeout(resolve, 700))

const configApi = { id: 'config' as const, label: 'Schema config', code: configCode }
const composeApi = { id: 'compose' as const, label: 'Composable JSX', code: composeCode }
const apis = [configApi, composeApi]

const shared = [
  'One schema, one set of messages',
  'The same focus, pending and success behaviour',
  'Layout is yours in JSX',
]

function ConfigInvite() {
  return <SchemaForm schema={schema} fields={fields} defaultValues={empty} submitLabel="Send invite" successMessage="Invite sent." resetOnSuccess onSubmit={invite} />
}

function ComposedInvite() {
  const form = useShojiForm(schema, empty)
  return (
    <Form form={form} onSubmit={invite} successMessage="Invite sent." resetOnSuccess>
      <div className="shoji-two-up">
        <FormField name="first" label="First name" autoComplete="given-name" />
        <FormField name="last" label="Last name" autoComplete="family-name" />
      </div>
      <FormField name="email" label="Email" type="email" />
      <FormField name="role" label="Role" type="select" options={roleOptions} placeholder="Choose…" />
      <p className="shoji-note">Invites expire after seven days.</p>
      <div className="shoji-actions">
        <SubmitButton pendingLabel="Sending…">Send invite</SubmitButton>
      </div>
    </Form>
  )
}

export function TwoWays() {
  const [apiId, setApiId] = useState<ApiId>('config')
  const api = apiId === 'config' ? configApi : composeApi

  return (
    <section id="compose" className="shoji-section" aria-labelledby="compose-title">
      <h2 id="compose-title">Two ways to write it</h2>
      <p className="shoji-section__lede">
        Both APIs share one validation engine. Use the config form when the layout is standard, and compose the same fields in JSX when it is not.
      </p>
      <div role="group" aria-label="Choose an API" className="shoji-presets">
        {apis.map((item) => (
          <button key={item.id} type="button" className="shoji-preset" aria-pressed={item.id === apiId} onClick={() => setApiId(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="shoji-split">
        <CodeBlock label={`${api.label} · ${lineCount(api.code)} lines`} code={api.code} />
        <div className="shoji-card">{apiId === 'config' ? <ConfigInvite /> : <ComposedInvite />}</div>
      </div>
      <ul className="shoji-included" aria-label="Shared by both APIs">
        {shared.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
