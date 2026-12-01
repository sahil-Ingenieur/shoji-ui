import { githubUrl, storybookUrl } from './links'
import { scrollToId } from './scroll'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  return (
    <header className="shoji-site__header">
      <div className="shoji-site__bar">
        <div className="shoji-site__brand">
          障子<span className="shoji-site__brand-latin"> Shoji</span>
        </div>
        <nav className="shoji-site__nav" aria-label="Site">
          <button type="button" className="shoji-site__anchor" onClick={() => scrollToId('templates')}>
            Templates
          </button>
          {storybookUrl && (
            <a className="shoji-header-link" href={storybookUrl} target="_blank" rel="noopener noreferrer">Storybook</a>
          )}
          {githubUrl && (
            <a className="shoji-header-link" href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
