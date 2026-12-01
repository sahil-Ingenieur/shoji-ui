import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '../theme'
import { Home } from './Home'

function setup() {
  const onNavigate = vi.fn()
  render(
    <ThemeProvider>
      <Home onNavigate={onNavigate} />
    </ThemeProvider>,
  )
  return { onNavigate }
}

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn()
})

describe('Home', () => {
  it('leads with the headline and an honest line comparison', () => {
    setup()
    expect(screen.getByRole('heading', { level: 1, name: 'Describe the form. Ship the page.' })).toBeInTheDocument()
    expect(screen.getByText(/The hand-wired version is \d+/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /See the \d+ lines/ })).toBeInTheDocument()
  })

  it('validates the live waitlist form', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: 'Join the list' }))
    expect(await screen.findByText('Enter your name')).toBeInTheDocument()
  })

  it('switches the playground to another form', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: 'Sign up' }))
    expect(await screen.findByLabelText('Confirm password')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByText('Use at least 8 characters')).toBeInTheDocument()
  })

  it('opens all seven templates', async () => {
    const { onNavigate } = setup()
    expect(screen.getAllByRole('button', { name: /^Open .* template$/ })).toHaveLength(7)
    await userEvent.click(screen.getByRole('button', { name: 'Open Sign in template' }))
    expect(onNavigate).toHaveBeenCalledWith('signin')
  })

  it('opens the component gallery', async () => {
    const { onNavigate } = setup()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(15)
    await userEvent.click(screen.getByRole('button', { name: 'Open the component gallery' }))
    expect(onNavigate).toHaveBeenCalledWith('components')
  })

  it('lets visitors pick an accent', async () => {
    setup()
    const vermilion = screen.getByRole('button', { name: 'Vermilion' })
    await userEvent.click(vermilion)
    expect(vermilion).toHaveAttribute('aria-pressed', 'true')
  })

  it('lets visitors switch between light and dark', async () => {
    setup()
    const dark = screen.getByRole('button', { name: 'Sumi · dark' })
    expect(screen.getByRole('button', { name: 'Washi · light' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(dark)
    expect(dark).toHaveAttribute('aria-pressed', 'true')
  })

  it('says the package is coming soon instead of showing an install command', () => {
    setup()
    expect(screen.getByText('Coming soon to npm')).toBeInTheDocument()
    expect(screen.queryByText(/npm install/)).not.toBeInTheDocument()
  })
})
