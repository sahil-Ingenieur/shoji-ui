import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = ['Overview', 'Dashboard', 'Sign in', 'Sign up', 'Settings', 'Multi-step form', 'Empty state', 'Error page', 'Components']

for (const theme of ['washi', 'sumi'] as const) {
  for (const name of pages) {
    test(`${name} has no serious accessibility violations (${theme})`, async ({ page }) => {
      await page.addInitScript((value) => window.localStorage.setItem('shoji-theme', value), theme)
      await page.goto('/')
      if (name !== 'Overview') {
        await page.getByRole('button', { name: 'Open Dashboard template' }).click()
        await page.getByRole('link', { name, exact: true }).click()
      }
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
      const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      expect(blocking, blocking.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`).join('\n')).toEqual([])
    })
  }
}
