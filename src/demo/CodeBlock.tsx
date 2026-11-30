import { useCallback, useEffect, useRef, useState } from 'react'

type CopyState = 'idle' | 'copied' | 'failed'

export function useCopy(text: string) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2000)
  }, [text])

  return { state, copy }
}

const buttonLabel = (state: CopyState) => (state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy')
const announcement = (state: CopyState) => (state === 'copied' ? 'Copied to clipboard' : state === 'failed' ? 'Copy failed' : '')

export interface CodeBlockProps {
  code: string
  label: string
}

export function CodeBlock({ code, label }: CodeBlockProps) {
  const { state, copy } = useCopy(code)
  return (
    <figure className="shoji-code" aria-label={label}>
      <figcaption className="shoji-code__bar">
        <span>{label}</span>
        <button type="button" className="shoji-code__copy" onClick={copy}>
          {buttonLabel(state)}
        </button>
      </figcaption>
      <pre tabIndex={0}>
        <code>{code}</code>
      </pre>
      <span className="shoji-sr-only" role="status" aria-live="polite">
        {announcement(state)}
      </span>
    </figure>
  )
}