import { test, expect } from '@playwright/test'

test('sign-in validates and toggles theme', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Sign in' }).click()
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByText('Email is required')).toBeVisible()
  await page.getByRole('button', { name: /Switch to dark theme/ }).click()
  await expect(page.locator('[data-shoji-theme="sumi"]')).toBeVisible()
})

test('every template route renders without horizontal scroll on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/')
  for (const name of ['Dashboard', 'Sign in', 'Sign up', 'Settings', 'Multi-step form', 'Empty state', 'Error page', 'Components']) {
    await page.getByRole('button', { name: 'Menu' }).click()
    await page.getByRole('link', { name, exact: true }).click()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    expect(overflow, name).toBe(false)
  }
})
