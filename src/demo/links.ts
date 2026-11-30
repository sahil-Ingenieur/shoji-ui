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

/** In dev, fall back to the local Storybook. In production, only show a link if one is configured. */
export const storybookUrl = configuredStorybook ?? (import.meta.env.DEV ? 'http://localhost:6006' : undefined)
export const githubUrl = safeUrl(import.meta.env.VITE_GITHUB_URL)