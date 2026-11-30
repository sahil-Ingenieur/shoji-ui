import { createContext, useCallback, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import classnames from 'classnames'
import { themeNames, themes, type ThemeName } from '../tokens'

export type TokenName = keyof (typeof themes)['washi']
export type TokenOverrides = Partial<Record<TokenName, string>>

interface ThemeContextValue {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  toggleTheme: () => void
  /** Replace the runtime token overrides for this provider. Pass {} to reset. */
  setTokens: (tokens: TokenOverrides) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const STORAGE_KEY = 'shoji-theme'

function readStored(): ThemeName | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return themeNames.find((name) => name === value) ?? null
  } catch {
    return null
  }
}

export interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: ThemeName
  /** Controlled theme. When set, internal state and persistence are bypassed. */
  theme?: ThemeName
  /** Token overrides applied on this provider's element. Nest providers to scope a theme zone. */
  tokens?: TokenOverrides
  persist?: boolean
  className?: string
}

export function ThemeProvider({ children, defaultTheme = 'washi', theme: controlled, tokens, persist = false, className }: ThemeProviderProps) {
  const [state, setState] = useState<ThemeName>(() => (persist ? readStored() : null) ?? defaultTheme)
  const [overrides, setOverrides] = useState<TokenOverrides>({})
  const theme = controlled ?? state

  useEffect(() => {
    if (!persist || controlled) return
    try {
      window.localStorage.setItem(STORAGE_KEY, state)
    } catch {
      /* storage unavailable: theme still works for this session */
    }
  }, [persist, controlled, state])

  const toggleTheme = useCallback(() => setState((prev) => (prev === 'washi' ? 'sumi' : 'washi')), [])
  const setTokens = useCallback((next: TokenOverrides) => setOverrides(next), [])
  const value = useMemo(() => ({ theme, setTheme: setState, toggleTheme, setTokens }), [theme, toggleTheme, setTokens])

  const style = useMemo(() => {
    const merged: TokenOverrides = { ...overrides, ...tokens }
    return Object.fromEntries(Object.entries(merged).map(([key, val]) => [`--shoji-${key}`, val])) as CSSProperties
  }, [overrides, tokens])

  return (
    <ThemeContext.Provider value={value}>
      <div data-shoji-theme={theme} style={style} className={classnames('shoji-root', className)}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}