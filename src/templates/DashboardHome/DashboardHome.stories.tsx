import type { Meta, StoryObj } from '@storybook/react-vite'
import { DashboardHome } from './DashboardHome'
import { AppShell } from '../../shells'

const meta = {
  title: 'Templates/DashboardHome',
  component: DashboardHome,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <AppShell brand="Shoji" navItems={[{ id: 'home', label: 'Home' }]} activeId="home"><Story /></AppShell>],
} satisfies Meta<typeof DashboardHome>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Quiet: Story = { args: { activity: [], stats: [{ label: 'Active projects', value: '0', note: 'Start one' }] } }
