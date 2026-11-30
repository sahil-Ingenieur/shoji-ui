import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './Checkbox'

const meta = { title: 'Components/Checkbox', component: Checkbox, tags: ['autodocs'], args: { label: 'I agree to the terms' } } satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithError: Story = { args: { error: 'Required' } }
