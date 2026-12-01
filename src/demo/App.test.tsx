import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '../theme'
import { App } from './App'

function setup() {
  render(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
  )
}

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn()
  window.scrollTo = vi.fn()
})

describe('App', () => {
  it('shows the landing page without a sidebar', () => {
    setup()
    expect(screen.getByRole('heading', { level: 1, name: 'Describe the form. Ship the page.' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument()
  })

  it('opens a template inside the AppShell and returns to the overview', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: 'Open Sign in template' }))
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(document.title).toBe('Sign in · Shoji UI')
    await userEvent.click(screen.getByRole('link', { name: 'Overview' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Describe the form. Ship the page.' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument()
  })

  it('offers a light and dark toggle on the landing page', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
  })

  it('credits Carbon in the footer', () => {
    setup()
    expect(screen.getByRole('link', { name: /IBM Carbon/ })).toHaveAttribute('href', 'https://carbondesignsystem.com')
  })
})
