import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './Textarea'

const meta = { title: 'Components/Textarea', component: Textarea, tags: ['autodocs'], args: { label: 'Notes' } } satisfies Meta<typeof Textarea>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithError: Story = { args: { error: 'Keep it under 160 characters' } }
