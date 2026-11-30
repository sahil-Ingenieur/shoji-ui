import { Button } from '../../components'

export interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title = 'Nothing here yet', description = 'When you add your first project it will appear here. Start small; space is part of the design.', actionLabel = 'Create a project', onAction }: EmptyStateProps) {
  return (
    <section className="shoji-center" aria-labelledby="shoji-empty-title">
      <span className="shoji-center__mark" aria-hidden="true">間</span>
      <h1 id="shoji-empty-title">{title}</h1>
      <p>{description}</p>
      {onAction && <Button onClick={onAction}>{actionLabel}</Button>}
    </section>
  )
}
