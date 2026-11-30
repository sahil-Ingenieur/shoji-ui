import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio } from './Radio'

const meta = { title: 'Components/Radio', component: Radio, tags: ['autodocs'], args: { legend: 'Plan', name: 'plan', options: [{ label: 'Studio', value: 'studio' }, { label: 'Team', value: 'team' }] } } satisfies Meta<typeof Radio>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Horizontal: Story = { args: { orientation: 'horizontal' } }
