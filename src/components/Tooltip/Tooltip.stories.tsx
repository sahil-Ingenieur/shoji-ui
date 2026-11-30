import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip } from './Tooltip'
import { Button } from '../Button/Button'

const meta = { title: 'Components/Tooltip', component: Tooltip, tags: ['autodocs'], args: { label: 'Opens settings', children: <Button variant="tertiary">Hover or focus me</Button> } } satisfies Meta<typeof Tooltip>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
