import { test, expect, type Page } from '@playwright/test'

const hasHorizontalScroll = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)

test('landing page has no sidebar and toggles theme', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('navigation', { name: 'Primary' })).toHaveCount(0)
  await page.getByRole('button', { name: /Switch to dark theme/ }).click()
  await expect(page.locator('[data-shoji-theme="sumi"]')).toBeVisible()
})

test('templates open inside the AppShell and validate', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Open Sign in template' }).click()
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible()
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByText('Email is required')).toBeVisible()
  await page.getByRole('link', { name: 'Overview', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Describe the form. Ship the page.' })).toBeVisible()
})

test('every page renders without horizontal scroll on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/')
  expect(await hasHorizontalScroll(page), 'Overview').toBe(false)
  await page.getByRole('button', { name: 'Open Dashboard template' }).click()
  for (const name of ['Dashboard', 'Sign in', 'Sign up', 'Settings', 'Multi-step form', 'Empty state', 'Error page', 'Components']) {
    await page.getByRole('button', { name: 'Menu' }).click()
    await page.getByRole('link', { name, exact: true }).click()
    expect(await hasHorizontalScroll(page), name).toBe(false)
  }
})
