import { Button } from '../components'
import { useTheme } from '../theme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const light = theme === 'washi'
  return (
    <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label={`Switch to ${light ? 'dark' : 'light'} theme`}>
      {light ? 'Dark' : 'Light'}
    </Button>
  )
}
