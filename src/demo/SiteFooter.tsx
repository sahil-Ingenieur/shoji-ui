import { Credit } from './Credit'

export function SiteFooter() {
  return (
    <div className="shoji-footer-row">
      <span>
        障子 Shoji · MIT licensed · Built on{' '}
        <a href="https://carbondesignsystem.com" target="_blank" rel="noopener noreferrer">
          IBM Carbon<span className="shoji-sr-only"> (opens in a new tab)</span>
        </a>
      </span>
      <span className="shoji-footer-links">
        <Credit />
      </span>
    </div>
  )
}
