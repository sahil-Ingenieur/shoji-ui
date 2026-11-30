import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from './Tabs'

const meta = { title: 'Components/Tabs', component: Tabs, tags: ['autodocs'], args: { ariaLabel: 'Example tabs', tabs: [{ id: 'a', label: 'Overview', content: 'Overview content' }, { id: 'b', label: 'Activity', content: 'Activity content' }] } } satisfies Meta<typeof Tabs>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
