import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toast } from './Toast'

const meta = { title: 'Components/Toast', component: Toast, tags: ['autodocs'], args: { kind: 'success', title: 'Saved', description: 'Your changes are live.' } } satisfies Meta<typeof Toast>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Error: Story = { args: { kind: 'error', title: 'Could not save', description: 'Check your connection.' } }
