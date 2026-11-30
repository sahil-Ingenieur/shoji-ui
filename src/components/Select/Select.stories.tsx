import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select'

const meta = { title: 'Components/Select', component: Select, tags: ['autodocs'], args: { label: 'Plan', options: [{ label: 'Studio', value: 'studio' }, { label: 'Team', value: 'team' }], placeholder: 'Choose…' } } satisfies Meta<typeof Select>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithError: Story = { args: { error: 'Choose a plan' } }
