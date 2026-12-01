import { useTheme } from '../theme'
import type { ThemeName } from '../tokens'

const options: { id: ThemeName; label: string }[] = [
  { id: 'washi', label: 'Washi · light' },
  { id: 'sumi', label: 'Sumi · dark' },
]

export function ThemeChoice() {
  const { theme, setTheme } = useTheme()
  return (
    <div role="group" aria-label="Theme" className="shoji-presets">
      {options.map((option) => (
        <button key={option.id} type="button" className="shoji-preset" aria-pressed={option.id === theme} onClick={() => setTheme(option.id)}>
          {option.label}
        </button>
      ))}
    </div>
  )
}
