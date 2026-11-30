const profileUrl = 'https://github.com/sahil-Ingenieur'

function Hanko() {
  return (
    <svg className="shoji-hanko" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="21" height="21" rx="2" />
      <text x="12" y="17.5" textAnchor="middle">匠</text>
    </svg>
  )
}

export function Credit() {
  return (
    <a className="shoji-credit" href={profileUrl} target="_blank" rel="noopener noreferrer">
      <Hanko />
      <span>Built with care by Ingenieur</span>
      <span className="shoji-sr-only"> (GitHub profile, opens in a new tab)</span>
    </a>
  )
}