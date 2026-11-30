function safeUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined
  } catch {
    return undefined
  }
}

const configuredStorybook = safeUrl(import.meta.env.VITE_STORYBOOK_URL)

/**
 * Dev: local Storybook. Production: the Storybook bundled into the same site (`npm run build:site`).
 * VITE_STORYBOOK_URL overrides both.
 */
export const storybookUrl =
  configuredStorybook ?? (import.meta.env.DEV ? 'http://localhost:6006' : `${import.meta.env.BASE_URL}storybook/`)

export const githubUrl = safeUrl(import.meta.env.VITE_GITHUB_URL)