import { render, screen } from '@testing-library/react'
import { Credit } from './Credit'

describe('Credit', () => {
  it('links to the author profile safely', () => {
    render(<Credit />)
    const link = screen.getByRole('link', { name: /Built with care by Ingenieur/ })
    expect(link).toHaveAttribute('href', 'https://github.com/sahil-Ingenieur')
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })
})