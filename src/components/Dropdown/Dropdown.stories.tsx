import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dropdown } from './Dropdown'

const meta = { title: 'Components/Dropdown', component: Dropdown, tags: ['autodocs'], args: { label: 'Plan', items: [{ label: 'Studio', value: 'studio' }, { label: 'Team', value: 'team' }] } } satisfies Meta<typeof Dropdown>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithError: Story = { args: { error: 'Choose a plan' } }
