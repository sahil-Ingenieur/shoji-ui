import { useEffect, useState } from 'react'
import { Button, Input, Switch, Tag } from '../components'
import { useTheme, type TokenOverrides } from '../theme'

interface Preset {
  id: string
  label: string
  swatch: string
  washi: TokenOverrides
  sumi: TokenOverrides
}

const presets: Preset[] = [
  { id: 'indigo', label: 'Indigo', swatch: '#4a5d7e', washi: {}, sumi: {} },
  {
    id: 'vermilion',
    label: 'Vermilion',
    swatch: '#a8402f',
    washi: { accent: '#a8402f', accentHover: '#8c3325', accentSoft: '#f7ece9', onAccent: '#ffffff' },
    sumi: { accent: '#e08a78', accentHover: '#eaa090', accentSoft: '#33231f', onAccent: '#161616' },
  },
  {
    id: 'moss',
    label: 'Moss',
    swatch: '#4f6b4a',
    washi: { accent: '#4f6b4a', accentHover: '#3f573b', accentSoft: '#eef3ec', onAccent: '#ffffff' },
    sumi: { accent: '#9bb894', accentHover: '#b2cbac', accentSoft: '#212a20', onAccent: '#161616' },
  },
  {
    id: 'plum',
    label: 'Plum',
    swatch: '#6d4a6b',
    washi: { accent: '#6d4a6b', accentHover: '#583a56', accentSoft: '#f3edf3', onAccent: '#ffffff' },
    sumi: { accent: '#b896b5', accentHover: '#ccaeca', accentSoft: '#2a212a', onAccent: '#161616' },
  },
]

export function AccentPicker() {
  const { theme, setTokens } = useTheme()
  const [activeId, setActiveId] = useState('indigo')

  useEffect(() => {
    const preset = presets.find((item) => item.id === activeId) ?? presets[0]
    setTokens(preset ? preset[theme] : {})
  }, [activeId, theme, setTokens])

  return (
    <div className="shoji-card shoji-stack">
      <div role="group" aria-label="Accent colour" className="shoji-presets">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="shoji-preset"
            aria-pressed={preset.id === activeId}
            onClick={() => setActiveId(preset.id)}
          >
            <span className="shoji-preset__dot" style={{ background: preset.swatch }} aria-hidden="true" />
            {preset.label}
          </button>
        ))}
      </div>
      <div className="shoji-actions">
        <Button>Primary</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Tag tone="accent">Accent tag</Tag>
      </div>
      <Input label="Focus me" placeholder="Focus ring follows the accent" />
      <Switch label="Switch follows too" defaultChecked />
    </div>
  )
}