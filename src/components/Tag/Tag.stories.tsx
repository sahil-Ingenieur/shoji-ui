import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from './Tag'

const meta = { title: 'Components/Tag', component: Tag, tags: ['autodocs'], args: { children: 'Shipped', tone: 'success' } } satisfies Meta<typeof Tag>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Danger: Story = { args: { tone: 'danger', children: 'Blocked' } }
export const Outline: Story = { args: { tone: 'outline', children: 'Draft' } }
