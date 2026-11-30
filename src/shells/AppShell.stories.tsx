import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { AppShell } from './AppShell'

const navItems = [{ id: 'home', label: 'Home' }, { id: 'projects', label: 'Projects' }, { id: 'team', label: 'Team' }]

function Demo() {
  const [active, setActive] = useState('home')
  return (
    <AppShell brand="Shoji" navItems={navItems} activeId={active} onNavigate={setActive} footer="Footer content">
      <h1>{navItems.find((item) => item.id === active)?.label}</h1>
      <p>Compose your own pages inside the shell.</p>
    </AppShell>
  )
}

const meta = { title: 'Shells/AppShell', component: AppShell, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof AppShell>
export default meta
type Story = StoryObj<typeof meta>

export const Interactive: Story = { args: { brand: 'Shoji', children: null }, render: () => <Demo /> }
export const WithoutNav: Story = { args: { brand: 'Shoji', footer: 'Footer content', children: <p>A shell with no side navigation.</p> } }
