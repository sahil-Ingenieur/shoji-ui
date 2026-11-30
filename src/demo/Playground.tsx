import { useState } from 'react'
import { SchemaForm } from '../forms'
import { CodeBlock } from './CodeBlock'
import { presets, waitlistPreset } from './presets'
import { lineCount } from './snippets'

const included = [
  'Messages straight from your schema',
  'Focus jumps to the first error',
  'Pending state, no double submits',
  'Accessible error state',
  'Success and failure feedback',
]

const save = () => new Promise<void>((resolve) => setTimeout(resolve, 700))

export function Playground() {
  const [activeId, setActiveId] = useState(waitlistPreset.id)
  const preset = presets.find((item) => item.id === activeId) ?? waitlistPreset

  return (
    <section id="write-less" className="shoji-section" aria-labelledby="write-title">
      <h2 id="write-title">Write less</h2>
      <p className="shoji-section__lede">Pick a form. The code on the left is everything that produced the form on the right.</p>
      <div role="group" aria-label="Choose a form" className="shoji-presets">
        {presets.map((item) => (
          <button key={item.id} type="button" className="shoji-preset" aria-pressed={item.id === activeId} onClick={() => setActiveId(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="shoji-split">
        <CodeBlock label={`SchemaForm · ${lineCount(preset.code)} lines`} code={preset.code} />
        <div className="shoji-card">
          <SchemaForm
            key={preset.id}
            schema={preset.schema}
            fields={preset.fields}
            defaultValues={preset.defaultValues}
            submitLabel={preset.submitLabel}
            successMessage={preset.successMessage}
            resetOnSuccess
            onSubmit={save}
          />
        </div>
      </div>
      <ul className="shoji-included" aria-label="Included with every form">
        {included.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}