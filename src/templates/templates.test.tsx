import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DashboardHome, EmptyState, ErrorPage, MultiStepForm, Settings, SignIn, SignUp } from './index'

describe('SignIn', () => {
  it('validates, then submits', async () => {
    const onSubmit = vi.fn()
    render(<SignIn onSubmit={onSubmit} />)
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByText('Email is required')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.com')
    await userEvent.type(screen.getByLabelText('Password'), 'longenough')
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(await screen.findByText('Signed in.')).toBeInTheDocument()
  })
})

describe('SignUp', () => {
  it('flags mismatched passwords', async () => {
    render(<SignUp onSubmit={vi.fn()} />)
    await userEvent.type(screen.getByLabelText('Full name'), 'Aiko')
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.com')
    await userEvent.type(screen.getByLabelText('Password'), 'longenough')
    await userEvent.type(screen.getByLabelText('Confirm password'), 'different1')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByText('Passwords do not match')).toBeInTheDocument()
  })
})

describe('MultiStepForm', () => {
  it('blocks step one until valid, then advances to review', async () => {
    render(<MultiStepForm onSubmit={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(await screen.findByText('Company name is required')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Company'), 'Acme')
    await userEvent.type(screen.getByLabelText('Work email'), 'a@acme.com')
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(await screen.findByLabelText('Seats')).toBeInTheDocument()
  })
})

describe('static templates', () => {
  it('render their headings', () => {
    render(<><DashboardHome /><EmptyState onAction={() => {}} /><ErrorPage onHome={() => {}} /></>)
    expect(screen.getByRole('heading', { name: /Good morning/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Nothing here yet' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /moved or never existed/ })).toBeInTheDocument()
  })
  it('Settings renders its tabs', () => {
    render(<Settings />)
    expect(screen.getByRole('tab', { name: 'Profile' })).toBeInTheDocument()
  })
})
