import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider, useTheme } from './ThemeProvider'

function Probe() {
  const { theme, toggleTheme } = useTheme()
  return <button onClick={toggleTheme}>{theme}</button>
}

describe('ThemeProvider', () => {
  it('applies and toggles the theme attribute', async () => {
    const { container } = render(<ThemeProvider><Probe /></ThemeProvider>)
    expect(container.querySelector('[data-shoji-theme="washi"]')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button'))
    expect(container.querySelector('[data-shoji-theme="sumi"]')).toBeInTheDocument()
  })
  it('throws outside the provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Probe />)).toThrow()
    spy.mockRestore()
  })
})
