import type { Meta, StoryObj } from '@storybook/react-vite'
import { ErrorPage } from './ErrorPage'


const meta = {
  title: 'Templates/ErrorPage',
  component: ErrorPage,
  parameters: { layout: 'fullscreen' },
  
} satisfies Meta<typeof ErrorPage>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ServerError: Story = { args: { code: '500', title: 'Something went wrong', description: 'We are looking into it.', onRetry: () => {} } }
