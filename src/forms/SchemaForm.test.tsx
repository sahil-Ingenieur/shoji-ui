import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { z } from 'zod'
import { SchemaForm } from './SchemaForm'
import { Form, SubmitButton } from './Form'
import { FormField } from './FormField'
import { useShojiForm } from './useShojiForm'

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  agree: z.boolean().refine((v) => v, 'You must agree to continue'),
})
const fields = [
  { name: 'email', label: 'Email', type: 'email' as const },
  { name: 'agree', label: 'I agree', type: 'checkbox' as const },
]

describe('SchemaForm', () => {
  it('shows validation errors and does not submit invalid data', async () => {
    const onSubmit = vi.fn()
    render(<SchemaForm schema={schema} fields={fields} onSubmit={onSubmit} submitLabel="Send" defaultValues={{ email: '', agree: false }} />)
    await userEvent.type(screen.getByLabelText('Email'), 'nope')
    await userEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits valid data and confirms success', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<SchemaForm schema={schema} fields={fields} onSubmit={onSubmit} submitLabel="Send" successMessage="Thanks" defaultValues={{ email: '', agree: false }} />)
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.com')
    await userEvent.click(screen.getByLabelText('I agree'))
    await userEvent.click(screen.getByRole('button', { name: 'Send' }))
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit.mock.calls[0]?.[0]).toEqual({ email: 'a@b.com', agree: true })
    expect(await screen.findByText('Thanks')).toBeInTheDocument()
  })

  it('surfaces a submit failure message', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('Server said no'))
    render(<SchemaForm schema={schema} fields={fields} onSubmit={onSubmit} submitLabel="Send" defaultValues={{ email: 'a@b.com', agree: true }} />)
    await userEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(await screen.findByText('Server said no')).toBeInTheDocument()
  })

  it('blocks duplicate submits while pending', async () => {
    let release: () => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((resolve) => { release = resolve }))
    render(<SchemaForm schema={schema} fields={fields} onSubmit={onSubmit} submitLabel="Send" defaultValues={{ email: 'a@b.com', agree: true }} />)
    const button = screen.getByRole('button', { name: 'Send' })
    await userEvent.click(button)
    await waitFor(() => expect(screen.getByRole('button')).toBeDisabled())
    await userEvent.click(screen.getByRole('button'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    release()
    await screen.findByRole('button', { name: 'Send' })
  })
})

describe('JSX Form API', () => {
  function Custom({ onSubmit }: { onSubmit: (v: unknown) => void }) {
    const form = useShojiForm(z.object({ name: z.string().min(2, 'Too short') }), { name: '' })
    return (
      <Form form={form} onSubmit={onSubmit}>
        <FormField name="name" label="Name" />
        <SubmitButton>Save</SubmitButton>
      </Form>
    )
  }
  it('shares the same validation behaviour as SchemaForm', async () => {
    const onSubmit = vi.fn()
    render(<Custom onSubmit={onSubmit} />)
    await userEvent.type(screen.getByLabelText('Name'), 'a')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(await screen.findByText('Too short')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
