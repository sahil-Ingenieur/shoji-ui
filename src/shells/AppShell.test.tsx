import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppShell } from './AppShell'

const navItems = [{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta' }]

describe('AppShell', () => {
  it('renders header, nav, main and footer landmarks', () => {
    render(<AppShell brand="Shoji" navItems={navItems} activeId="a" footer="Footer text">Body</AppShell>)
    expect(screen.getByRole('banner')).toHaveTextContent('Shoji')
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveTextContent('Body')
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Footer text')
    expect(screen.getByRole('link', { name: 'Alpha' })).toHaveAttribute('aria-current', 'page')
  })
  it('calls onNavigate and toggles the mobile menu', async () => {
    const onNavigate = vi.fn()
    render(<AppShell brand="Shoji" navItems={navItems} onNavigate={onNavigate}>Body</AppShell>)
    const menu = screen.getByRole('button', { name: 'Menu' })
    await userEvent.click(menu)
    expect(menu).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(screen.getByRole('link', { name: 'Beta' }))
    expect(onNavigate).toHaveBeenCalledWith('b')
    expect(menu).toHaveAttribute('aria-expanded', 'false')
  })
  it('omits nav and footer when not provided', () => {
    render(<AppShell brand="Shoji">Body</AppShell>)
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
  })
})
