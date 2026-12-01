import type { NavItem } from '../shells'

export type PageId = 'home' | 'dashboard' | 'signin' | 'signup' | 'settings' | 'onboarding' | 'empty' | 'error' | 'components'

export const navItems: (NavItem & { id: PageId })[] = [
  { id: 'home', label: 'Overview' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'signin', label: 'Sign in' },
  { id: 'signup', label: 'Sign up' },
  { id: 'settings', label: 'Settings' },
  { id: 'onboarding', label: 'Multi-step form' },
  { id: 'empty', label: 'Empty state' },
  { id: 'error', label: 'Error page' },
  { id: 'components', label: 'Components' },
]
