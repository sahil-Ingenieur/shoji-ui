import { Button } from '../../components'

export interface ErrorPageProps {
  code?: string
  title?: string
  description?: string
  onRetry?: () => void
  onHome?: () => void
}

export function ErrorPage({ code = '404', title = 'This page has moved or never existed', description = 'Check the address, or head back to somewhere familiar.', onRetry, onHome }: ErrorPageProps) {
  return (
    <section className="shoji-center" aria-labelledby="shoji-error-title">
            <p className="shoji-center__code">Error {code}</p>
      <h1 id="shoji-error-title">{title}</h1>
      <p>{description}</p>
      <div className="shoji-actions">
        {onHome && <Button onClick={onHome}>Back to home</Button>}
        {onRetry && <Button variant="tertiary" onClick={onRetry}>Try again</Button>}
      </div>
    </section>
  )
}
