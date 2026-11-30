import type { Meta, StoryObj } from '@storybook/react-vite'
import { Modal } from './Modal'

const meta = { title: 'Components/Modal', component: Modal, tags: ['autodocs'], args: { open: true, title: 'Archive project?', children: 'You can restore it within 30 days.', primaryLabel: 'Archive', onClose: () => {}, onSubmit: () => {} } } satisfies Meta<typeof Modal>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Danger: Story = { args: { danger: true, title: 'Delete project?', primaryLabel: 'Delete' } }
export const InfoOnly: Story = { args: { onSubmit: undefined, title: 'Heads up' } }
