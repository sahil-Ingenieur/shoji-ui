import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '../components'
import { AppShell } from '../shells'
import { useTheme } from '../theme'
import { DashboardHome, EmptyState, ErrorPage, MultiStepForm, Settings, SignIn, SignUp } from '../templates'
import { Credit } from './Credit'
import { Gallery } from './Gallery'
import { Home } from './Home'
import { githubUrl, storybookUrl } from './links'
import { navItems, type PageId } from './pages'

export function App() {
  const [page, setPage] = useState<PageId>('home')
  const previousPage = useRef<PageId>(page)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const label = navItems.find((item) => item.id === page)?.label ?? 'Home'
    document.title = page === 'home' ? 'Shoji UI · Describe the form. Ship the page.' : `${label} · Shoji UI`
    if (previousPage.current === page) return
    previousPage.current = page
    document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
  }, [page])

  const go = (id: PageId) => {
    setPage(id)
    window.scrollTo({ top: 0 })
  }

  const pages: Record<PageId, ReactNode> = {
    home: <Home onNavigate={go} />,
    dashboard: <DashboardHome />,
    signin: <SignIn />,
    signup: <SignUp />,
    settings: <Settings />,
    onboarding: <MultiStepForm />,
    empty: <EmptyState onAction={() => go('onboarding')} />,
    error: <ErrorPage onHome={() => go('home')} onRetry={() => go('error')} />,
    components: <Gallery />,
  }

  return (
    <AppShell
      brand={
        <button type="button" className="shoji-brand-link" onClick={() => go('home')}>
          障子 Shoji
        </button>
      }
      navItems={navItems}
      activeId={page}
      onNavigate={(id) => go(id as PageId)}
      headerActions={
        <div className="shoji-header-actions">
          {storybookUrl && (
            <a className="shoji-header-link" href={storybookUrl} target="_blank" rel="noopener noreferrer">Storybook</a>
          )}
          {githubUrl && (
            <a className="shoji-header-link" href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
          )}
          <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label={`Switch to ${theme === 'washi' ? 'dark' : 'light'} theme`}>
            {theme === 'washi' ? 'Sumi' : 'Washi'}
          </Button>
        </div>
      }
      footer={
        <div className="shoji-footer-row">
          <span>障子 Shoji · MIT licensed</span>
          <span className="shoji-footer-links">
            <Credit />
            {/* {storybookUrl && <a href={storybookUrl} target="_blank" rel="noopener noreferrer">Storybook</a>} */}
            {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>}
          </span>
        </div>
      }
    >
      {pages[page]}
    </AppShell>
  )
}