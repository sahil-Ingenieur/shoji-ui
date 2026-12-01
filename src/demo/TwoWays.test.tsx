import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '../theme'
import { TwoWays } from './TwoWays'

function setup() {
  render(
    <ThemeProvider>
      <TwoWays />
    </ThemeProvider>,
  )
}

describe('TwoWays', () => {
  it('starts on the config API and validates from the schema', async () => {
    setup()
    expect(screen.getByRole('button', { name: 'Schema config' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(screen.getByRole('button', { name: 'Send invite' }))
    expect(await screen.findByText('Enter a first name')).toBeInTheDocument()
    expect(screen.getByText('Choose a role')).toBeInTheDocument()
  })

  it('shows the same validation in the composed JSX form', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: 'Composable JSX' }))
    expect(screen.getByRole('button', { name: 'Composable JSX' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Invites expire after seven days.')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Send invite' }))
    expect(await screen.findByText('Enter a first name')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument()
  })
})
