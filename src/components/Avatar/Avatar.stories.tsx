import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './Avatar'

const meta = { title: 'Components/Avatar', component: Avatar, tags: ['autodocs'], args: { name: 'Aiko Tanaka' } } satisfies Meta<typeof Avatar>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Large: Story = { args: { size: 56 } }
