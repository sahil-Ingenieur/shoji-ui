import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState } from './EmptyState'


const meta = {
  title: 'Templates/EmptyState',
  component: EmptyState,
  parameters: { layout: 'fullscreen' },
  
} satisfies Meta<typeof EmptyState>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithAction: Story = { args: { onAction: () => {} } }
