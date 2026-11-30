import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input'

const meta = { title: 'Components/Input', component: Input, tags: ['autodocs'], args: { label: 'Email', placeholder: 'you@example.com' } } satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithError: Story = { args: { error: 'Enter a valid email address' } }
export const WithHelper: Story = { args: { helperText: 'We never share it.' } }
